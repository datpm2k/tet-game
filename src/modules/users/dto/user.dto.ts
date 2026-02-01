export class UserDto {
  id: string;
  username: string;

  constructor(init?: Partial<UserDto>) {
    Object.assign(this, init);
  }
}
