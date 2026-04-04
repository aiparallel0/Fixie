import { Injectable, NotFoundException } from '@nestjs/common';
import { FixersRepository } from './fixers.repository';
import { CreateFixerDto } from './dto/create-fixer.dto';
import { UpdateFixerDto } from './dto/update-fixer.dto';
import { Fixer } from './entities/fixer.entity';

@Injectable()
export class FixersService {
  constructor(private readonly fixersRepository: FixersRepository) {}

  async create(dto: CreateFixerDto, userId: string): Promise<Fixer> {
    return this.fixersRepository.create({ ...dto, userId, isApproved: false });
  }

  async findAll(): Promise<Fixer[]> { return this.fixersRepository.findAll(); }

  async findById(id: string): Promise<Fixer> {
    const fixer = await this.fixersRepository.findById(id);
    if (!fixer) throw new NotFoundException(`Fixer ${id} not found`);
    return fixer;
  }

  async findByUserId(userId: string): Promise<Fixer | null> {
    return this.fixersRepository.findByUserId(userId);
  }

  async findPending(): Promise<Fixer[]> { return this.fixersRepository.findPending(); }

  async update(id: string, dto: UpdateFixerDto): Promise<Fixer> {
    await this.findById(id);
    return this.fixersRepository.update(id, dto);
  }

  async approve(id: string): Promise<Fixer> {
    const fixer = await this.findById(id);
    fixer.isApproved = true;
    return this.fixersRepository.save(fixer);
  }

  async reject(id: string): Promise<Fixer> {
    const fixer = await this.findById(id);
    fixer.isApproved = false;
    return this.fixersRepository.save(fixer);
  }

  async updateRating(id: string, rating: number): Promise<void> {
    const fixer = await this.findById(id);
    const total = fixer.rating * fixer.reviewCount + rating;
    fixer.reviewCount += 1;
    fixer.rating = total / fixer.reviewCount;
    await this.fixersRepository.save(fixer);
  }
}
