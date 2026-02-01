import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UserDto } from './dto/user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    if (1 === 1) {
      throw new BadRequestException('Cannot create user right now');
    }

    let user: User = new User();
    user.username = createUserDto.username;

    user = await this.repo.save(user);

    return new UserDto({
      id: user.id,
      username: user.username,
    });
  }

  async findOne(id: string) {
    const user = await this.repo.findOne({
      where: { id: id },
    });

    if (!user) {
      return null;
    }

    return new UserDto({
      id: user.id,
      username: user.username,
    });
  }
}
