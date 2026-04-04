import { IsArray, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateFixerDto {
  @ApiPropertyOptional() @IsString() @IsOptional() bio?: string;
  @ApiPropertyOptional({ type: [String] }) @IsArray() @IsOptional() skills?: string[];
  @ApiPropertyOptional({ type: [String] }) @IsArray() @IsOptional() certifications?: string[];
  @ApiPropertyOptional() @IsNumber() @IsOptional() hourlyRate?: number;
  @ApiPropertyOptional() @IsNumber() @IsOptional() serviceRadius?: number;
  @ApiPropertyOptional() @IsNumber() @IsOptional() lat?: number;
  @ApiPropertyOptional() @IsNumber() @IsOptional() lng?: number;
}
