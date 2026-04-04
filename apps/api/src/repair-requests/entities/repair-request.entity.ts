import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { RepairStatus, DeliveryType, DeviceCondition } from '@fixie/shared';
import { User } from '../../users/entities/user.entity';
import { DeviceModel } from '../../devices/entities/device-model.entity';
import { Shop } from '../../shops/entities/shop.entity';
import { Fixer } from '../../fixers/entities/fixer.entity';

@Entity('repair_requests')
export class RepairRequest {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() customerId: string;
  @ManyToOne(() => User, { eager: false }) @JoinColumn({ name: 'customerId' }) customer: User;
  @Column({ nullable: true }) deviceModelId: string;
  @ManyToOne(() => DeviceModel, { eager: true, nullable: true }) @JoinColumn({ name: 'deviceModelId' }) deviceModel: DeviceModel;
  @Column({ nullable: true }) customDeviceName: string;
  @Column({ type: 'enum', enum: DeviceCondition }) condition: DeviceCondition;
  @Column({ type: 'text' }) issueDescription: string;
  @Column({ type: 'simple-array', default: '' }) photos: string[];
  @Column({ type: 'enum', enum: RepairStatus, default: RepairStatus.PENDING }) status: RepairStatus;
  @Column({ nullable: true }) assignedShopId: string;
  @ManyToOne(() => Shop, { eager: false, nullable: true }) @JoinColumn({ name: 'assignedShopId' }) assignedShop: Shop;
  @Column({ nullable: true }) assignedFixerId: string;
  @ManyToOne(() => Fixer, { eager: false, nullable: true }) @JoinColumn({ name: 'assignedFixerId' }) assignedFixer: Fixer;
  @Column({ type: 'enum', enum: DeliveryType }) deliveryType: DeliveryType;
  @Column({ type: 'decimal', precision: 9, scale: 6, nullable: true }) customerLat: number;
  @Column({ type: 'decimal', precision: 9, scale: 6, nullable: true }) customerLng: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true }) estimatedCost: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true }) finalCost: number;
  @Column({ nullable: true }) scheduledAt: Date;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
