import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

class LimitQueryDto {
  @IsOptional()
  @Type(() => Number) // query values arrive as text
  @IsInt()
  @Min(1)
  @Max(50)
  limit: number = 3;
}

export class OffsetQueryDto extends LimitQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;
}

export class CursorQueryDto extends LimitQueryDto {
  @IsOptional()
  @IsString()
  cursor?: string;
}
