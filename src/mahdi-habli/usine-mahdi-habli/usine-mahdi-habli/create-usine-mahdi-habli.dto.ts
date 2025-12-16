import { IsString, IsNumber, IsBoolean } from 'class-validator';

export class CreateUsineMahdiHabliDto {
  @IsString()
  name: string;

  @IsNumber()
  nbrEmployee: number;

  @IsBoolean()
  statut: boolean;
}