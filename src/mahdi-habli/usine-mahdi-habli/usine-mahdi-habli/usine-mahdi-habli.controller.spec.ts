import { Test, TestingModule } from '@nestjs/testing';
import { UsineMahdiHabliController } from './usine-mahdi-habli.controller';

describe('UsineMahdiHabliController', () => {
  let controller: UsineMahdiHabliController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsineMahdiHabliController],
    }).compile();

    controller = module.get<UsineMahdiHabliController>(UsineMahdiHabliController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
