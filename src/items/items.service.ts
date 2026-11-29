
import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
    Item,
    ItemStatus,
    ItemType,
} from './entities/item.entity';

import { Category } from '../categories/entities/category.entity';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ItemsService {
    constructor(
        @InjectRepository(Item)
        private itemRepository: Repository<Item>,

        @InjectRepository(Category)
        private categoryRepository: Repository<Category>,
    ) {}

    // Mengambil data user tanpa password
    private safeItem(item: Item) {
        return {
            ...item,
            user: {
                id: item.user.id,
                name: item.user.name,
                email: item.user.email,
                role: item.user.role,
            },
        };
    }

    // Mengecek apakah user boleh mengelola laporan
    private checkOwnership(item: Item, user: User) {
        if (user.role !== 'ADMIN' && item.user.id !== user.id) {
            throw new ForbiddenException(
                'Kamu tidak memiliki akses ke laporan ini',
            );
        }
    }

    // Menambahkan laporan barang
    async create(createItemDto: CreateItemDto, user: User) {
        const category = await this.categoryRepository.findOne({
            where: { id: createItemDto.category_id },
        });

        if (!category) {
            throw new NotFoundException('Kategori tidak ditemukan');
        }

        const item = this.itemRepository.create({
            name: createItemDto.name,
            description: createItemDto.description,
            type: createItemDto.type,

            // Status otomatis berdasarkan jenis laporan
            status:
                createItemDto.type === ItemType.FOUND
                    ? ItemStatus.WAITING_HANDOVER
                    : ItemStatus.ACTIVE,

            location: createItemDto.location,
            incident_date: createItemDto.incident_date,
            photo_url: createItemDto.photo_url,
            user,
            category,
        });

        const savedItem = await this.itemRepository.save(item);

        const result = await this.itemRepository.findOne({
            where: { id: savedItem.id },
            relations: { user: true, category: true },
        });

        return this.safeItem(result!);
    }

    // Melihat semua laporan barang
    async findAll() {
        const items = await this.itemRepository.find({
            relations: { user: true, category: true },
        });

        return items.map((item) => this.safeItem(item));
    }

    // Melihat satu laporan barang
    async findOne(id: string) {
        const item = await this.itemRepository.findOne({
            where: { id },
            relations: { user: true, category: true },
        });

        if (!item) {
            throw new NotFoundException('Barang tidak ditemukan');
        }

        return this.safeItem(item);
    }

    // Mengubah laporan barang
    async update(
        id: string,
        updateItemDto: UpdateItemDto,
        user: User,
    ) {
        const item = await this.itemRepository.findOne({
            where: { id },
            relations: { user: true, category: true },
        });

        if (!item) {
            throw new NotFoundException('Barang tidak ditemukan');
        }

        this.checkOwnership(item, user);

        if (updateItemDto.category_id) {
            const category = await this.categoryRepository.findOne({
                where: { id: updateItemDto.category_id },
            });

            if (!category) {
                throw new NotFoundException('Kategori tidak ditemukan');
            }

            item.category = category;
        }

        Object.assign(item, {
            ...updateItemDto,
            category: item.category,
        });

        await this.itemRepository.save(item);

        return this.findOne(id);
    }

    // Menghapus laporan barang
    async remove(id: string, user: User) {
        const item = await this.itemRepository.findOne({
            where: { id },
            relations: { user: true },
        });

        if (!item) {
            throw new NotFoundException('Barang tidak ditemukan');
        }

        this.checkOwnership(item, user);

        await this.itemRepository.remove(item);

        return {
            message: 'Laporan barang berhasil dihapus',
        };
    }

    // ADMIN mengonfirmasi barang sudah diterima
    async confirmHandover(id: string) {
        const item = await this.itemRepository.findOne({
            where: { id },
            relations: { user: true, category: true },
        });

        if (!item) {
            throw new NotFoundException('Barang tidak ditemukan');
        }

        if (item.type !== ItemType.FOUND) {
            throw new ForbiddenException(
                'Hanya barang temuan yang bisa diserahkan',
            );
        }

        // Memastikan barang masih menunggu serah terima
        if (item.status !== ItemStatus.WAITING_HANDOVER) {
            throw new ForbiddenException(
                'Barang tidak dalam status menunggu serah terima',
            );
        }

        item.status = ItemStatus.STORED;

        await this.itemRepository.save(item);

        return this.findOne(id);
    }
}
