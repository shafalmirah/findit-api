import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

import { User } from './entities/user.entity';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class UsersService {
  constructor(
    // Menghubungkan service dengan tabel users
    @InjectRepository(User)
    private userRepository: Repository<User>,

    // Menghubungkan service dengan JWT
    private jwtService: JwtService,
  ) {}

  // Mendaftarkan pengguna baru
  async create(registerUserDto: RegisterUserDto) {
    // Mengecek apakah email sudah digunakan
    const existingUser = await this.userRepository.findOne({
      where: { email: registerUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email sudah terdaftar');
    }

    // Mengubah password menjadi hash
    const hashedPassword = await bcrypt.hash(
      registerUserDto.password,
      10,
    );

    // Membuat data pengguna
    const user = this.userRepository.create({
      ...registerUserDto,
      password: hashedPassword,
    });

    // Menyimpan pengguna ke database
    const savedUser = await this.userRepository.save(user);

    // Menyembunyikan password dari response
    const { password, ...result } = savedUser;

    return result;
  }

  // Login pengguna
  async login(loginUserDto: LoginUserDto) {
    // Mencari pengguna berdasarkan email
    const user = await this.userRepository.findOne({
      where: { email: loginUserDto.email },
    });

    // Mengecek apakah email ditemukan
    if (!user) {
      throw new UnauthorizedException('Email tidak ditemukan');
    }

    // Membandingkan password dengan password hash
    const passwordMatch = await bcrypt.compare(
      loginUserDto.password,
      user.password,
    );

    // Mengecek apakah password benar
    if (!passwordMatch) {
      throw new UnauthorizedException('Password salah');
    }

    // Membuat JWT Token
    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    // Menyembunyikan password dari response
    const { password, ...result } = user;

    return {
      message: 'Login berhasil',
      access_token: accessToken,
      user: result,
    };
  }
}
