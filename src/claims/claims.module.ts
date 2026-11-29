import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Claim } from './entities/claim.entity';
import { Item } from '../items/entities/item.entity';

import { ClaimsController } from './claims.controller';
import { ClaimsService } from './claims.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Claim, Item])],
  controllers: [ClaimsController],
  providers: [ClaimsService],
  exports: [ClaimsService],
})
export class ClaimsModule {}
