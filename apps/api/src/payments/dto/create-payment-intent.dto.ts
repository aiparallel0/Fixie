import { IsNumber, IsString, IsOptional, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePaymentIntentDto {
  @ApiProperty({ description: 'Amount in smallest currency unit (e.g. cents)', example: 4999 })
  @IsNumber()
  @Min(1)
  amount: number;

  @ApiPropertyOptional({ description: 'ISO currency code', example: 'usd', default: 'usd' })
  @IsString()
  @IsOptional()
  currency?: string = 'usd';

  @ApiPropertyOptional({ description: 'Repair request ID to attach as metadata' })
  @IsString()
  @IsOptional()
  repairRequestId?: string;
}
