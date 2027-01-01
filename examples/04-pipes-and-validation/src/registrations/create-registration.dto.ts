import { Transform } from 'class-transformer';
import { IsEmail, IsInt, IsString, Length, Max, Min } from 'class-validator';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateRegistrationDto {
  @Transform(trim)
  @IsString()
  @Length(2, 50)
  name!: string;

  @Transform(trim)
  @IsEmail()
  email!: string;

  @IsInt()
  @Min(16)
  @Max(120)
  age!: number;
}
