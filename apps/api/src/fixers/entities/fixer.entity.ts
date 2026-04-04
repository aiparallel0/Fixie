import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('fixers')
export class Fixer {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() userId: string;
  @OneToOne(() => User, { eager: true }) @JoinColumn({ name: 'userId' }) user: User;
  @Column({ type: 'text', nullable: true }) bio: string;
  @Column({ type: 'simple-array', default: '' }) skills: string[];
  @Column({ type: 'simple-array', default: '' }) certifications: string[];
  @Column({ default: false }) isApproved: boolean;
  @Column({ default: true }) isAvailable: boolean;
  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 }) rating: number;
  @Column({ default: 0 }) reviewCount: number;
  @Column({ default: 0 }) completedRepairs: number;
  @Column({ type: 'decimal', precision: 8, scale: 2, nullable: true }) hourlyRate: number;
  @Column({ nullable: true }) serviceRadius: number;
  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true }) lat: number;
  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true }) lng: number;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
