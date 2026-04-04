import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Fixer } from './entities/fixer.entity';
import { FixersController } from './fixers.controller';
import { FixersService } from './fixers.service';
import { FixersRepository } from './fixers.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Fixer])],
  controllers: [FixersController],
  providers: [FixersService, FixersRepository],
  exports: [FixersService],
})
export class FixersModule {}
