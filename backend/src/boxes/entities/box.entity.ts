import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { Product } from '../../products/entities/product.entity';

@Entity()
export class Box {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => Product, (product) => product.box, { cascade: true })
  products: Product[];

  @Column({ default: false })
  isFull: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
