import { Test, TestingModule } from '@nestjs/testing';
import { LixiService } from './lixi.service';

describe('LixiService', () => {
  let service: LixiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LixiService],
    }).compile();

    service = module.get<LixiService>(LixiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
