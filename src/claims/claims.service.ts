
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Claim, ClaimStatus } from './entities/claim.entity';
import { Item, ItemType, ItemStatus } from '../items/entities/item.entity';
import { User } from '../users/entities/user.entity';

import { CreateClaimDto } from './dto/create-claim.dto';
import { UpdateClaimDto } from './dto/update-claim.dto';

@Injectable()
export class ClaimsService {
  constructor(
    @InjectRepository(Claim)
    private claimRepository: Repository<Claim>,

    @InjectRepository(Item)
    private itemRepository: Repository<Item>,
  ) {}

  // Menghilangkan password dari data user
  private safeClaim(claim: Claim) {
    return {
      ...claim,
      user: {
        id: claim.user.id,
        name: claim.user.name,
        email: claim.user.email,
        role: claim.user.role,
      },
      reviewed_by: claim.reviewed_by
        ? {
            id: claim.reviewed_by.id,
            name: claim.reviewed_by.name,
            email: claim.reviewed_by.email,
            role: claim.reviewed_by.role,
          }
        : null,
    };
  }

  // STUDENT mengajukan klaim
  async create(
    itemId: string,
    dto: CreateClaimDto,
    user: User,
  ) {
    const item = await this.itemRepository.findOne({
      where: { id: itemId },
      relations: {
        user: true,
      },
    });

    if (!item) {
      throw new NotFoundException('Barang tidak ditemukan');
    }

    if (
      item.type !== ItemType.FOUND ||
      item.status !== ItemStatus.STORED
    ) {
      throw new BadRequestException(
        'Barang belum tersedia untuk diklaim',
      );
    }

    // Mencegah pengguna mengklaim barang temuannya sendiri
    if (item.user.id === user.id) {
      throw new BadRequestException(
        'Kamu tidak bisa mengklaim barang temuan milik sendiri',
      );
    }

    // Memeriksa klaim pending yang sudah ada
    const existingClaim = await this.claimRepository.findOne({
      where: {
        item: { id: itemId },
        user: { id: user.id },
        status: ClaimStatus.PENDING,
      },
    });

    if (existingClaim) {
      throw new BadRequestException(
        'Kamu masih memiliki klaim yang menunggu pemeriksaan',
      );
    }

    const claim = this.claimRepository.create({
      description: dto.description,
      item,
      user,
    });

    const savedClaim = await this.claimRepository.save(claim);

    const result = await this.claimRepository.findOne({
      where: { id: savedClaim.id },
      relations: {
        item: true,
        user: true,
        reviewed_by: true,
      },
    });

    return this.safeClaim(result!);
  }

  // Melihat semua klaim
  async findAll() {
    const claims = await this.claimRepository.find({
      relations: {
        item: true,
        user: true,
        reviewed_by: true,
      },
    });

    return claims.map((claim) => this.safeClaim(claim));
  }

  // ADMIN menyetujui atau menolak klaim
  async update(
    id: string,
    dto: UpdateClaimDto,
    admin: User,
  ) {
    const claim = await this.claimRepository.findOne({
      where: { id },
      relations: {
        item: true,
        user: true,
        reviewed_by: true,
      },
    });

    if (!claim) {
      throw new NotFoundException('Klaim tidak ditemukan');
    }

    if (claim.status !== ClaimStatus.PENDING) {
      throw new BadRequestException(
        'Klaim sudah pernah diperiksa',
      );
    }

    // Mengubah status klaim
    claim.status = dto.status;
    claim.reviewed_by = admin;

    // Jika klaim disetujui, barang berubah menjadi RETURNED
    if (dto.status === ClaimStatus.APPROVED) {
      claim.item.status = ItemStatus.RETURNED;

      await this.itemRepository.save(claim.item);
    }

    await this.claimRepository.save(claim);

    const result = await this.claimRepository.findOne({
      where: { id },
      relations: {
        item: true,
        user: true,
        reviewed_by: true,
      },
    });

    return this.safeClaim(result!);
  }
}
