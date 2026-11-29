import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';

import { ApiBearerAuth } from '@nestjs/swagger';

import { ClaimsService } from './claims.service.js';
import { CreateClaimDto } from './dto/create-claim.dto';
import { UpdateClaimDto } from './dto/update-claim.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole, User } from '../users/entities/user.entity';

@ApiBearerAuth()
@Controller('claims')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ClaimsController {
  constructor(private readonly claimsService: ClaimsService) {}

  // STUDENT mengajukan klaim
  @Post(':itemId')
  @Roles(UserRole.STUDENT)
  create(
    @Param('itemId') itemId: string,
    @Body() createClaimDto: CreateClaimDto,
    @Req() req: { user: User },
  ) {
    return this.claimsService.create(
      itemId,
      createClaimDto,
      req.user,
    );
  }

  // ADMIN melihat semua klaim
  @Get()
  @Roles(UserRole.ADMIN)
  findAll() {
    return this.claimsService.findAll();
  }

  // ADMIN menyetujui atau menolak klaim
  @Patch(':id')
  @Roles(UserRole.ADMIN)
  update(
    @Param('id') id: string,
    @Body() updateClaimDto: UpdateClaimDto,
    @Req() req: { user: User },
  ) {
    return this.claimsService.update(
      id,
      updateClaimDto,
      req.user,
    );
  }
}
