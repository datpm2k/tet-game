import { Injectable } from '@nestjs/common';
import { CreateLixilogDto } from './dto/create-lixilog.dto';
import { UpdateLixilogDto } from './dto/update-lixilog.dto';

@Injectable()
export class LixilogService {
  create(createLixilogDto: CreateLixilogDto) {
    return 'This action adds a new lixilog';
  }

  findAll() {
    return `This action returns all lixilog`;
  }

  findOne(id: number) {
    return `This action returns a #${id} lixilog`;
  }

  update(id: number, updateLixilogDto: UpdateLixilogDto) {
    return `This action updates a #${id} lixilog`;
  }

  remove(id: number) {
    return `This action removes a #${id} lixilog`;
  }
}
