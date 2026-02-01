import { Module } from '@nestjs/common';
import { LixiService } from './lixi.service';
import { LixiController } from './lixi.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lixi } from './entities/lixi.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Lixi])],
  controllers: [LixiController],
  providers: [LixiService],
})
export class LixiModule {}
