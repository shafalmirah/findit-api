
import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Delete,
    Param,
    Req,
    UseGuards,
    UseInterceptors,
    UploadedFile,
    BadRequestException,
} from '@nestjs/common';

import {
    ApiBearerAuth,
    ApiConsumes,
    ApiBody,
} from '@nestjs/swagger';

import { FileInterceptor } from '@nestjs/platform-express';

import { ItemsService } from './items.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

import { User, UserRole } from '../users/entities/user.entity';
import { fileUploadOptions } from './file-upload.config.js';

@ApiBearerAuth()
@Controller('items')
@UseGuards(JwtAuthGuard)
export class ItemsController {
    constructor(private readonly itemsService: ItemsService) {}

    // ADMIN mengonfirmasi penyerahan barang
    @Patch(':id/confirm-handover')
    @UseGuards(RolesGuard)
    @Roles(UserRole.ADMIN)
    confirmHandover(@Param('id') id: string) {
        return this.itemsService.confirmHandover(id);
    }

    // Membuat laporan barang sekaligus mengunggah foto
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                name: {
                    type: 'string',
                    example: 'Dompet Cokelat',
                },
                description: {
                    type: 'string',
                    example: 'Dompet ditemukan di kantin',
                },
                type: {
                    type: 'string',
                    enum: ['LOST', 'FOUND'],
                },
                location: {
                    type: 'string',
                    example: 'Kantin Sekolah',
                },
                incident_date: {
                    type: 'string',
                    example: '2026-11-29',
                },
                category_id: {
                    type: 'string',
                    example: '64a5447f-851f-4130-bf4e-bca171d147b2',
                },
                photo: {
                    type: 'string',
                    format: 'binary',
                },
            },
            required: [
                'name',
                'description',
                'type',
                'location',
                'incident_date',
                'category_id',
                'photo',
            ],
        },
    })
    @Post()
    @UseInterceptors(FileInterceptor('photo', fileUploadOptions))
    create(
        @Body() createItemDto: CreateItemDto,
        @UploadedFile() file: Express.Multer.File,
        @Req() req: {
            user: User;
            protocol: string;
            get: (name: string) => string;
        },
    ) {
        if (!file) {
            throw new BadRequestException('Foto barang wajib diunggah');
        }

        createItemDto.photo_url =
            `${req.protocol}://${req.get('host')}/uploads/items/${file.filename}`;

        return this.itemsService.create(createItemDto, req.user);
    }

    // Melihat semua laporan barang
    @Get()
    findAll() {
        return this.itemsService.findAll();
    }

    // Melihat satu laporan barang
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.itemsService.findOne(id);
    }

    // Mengubah laporan barang
    @Patch(':id')
    update(
        @Param('id') id: string,
        @Body() updateItemDto: UpdateItemDto,
        @Req() req: { user: User },
    ) {
        return this.itemsService.update(id, updateItemDto, req.user);
    }

    // Menghapus laporan barang
    @Delete(':id')
    remove(
        @Param('id') id: string,
        @Req() req: { user: User },
    ) {
        return this.itemsService.remove(id, req.user);
    }
}
