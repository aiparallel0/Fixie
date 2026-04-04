import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  JoinColumn,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('shops')
export class Shop {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column() address: string;
  @Column() city: string;
  @Column() state: string;
  @Column() postalCode: string;
  @Column({ default: 'US' }) country: string;
  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true }) lat: number;
  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true }) lng: number;
  @Column() phone: string;
  @Column() email: string;
  @Column({ nullable: true }) website: string;
  @Column({ nullable: true }) logoUrl: string;
  @Column({ type: 'simple-array', default: '' }) specialties: string[];
  @Column({ type: 'json', nullable: true }) hours: Record<string, any>;
  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 }) rating: number;
  @Column({ default: 0 }) reviewCount: number;
  @Column({ default: false }) isApproved: boolean;
  @Column({ default: true }) isActive: boolean;
  @Column() ownerId: string;
  @ManyToOne(() => User, { eager: false }) @JoinColumn({ name: 'ownerId' }) owner: User;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
