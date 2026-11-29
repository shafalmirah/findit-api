
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateClaimDto {
  @ApiProperty({
    example: 'Barang tersebut milik saya',
    description: 'Alasan mengajukan klaim barang',
  })
  @IsNotEmpty({ message: 'Alasan klaim tidak boleh kosong' })
  @IsString({ message: 'Alasan klaim harus berupa teks' })
  @MaxLength(500, {
    message: 'Alasan klaim maksimal 500 karakter',
  })
  description: string;
}
