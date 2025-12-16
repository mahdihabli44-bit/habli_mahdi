import { Test, TestingModule } from '@nestjs/testing';
import { UsineMahdiHabliService } from './usine-mahdi-habli.service';

describe('UsineMahdiHabliService', () => {
  let service: UsineMahdiHabliService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsineMahdiHabliService],
    }).compile();

    service = module.get<UsineMahdiHabliService>(UsineMahdiHabliService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
