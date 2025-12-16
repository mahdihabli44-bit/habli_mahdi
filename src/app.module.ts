import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsineMahdiHabliModule } from './mahdi-habli/usine-mahdi-habli/usine-mahdi-habli.module';

@Module({
  imports: [UsineMahdiHabliModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
