
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';
import { Category } from '../../categories/entities/category.entity';

// Jenis laporan barang
export enum ItemType {
  LOST = 'LOST',
  FOUND = 'FOUND',
}

// Status laporan barang
export enum ItemStatus {
  ACTIVE = 'ACTIVE',
  WAITING_HANDOVER = 'WAITING_HANDOVER',
  STORED = 'STORED',
  RETURNED = 'RETURNED',
  CLOSED = 'CLOSED',
}

@Entity('items')
export class Item {
  // ID unik laporan
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Nama barang
  @Column()
  name: string;

  // Penjelasan barang
  @Column({ type: 'text' })
  description: string;

  // Jenis laporan: hilang atau ditemukan
  @Column({
    type: 'enum',
    enum: ItemType,
  })
  type: ItemType;

  // Status laporan
  @Column({
    type: 'enum',
    enum: ItemStatus,
    default: ItemStatus.ACTIVE,
  })
  status: ItemStatus;

  // Lokasi barang hilang atau ditemukan
  @Column()
  location: string;

  // Tanggal kejadian
  @Column({ type: 'date' })
  incident_date: string;

  // Foto barang boleh kosong
  @Column({
    type: 'varchar',
    nullable: true,
  })
  photo_url: string | null;

  // Menghubungkan laporan dengan pembuatnya
  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: User;

  // Menghubungkan laporan dengan kategorinya
  @ManyToOne(() => Category, { nullable: false })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  // Waktu laporan dibuat
  @CreateDateColumn()
  created_at: Date;

  // Waktu laporan diperbarui
  @UpdateDateColumn()
  updated_at: Date;
}
