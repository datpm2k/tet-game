import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('lixi')
export class Lixi {
  @PrimaryGeneratedColumn('increment', { name: 'id' })
  id: number;

  @Column({ name: 'total_amount' })
  totalAmount: number;

  @Column({ name: 'remaining_amount' })
  remainingAmount: number;

  @Column({ name: 'total_bags' })
  totalBags: number;

  @Column({ name: 'remaining_bags' })
  remainingBags: number;

  @ManyToMany(() => User, (user) => user.lixis)
  users: User[];
}
