import { Module } from '@nestjs/common';
import { UsineMahdiHabliController } from './usine-mahdi-habli/usine-mahdi-habli.controller';
import { UsineMahdiHabliService } from './usine-mahdi-habli/usine-mahdi-habli.service';

@Module({
  controllers: [UsineMahdiHabliController],
  providers: [UsineMahdiHabliService]
})
export class UsineMahdiHabliModule {}
