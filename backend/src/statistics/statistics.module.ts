import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StatisticsService } from './statistics.service';
import { StatisticsController } from './statistics.controller';
import { Product } from '../products/entities/product.entity';
import { Box } from '../boxes/entities/box.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product, Box])],
  controllers: [StatisticsController],
  providers: [StatisticsService],
  exports: [StatisticsService],
})
export class StatisticsModule {}
