import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';
import { Box } from '../boxes/entities/box.entity';
import { Product } from '../products/entities/product.entity';
import { StatisticsModule } from '../statistics/statistics.module';

@Module({
  imports: [TypeOrmModule.forFeature([Box, Product]), StatisticsModule],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
