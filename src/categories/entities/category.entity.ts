import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('categories')
export class Category {
  // ID unik untuk setiap kategori
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Nama kategori tidak boleh sama
  @Column({ unique: true })
  name: string;

  // Waktu kategori dibuat
  @CreateDateColumn()
  created_at: Date;
}
