import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Box } from '../../boxes/entities/box.entity';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @ManyToOne(() => Box, (box) => box.products, { onDelete: 'CASCADE' })
  box: Box;

  @CreateDateColumn()
  createdAt: Date;
}
