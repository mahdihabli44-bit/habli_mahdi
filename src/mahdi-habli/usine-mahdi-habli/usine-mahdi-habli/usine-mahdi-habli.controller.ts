import { Controller, Get, Post, Put, Delete, Param, Body, NotFoundException, UseInterceptors } from '@nestjs/common';
import { UsineMahdiHabliService } from './usine-mahdi-habli.service';
import { CreateUsineMahdiHabliDto } from './create-usine-mahdi-habli.dto';
import { UpdateUsineMahdiHabliDto } from './update-usine-mahdi-habli.dto';
import { UsineStatutMahdiHabliInterceptor } from './usine-statut-mahdi-habli.interceptor';

interface Usine {
  id: number;
  name: string;
  nbrEmployee: number;
  statut: boolean;
}

@Controller('usine-mahdi-habli')
@UseInterceptors(UsineStatutMahdiHabliInterceptor)
export class UsineMahdiHabliController {
  constructor(private readonly usineService: UsineMahdiHabliService) {}

  @Get()
  findAll(): Usine[] {
    return this.usineService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Usine {
    const usine = this.usineService.findOne(+id);
    if (!usine) throw new NotFoundException('Usine not found');
    return usine;
  }

  @Post()
  create(@Body() createDto: CreateUsineMahdiHabliDto): Usine {
    return this.usineService.create(createDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateDto: UpdateUsineMahdiHabliDto): Usine {
    const updatedUsine = this.usineService.update(+id, updateDto);
    if (!updatedUsine) throw new NotFoundException('Usine not found');
    return updatedUsine;
  }

  @Delete(':id')
  delete(@Param('id') id: string): { deleted: boolean } {
    return { deleted: this.usineService.delete(+id) };
  }
}
