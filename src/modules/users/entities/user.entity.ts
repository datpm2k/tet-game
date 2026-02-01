import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Lixi } from '../../lixi/entities/lixi.entity';

@Entity('user')
export class User {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'username' })
  username: string;

  @ManyToMany(() => Lixi, (lixi) => lixi.users)
  @JoinTable({ name: 'user_lixi' })
  lixis: Lixi[];
}
