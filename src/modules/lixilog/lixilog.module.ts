import { Module } from '@nestjs/common';
import { LixilogService } from './lixilog.service';
import { LixilogController } from './lixilog.controller';

@Module({
  controllers: [LixilogController],
  providers: [LixilogService],
})
export class LixilogModule {}
