import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { LixiService } from './lixi.service';
import { CreateLixiDto } from './dto/create-lixi.dto';
import { UpdateLixiDto } from './dto/update-lixi.dto';

@Controller('lixi')
export class LixiController {
  constructor(private readonly lixiService: LixiService) {}

  @Post()
  create(@Body() createLixiDto: CreateLixiDto) {
    return this.lixiService.create(createLixiDto);
  }

  @Get()
  findAll() {
    return this.lixiService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lixiService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLixiDto: UpdateLixiDto) {
    return this.lixiService.update(+id, updateLixiDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lixiService.remove(+id);
  }
}
