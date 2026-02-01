import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LixilogService } from './lixilog.service';
import { CreateLixilogDto } from './dto/create-lixilog.dto';
import { UpdateLixilogDto } from './dto/update-lixilog.dto';

@Controller('lixilog')
export class LixilogController {
  constructor(private readonly lixilogService: LixilogService) {}

  @Post()
  create(@Body() createLixilogDto: CreateLixilogDto) {
    return this.lixilogService.create(createLixilogDto);
  }

  @Get()
  findAll() {
    return this.lixilogService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lixilogService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLixilogDto: UpdateLixilogDto) {
    return this.lixilogService.update(+id, updateLixilogDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lixilogService.remove(+id);
  }
}
