import { ApiProperty } from '@nestjs/swagger';
export class ShopResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() name: string;
  @ApiProperty() address: string;
  @ApiProperty() city: string;
  @ApiProperty() state: string;
  @ApiProperty() lat: number;
  @ApiProperty() lng: number;
  @ApiProperty() phone: string;
  @ApiProperty() email: string;
  @ApiProperty({ type: [String] }) specialties: string[];
  @ApiProperty() rating: number;
  @ApiProperty() reviewCount: number;
  @ApiProperty() isApproved: boolean;
  @ApiProperty() createdAt: Date;
}
