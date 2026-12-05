import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsInt, IsString, Max, Min, ValidateNested } from 'class-validator';

export class AnswerDto {
  @IsString()
  questionId: string;

  @IsInt() @Min(0) @Max(9)
  selectedIndex: number;
}

export class DiagnosticSubmitDto {
  @IsArray() @ArrayMaxSize(50) @ValidateNested({ each: true }) @Type(() => AnswerDto)
  answers: AnswerDto[];
}
