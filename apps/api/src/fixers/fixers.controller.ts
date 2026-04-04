import { Body, Controller, Get, Param, Post, Put, Request, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { FixersService } from './fixers.service';
import { CreateFixerDto } from './dto/create-fixer.dto';
import { UpdateFixerDto } from './dto/update-fixer.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('fixers')
@Controller('fixers')
export class FixersController {
  constructor(private readonly fixersService: FixersService) {}
  @Get() findAll() { return this.fixersService.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.fixersService.findById(id); }
  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreateFixerDto, @Request() req) { return this.fixersService.create(dto, req.user.id); }
  @Put(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() dto: UpdateFixerDto) { return this.fixersService.update(id, dto); }
}
