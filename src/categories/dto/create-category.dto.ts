import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateCategoryDto {
  // Nama kategori wajib diisi
  @IsNotEmpty({ message: 'Nama kategori tidak boleh kosong' })
  @IsString({ message: 'Nama kategori harus berupa teks' })
  @MaxLength(50, { message: 'Nama kategori maksimal 50 karakter' })
  name: string;
}