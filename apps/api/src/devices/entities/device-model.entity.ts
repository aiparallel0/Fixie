import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { DeviceType } from '@fixie/shared';

@Entity('device_models')
export class DeviceModel {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() brand: string;
  @Column() model: string;
  @Column({ type: 'enum', enum: DeviceType }) type: DeviceType;
  @Column() releaseYear: number;
  @Column({ type: 'json', nullable: true }) specs: Record<string, any>;
  @Column({ nullable: true }) imageUrl: string;
  @Column({ default: true }) isActive: boolean;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
