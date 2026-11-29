import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Item } from '../../items/entities/item.entity';

// Status pengajuan klaim
export enum ClaimStatus {
    PENDING = 'PENDING',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
}

@Entity('claims')
export class Claim {
    // ID unik untuk setiap klaim
    @PrimaryGeneratedColumn('uuid')
    id: string;

    // Penjelasan siswa tentang bukti kepemilikan barang
    @Column({ type: 'text' })
    description: string;

    // Status klaim
    @Column({
        type: 'enum',
        enum: ClaimStatus,
        default: ClaimStatus.PENDING,
    })
    status: ClaimStatus;

    // Barang yang diklaim
    @ManyToOne(() => Item, { nullable: false })
    @JoinColumn({ name: 'item_id' })
    item: Item;

    // Siswa yang mengajukan klaim
    @ManyToOne(() => User, { nullable: false })
    @JoinColumn({ name: 'user_id' })
    user: User;

    // Admin yang memeriksa klaim
    // Boleh kosong sebelum klaim diperiksa
    @ManyToOne(() => User, { nullable: true })
    @JoinColumn({ name: 'reviewed_by' })
    reviewed_by: User | null;
    
    // Waktu klaim dibuat
    @CreateDateColumn()
    created_at: Date;

    // Waktu klaim diperbarui
    @UpdateDateColumn()
    updated_at: Date;
}
