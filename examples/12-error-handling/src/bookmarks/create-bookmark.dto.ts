import { IsString, IsUrl, Length } from 'class-validator';

export class CreateBookmarkDto {
  @IsUrl()
  url!: string;

  @IsString()
  @Length(1, 100)
  title!: string;
}
