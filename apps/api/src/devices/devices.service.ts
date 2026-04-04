import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeviceModel } from './entities/device-model.entity';
import { DeviceType } from '@fixie/shared';

const SEED_DEVICES = [
  { brand: 'Apple', model: 'iPhone 12', type: DeviceType.PHONE, releaseYear: 2020, specs: { screenSize: '6.1"', processor: 'A14 Bionic', ram: '4GB', storage: '64GB-256GB', battery: '2815mAh', os: 'iOS' } },
  { brand: 'Apple', model: 'iPhone 13', type: DeviceType.PHONE, releaseYear: 2021, specs: { screenSize: '6.1"', processor: 'A15 Bionic', ram: '4GB', storage: '128GB-512GB', battery: '3227mAh', os: 'iOS' } },
  { brand: 'Apple', model: 'iPhone 14', type: DeviceType.PHONE, releaseYear: 2022, specs: { screenSize: '6.1"', processor: 'A15 Bionic', ram: '6GB', storage: '128GB-512GB', battery: '3279mAh', os: 'iOS' } },
  { brand: 'Apple', model: 'iPhone 15', type: DeviceType.PHONE, releaseYear: 2023, specs: { screenSize: '6.1"', processor: 'A16 Bionic', ram: '6GB', storage: '128GB-512GB', battery: '3349mAh', os: 'iOS' } },
  { brand: 'Apple', model: 'iPhone SE 3rd Gen', type: DeviceType.PHONE, releaseYear: 2022, specs: { screenSize: '4.7"', processor: 'A15 Bionic', ram: '4GB', storage: '64GB-256GB', battery: '2018mAh', os: 'iOS' } },
  { brand: 'Samsung', model: 'Galaxy S23', type: DeviceType.PHONE, releaseYear: 2023, specs: { screenSize: '6.1"', processor: 'Snapdragon 8 Gen 2', ram: '8GB', storage: '128GB-256GB', battery: '3900mAh', os: 'Android' } },
  { brand: 'Samsung', model: 'Galaxy S24', type: DeviceType.PHONE, releaseYear: 2024, specs: { screenSize: '6.2"', processor: 'Snapdragon 8 Gen 3', ram: '8GB', storage: '128GB-256GB', battery: '4000mAh', os: 'Android' } },
  { brand: 'Samsung', model: 'Galaxy A54', type: DeviceType.PHONE, releaseYear: 2023, specs: { screenSize: '6.4"', processor: 'Exynos 1380', ram: '8GB', storage: '128GB-256GB', battery: '5000mAh', os: 'Android' } },
  { brand: 'Samsung', model: 'Galaxy A34', type: DeviceType.PHONE, releaseYear: 2023, specs: { screenSize: '6.6"', processor: 'Dimensity 1080', ram: '6GB', storage: '128GB-256GB', battery: '5000mAh', os: 'Android' } },
  { brand: 'Google', model: 'Pixel 7', type: DeviceType.PHONE, releaseYear: 2022, specs: { screenSize: '6.3"', processor: 'Google Tensor G2', ram: '8GB', storage: '128GB-256GB', battery: '4355mAh', os: 'Android' } },
  { brand: 'Google', model: 'Pixel 8', type: DeviceType.PHONE, releaseYear: 2023, specs: { screenSize: '6.2"', processor: 'Google Tensor G3', ram: '8GB', storage: '128GB-256GB', battery: '4575mAh', os: 'Android' } },
  { brand: 'OnePlus', model: 'OnePlus 11', type: DeviceType.PHONE, releaseYear: 2023, specs: { screenSize: '6.7"', processor: 'Snapdragon 8 Gen 2', ram: '16GB', storage: '256GB-512GB', battery: '5000mAh', os: 'Android' } },
  { brand: 'OnePlus', model: 'OnePlus 12', type: DeviceType.PHONE, releaseYear: 2024, specs: { screenSize: '6.82"', processor: 'Snapdragon 8 Gen 3', ram: '12GB', storage: '256GB-512GB', battery: '5400mAh', os: 'Android' } },
  { brand: 'Apple', model: 'iPad Air 5th Gen', type: DeviceType.TABLET, releaseYear: 2022, specs: { screenSize: '10.9"', processor: 'M1', ram: '8GB', storage: '64GB-256GB', battery: '28.65Wh', os: 'iPadOS' } },
  { brand: 'Apple', model: 'iPad Pro 12.9"', type: DeviceType.TABLET, releaseYear: 2022, specs: { screenSize: '12.9"', processor: 'M2', ram: '16GB', storage: '128GB-2TB', battery: '40.88Wh', os: 'iPadOS' } },
  { brand: 'Apple', model: 'iPad Mini 6', type: DeviceType.TABLET, releaseYear: 2021, specs: { screenSize: '8.3"', processor: 'A15 Bionic', ram: '4GB', storage: '64GB-256GB', battery: '19.32Wh', os: 'iPadOS' } },
  { brand: 'Samsung', model: 'Galaxy Tab S9', type: DeviceType.TABLET, releaseYear: 2023, specs: { screenSize: '11"', processor: 'Snapdragon 8 Gen 2', ram: '12GB', storage: '128GB-256GB', battery: '8400mAh', os: 'Android' } },
  { brand: 'Samsung', model: 'Galaxy Tab A8', type: DeviceType.TABLET, releaseYear: 2022, specs: { screenSize: '10.5"', processor: 'Unisoc T618', ram: '4GB', storage: '64GB-128GB', battery: '7040mAh', os: 'Android' } },
  { brand: 'Apple', model: 'MacBook Pro 14" M3', type: DeviceType.LAPTOP, releaseYear: 2023, specs: { screenSize: '14.2"', processor: 'Apple M3', ram: '8GB-36GB', storage: '512GB-4TB', battery: '70Wh', os: 'macOS' } },
  { brand: 'Apple', model: 'MacBook Air M2', type: DeviceType.LAPTOP, releaseYear: 2022, specs: { screenSize: '13.6"', processor: 'Apple M2', ram: '8GB-24GB', storage: '256GB-2TB', battery: '52.6Wh', os: 'macOS' } },
  { brand: 'Dell', model: 'XPS 15', type: DeviceType.LAPTOP, releaseYear: 2023, specs: { screenSize: '15.6"', processor: 'Intel Core i9-13900H', ram: '16GB-64GB', storage: '512GB-4TB', battery: '86Wh', os: 'Windows 11' } },
  { brand: 'Lenovo', model: 'ThinkPad X1 Carbon', type: DeviceType.LAPTOP, releaseYear: 2023, specs: { screenSize: '14"', processor: 'Intel Core i7-1365U', ram: '16GB-64GB', storage: '512GB-2TB', battery: '57Wh', os: 'Windows 11' } },
  { brand: 'Lenovo', model: 'Yoga 7i', type: DeviceType.LAPTOP, releaseYear: 2023, specs: { screenSize: '16"', processor: 'Intel Core i7-1355U', ram: '16GB', storage: '512GB', battery: '71Wh', os: 'Windows 11' } },
  { brand: 'HP', model: 'Spectre x360', type: DeviceType.LAPTOP, releaseYear: 2023, specs: { screenSize: '14"', processor: 'Intel Core i7-1355U', ram: '16GB-32GB', storage: '1TB-2TB', battery: '66Wh', os: 'Windows 11' } },
  { brand: 'ASUS', model: 'ZenBook 14', type: DeviceType.LAPTOP, releaseYear: 2023, specs: { screenSize: '14"', processor: 'Intel Core i7-1360P', ram: '16GB', storage: '512GB-1TB', battery: '75Wh', os: 'Windows 11' } },
];

@Injectable()
export class DevicesService implements OnModuleInit {
  constructor(
    @InjectRepository(DeviceModel)
    private readonly repo: Repository<DeviceModel>,
  ) {}

  async onModuleInit(): Promise<void> {
    const count = await this.repo.count();
    if (count === 0) {
      await this.repo.save(this.repo.create(SEED_DEVICES));
    }
  }

  async findAll(): Promise<DeviceModel[]> {
    return this.repo.find({ where: { isActive: true }, order: { brand: 'ASC', model: 'ASC' } });
  }

  async findById(id: string): Promise<DeviceModel> {
    const device = await this.repo.findOne({ where: { id } });
    if (!device) throw new NotFoundException(`Device ${id} not found`);
    return device;
  }

  async findByType(type: DeviceType): Promise<DeviceModel[]> {
    return this.repo.find({ where: { type, isActive: true } });
  }

  async search(query: string): Promise<DeviceModel[]> {
    return this.repo
      .createQueryBuilder('d')
      .where('d.brand ILIKE :q OR d.model ILIKE :q', { q: `%${query}%` })
      .andWhere('d.isActive = true')
      .getMany();
  }
}
