import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, } from 'typeorm';

// Menentukan pilihan role pengguna
export enum UserRole {
    STUDENT = 'STUDENT',
    ADMIN = 'ADMIN',
}

@Entity('users')
export class User {
    // ID unik untuk setiap pengguna
    @PrimaryGeneratedColumn('uuid')
    id: string;

    // Nama pengguna
    @Column()
    name: string;

    // Email harus berbeda setiap pengguna
    @Column({ unique: true })
    email: string;

    // Menyimpan password yang sudah di-hash
    @Column()
    password: string;

    // Menentukan role pengguna
    @Column({
        type: 'enum',
        enum: UserRole,
        default: UserRole.STUDENT,
    })
    role: UserRole;

    // Waktu akun dibuat
    @CreateDateColumn()
    created_at: Date;

    // Waktu akun terakhir diperbarui
    @UpdateDateColumn()
    updated_at: Date;
}
