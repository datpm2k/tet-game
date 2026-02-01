import { IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Username không được để trống' })
  username: string;

  constructor(init?: Partial<CreateUserDto>) {
    Object.assign(this, init);
  }
}
