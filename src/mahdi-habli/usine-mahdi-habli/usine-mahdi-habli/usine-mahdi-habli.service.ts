import { Injectable } from '@nestjs/common';

interface Usine {
  id: number;
  name: string;
  nbrEmployee: number;
  statut: boolean;
}

@Injectable()
export class UsineMahdiHabliService {
  private usines: Usine[] = [];
  private nextId = 1;

  findAll(): Usine[] {
    return this.usines;
  }

  findOne(id: number): Usine | null {
    return this.usines.find(usine => usine.id === id) || null;
  }

  create(usine: Omit<Usine, 'id'>): Usine {
    const adjustedUsine = { ...usine, nbrEmployee: usine.nbrEmployee + 10 };
    const newUsine = { id: this.nextId++, ...adjustedUsine };
    this.usines.push(newUsine);
    return newUsine;
  }

  update(id: number, usine: Partial<Omit<Usine, 'id'>>): Usine | null {
    const index = this.usines.findIndex(u => u.id === id);
    if (index === -1) return null;
    this.usines[index] = { ...this.usines[index], ...usine };
    return this.usines[index];
  }

  delete(id: number): boolean {
    const index = this.usines.findIndex(u => u.id === id);
    if (index === -1) return false;
    this.usines.splice(index, 1);
    return true;
  }
}
