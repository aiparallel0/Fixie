import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { IUsersService } from './interfaces/users.service.interface';

@Injectable()
export class UsersService implements IUsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async create(dto: CreateUserDto): Promise<User> {
    const existing = await this.usersRepository.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('User with this email already exists');
    }
    const hashedPassword = await bcrypt.hash(dto.password, 12);
    return this.usersRepository.create({ ...dto, password: hashedPassword });
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.findAll();
  }

  async findById(id: string): Promise<User> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findByEmail(email);
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    await this.findById(id);
    if (dto.password) {
      dto.password = await bcrypt.hash(dto.password, 12);
    }
    return this.usersRepository.update(id, dto);
  }

  async remove(id: string): Promise<void> {
    await this.findById(id);
    return this.usersRepository.remove(id);
  }

  async updateRefreshToken(id: string, token: string | null): Promise<void> {
    const hashed = token ? await bcrypt.hash(token, 10) : null;
    await this.usersRepository.update(id, { refreshToken: hashed });
  }

  async validateRefreshToken(id: string, token: string): Promise<boolean> {
    const user = await this.usersRepository.findByEmailWithRefreshToken(
      (await this.findById(id)).email,
    );
    if (!user?.refreshToken) return false;
    return bcrypt.compare(token, user.refreshToken);
  }

  // ─── FCM token ──────────────────────────────────────────────────────────────

  async updateFcmToken(id: string, fcmToken: string): Promise<void> {
    await this.findById(id);
    await this.usersRepository.update(id, { fcmToken });
  }

  // ─── GDPR ───────────────────────────────────────────────────────────────────

  async exportUserData(id: string): Promise<Record<string, any>> {
    const user = await this.findById(id);
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      role: user.role,
      avatarUrl: user.avatarUrl,
      isEmailVerified: user.isEmailVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async anonymiseAndDeactivate(id: string): Promise<void> {
    await this.findById(id);
    const anonymised = {
      email: `deleted-${id}@anonymised.fixie`,
      firstName: 'Deleted',
      lastName: 'User',
      phone: null,
      avatarUrl: null,
      isActive: false,
      fcmToken: null,
      refreshToken: null,
    };
    await this.usersRepository.update(id, anonymised);
  }
}
