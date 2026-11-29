
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Item } from './entities/item.entity';
import { Category } from '../categories/entities/category.entity';

import { ItemsController } from './items.controller';
import { ItemsService } from './items.service';

import { RolesGuard } from '../common/guards/roles.guard';

@Module({
    imports: [TypeOrmModule.forFeature([Item, Category])],
    controllers: [ItemsController],
    providers: [ItemsService, RolesGuard],
    exports: [ItemsService],
})
export class ItemsModule {}
