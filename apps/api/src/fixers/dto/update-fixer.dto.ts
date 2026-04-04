import { PartialType } from '@nestjs/swagger';
import { CreateFixerDto } from './create-fixer.dto';
import { IsBoolean, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateFixerDto extends PartialType(CreateFixerDto) {
  @ApiPropertyOptional() @IsBoolean() @IsOptional() isAvailable?: boolean;
}
