import { Test, TestingModule } from '@nestjs/testing';
import { LixilogService } from './lixilog.service';

describe('LixilogService', () => {
  let service: LixilogService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LixilogService],
    }).compile();

    service = module.get<LixilogService>(LixilogService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
