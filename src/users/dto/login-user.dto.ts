import {
  IsEmail,
  IsNotEmpty,
  IsString,
} from 'class-validator';

// Mengatur data yang dibutuhkan saat login
export class LoginUserDto {
  @IsNotEmpty({ message: 'Email tidak boleh kosong' })
  @IsEmail({}, { message: 'Format email tidak valid' })
  email: string;

  @IsNotEmpty({ message: 'Password tidak boleh kosong' })
  @IsString({ message: 'Password harus berupa teks' })
  password: string;
}
