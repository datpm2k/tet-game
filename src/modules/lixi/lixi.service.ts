import { Injectable } from '@nestjs/common';
import { CreateLixiDto } from './dto/create-lixi.dto';
import { UpdateLixiDto } from './dto/update-lixi.dto';

@Injectable()
export class LixiService {
  create(createLixiDto: CreateLixiDto) {
    return 'This action adds a new lixi';
  }

  findAll() {
    return `This action returns all lixi`;
  }

  findOne(id: number) {
    return `This action returns a #${id} lixi`;
  }

  update(id: number, updateLixiDto: UpdateLixiDto) {
    return `This action updates a #${id} lixi`;
  }

  remove(id: number) {
    return `This action removes a #${id} lixi`;
  }
}
