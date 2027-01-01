import { IsString, Length } from 'class-validator';

export class CreateArticleDto {
  @IsString()
  @Length(1, 100)
  title!: string;
}
