import { Test, TestingModule } from '@nestjs/testing';
import { LixilogController } from './lixilog.controller';
import { LixilogService } from './lixilog.service';

describe('LixilogController', () => {
  let controller: LixilogController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LixilogController],
      providers: [LixilogService],
    }).compile();

    controller = module.get<LixilogController>(LixilogController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
