import { IsString, IsOptional, IsNumber, IsBoolean } from 'class-validator';

export class UpdateUsineMahdiHabliDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsNumber()
  nbrEmployee?: number;

  @IsOptional()
  @IsBoolean()
  statut?: boolean;
}