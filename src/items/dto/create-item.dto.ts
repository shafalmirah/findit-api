
import {
  IsNotEmpty,
  IsString,
  IsEnum,
  IsUUID,
  IsDateString,
  IsOptional,
  IsUrl,
  Matches,
} from 'class-validator';

import { ItemType } from '../entities/item.entity';

export class CreateItemDto {
  // Nama barang
  @IsNotEmpty({ message: 'Nama barang tidak boleh kosong' })
  @IsString()
  @Matches(/[a-zA-Z]/, {
    message: 'Nama barang harus mengandung minimal satu huruf',
  })
  name: string;

  // Deskripsi barang
  @IsNotEmpty({ message: 'Deskripsi tidak boleh kosong' })
  @IsString()
  description: string;

  // Jenis laporan: LOST atau FOUND
  @IsEnum(ItemType, { message: 'Jenis barang harus LOST atau FOUND' })
  type: ItemType;

  // Lokasi barang hilang atau ditemukan
  @IsNotEmpty({ message: 'Lokasi tidak boleh kosong' })
  @IsString()
  location: string;

  // Tanggal kejadian
  @IsDateString({}, { message: 'Format tanggal tidak valid' })
  incident_date: string;

  // ID kategori barang
  @IsUUID('4', { message: 'ID kategori tidak valid' })
  category_id: string;

  // Foto boleh dikosongkan
  @IsOptional()
  @IsUrl({}, { message: 'Format URL foto tidak valid' })
  photo_url?: string;
}
