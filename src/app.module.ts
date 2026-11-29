import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClaimsModule } from './claims/claims.module';

// Mengambil Module Categories
import { CategoriesModule } from './categories/categories.module';

// Mengambil Module Users
import { UsersModule } from './users/users.module';

// Mengambil Module Auth
import { AuthModule } from './auth/auth.module';

// Mengambil Module Items
import { ItemsModule } from './items/items.module.js';

// Mengambil semua Entity FindIt
import { User } from './users/entities/user.entity';
import { Category } from './categories/entities/category.entity';
import { Item } from './items/entities/item.entity';
import { Claim } from './claims/entities/claim.entity';

@Module({
  imports: [
    // Membaca konfigurasi dari file .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Menghubungkan NestJS dengan database Supabase
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: Number(configService.get<string>('DB_PORT')),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        schema: configService.get<string>('DB_SCHEMA'),

        // Mendaftarkan semua Entity
        entities: [User, Category, Item, Claim],

        // Struktur database dikelola melalui migration
        synchronize: false,
      }),
    }),

    // Mengaktifkan fitur Categories
    CategoriesModule,

    // Mengaktifkan fitur Users
    UsersModule,

    // Mengaktifkan fitur Authentication
    AuthModule,

    // Mengaktifkan fitur Items
    ItemsModule,

    // Mengaktifkan fitur Claims
    ClaimsModule,
  ],
})
export class AppModule {}
