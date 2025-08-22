import { IsString, IsEnum, IsObject, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateRiskDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(['qualitative', 'quantitative'])
  calculationMethod: 'qualitative' | 'quantitative';

  @IsObject()
  calculationData: Record<string, any>;
}
