import { Test, TestingModule } from '@nestjs/testing';
import { LixiController } from './lixi.controller';
import { LixiService } from './lixi.service';

describe('LixiController', () => {
  let controller: LixiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LixiController],
      providers: [LixiService],
    }).compile();

    controller = module.get<LixiController>(LixiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
