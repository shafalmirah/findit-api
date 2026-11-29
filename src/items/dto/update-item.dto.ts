import { PartialType } from '@nestjs/mapped-types';
import { CreateItemDto } from './create-item.dto';

// Semua data dari CreateItemDto boleh diisi sebagian saat update
export class UpdateItemDto extends PartialType(CreateItemDto) {}
