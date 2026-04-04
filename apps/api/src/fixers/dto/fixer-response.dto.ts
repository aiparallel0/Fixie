import { ApiProperty } from '@nestjs/swagger';
export class FixerResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() userId: string;
  @ApiProperty() bio: string;
  @ApiProperty({ type: [String] }) skills: string[];
  @ApiProperty({ type: [String] }) certifications: string[];
  @ApiProperty() isApproved: boolean;
  @ApiProperty() isAvailable: boolean;
  @ApiProperty() rating: number;
  @ApiProperty() reviewCount: number;
  @ApiProperty() completedRepairs: number;
}
