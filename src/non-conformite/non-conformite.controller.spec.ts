import { Test, TestingModule } from '@nestjs/testing';
import { NonConformiteController } from './non-conformite.controller.js';
import { NonConformiteService } from './non-conformite.service.js';

describe('NonConformiteController', () => {
  let controller: NonConformiteController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NonConformiteController],
      providers: [NonConformiteService],
    }).compile();

    controller = module.get<NonConformiteController>(NonConformiteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
