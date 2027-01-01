import { IsString, Length } from 'class-validator';

export class CreateProfileDto {
  @IsString()
  @Length(6, 20)
  phone!: string;
}
