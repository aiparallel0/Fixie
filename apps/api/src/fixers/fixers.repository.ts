import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Fixer } from './entities/fixer.entity';

@Injectable()
export class FixersRepository {
  constructor(@InjectRepository(Fixer) private readonly repo: Repository<Fixer>) {}
  async create(data: Partial<Fixer>): Promise<Fixer> { return this.repo.save(this.repo.create(data)); }
  async findAll(): Promise<Fixer[]> { return this.repo.find({ where: { isApproved: true } }); }
  async findById(id: string): Promise<Fixer | null> { return this.repo.findOne({ where: { id } }); }
  async findByUserId(userId: string): Promise<Fixer | null> { return this.repo.findOne({ where: { userId } }); }
  async findPending(): Promise<Fixer[]> { return this.repo.find({ where: { isApproved: false } }); }
  async save(fixer: Fixer): Promise<Fixer> { return this.repo.save(fixer); }
  async update(id: string, data: Partial<Fixer>): Promise<Fixer> {
    await this.repo.update(id, data);
    return this.repo.findOne({ where: { id } });
  }
}
