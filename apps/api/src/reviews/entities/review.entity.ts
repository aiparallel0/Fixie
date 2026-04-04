import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { ReviewTargetType } from '@fixie/shared';

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() authorId: string;
  @ManyToOne(() => User, { eager: false }) @JoinColumn({ name: 'authorId' }) author: User;
  @Column() targetId: string;
  @Column({ type: 'enum', enum: ReviewTargetType }) targetType: ReviewTargetType;
  @Column({ type: 'int' }) rating: number;
  @Column({ type: 'text' }) comment: string;
  @Column({ nullable: true }) repairRequestId: string;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
