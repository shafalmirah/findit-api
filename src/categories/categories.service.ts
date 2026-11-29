import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateCategoryDto } from './dto/update-category.dto';

import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
    constructor(
        // Menghubungkan service dengan tabel categories
        @InjectRepository(Category)
        private categoryRepository: Repository<Category>,
    ) { }

    // Menambahkan kategori baru
    async create(createCategoryDto: CreateCategoryDto) {
        const category = this.categoryRepository.create(createCategoryDto);

        return await this.categoryRepository.save(category);
    }
    // Mengambil semua kategori
    async findAll() {
        return await this.categoryRepository.find();
    }
    // Mengambil satu kategori berdasarkan ID
    async findOne(id: string) {
        const category = await this.categoryRepository.findOne({
            where: { id },
        });

        if (!category) {
            throw new NotFoundException('Kategori tidak ditemukan');
        }

        return category;
    }
    // Menghapus kategori berdasarkan ID
    async remove(id: string) {
        const category = await this.findOne(id);

        await this.categoryRepository.remove(category);

        return {
            message: 'Kategori berhasil dihapus',
        };
    }
    // Mengubah nama kategori berdasarkan ID
    async update(id: string, updateCategoryDto: UpdateCategoryDto) {
        const category = await this.findOne(id);

        Object.assign(category, updateCategoryDto);

        return await this.categoryRepository.save(category);
    }
}
