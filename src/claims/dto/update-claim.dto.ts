import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ClaimStatus } from '../entities/claim.entity';

export class UpdateClaimDto {
  @ApiProperty({
    enum: ClaimStatus,
    example: ClaimStatus.APPROVED,
  })
  @IsEnum(ClaimStatus, {
    message: 'Status klaim harus APPROVED atau REJECTED',
  })
  status: ClaimStatus;
}
