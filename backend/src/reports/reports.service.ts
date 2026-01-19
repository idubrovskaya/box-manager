import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Box } from '../boxes/entities/box.entity';
import { Product } from '../products/entities/product.entity';
import { ReportDto, ReportBoxDto } from './dto/report.dto';
import { StatisticsService } from '../statistics/statistics.service';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Box)
    private boxesRepository: Repository<Box>,
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    private statisticsService: StatisticsService,
  ) {}

  async generateReport(): Promise<ReportDto> {
    const boxes = await this.boxesRepository.find({
      relations: ['products'],
      order: {
        createdAt: 'ASC',
      },
    });

    const reportBoxes: ReportBoxDto[] = boxes.map((box) => ({
      name: box.name,
      products: box.products.map((product) => product.name),
    }));

    const startDate = this.statisticsService.getSystemStartDate();
    const endDate = new Date();

    const formatDate = (date: Date): string => {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      const seconds = String(date.getSeconds()).padStart(2, '0');

      return `${day}.${month}.${year}, ${hours}:${minutes}:${seconds}`;
    };

    return {
      startDate: formatDate(startDate),
      endDate: formatDate(endDate),
      boxes: reportBoxes,
    };
  }

  async generateReportForDownload(): Promise<{
    content: string;
    filename: string;
  }> {
    const report = await this.generateReport();

    const content = JSON.stringify(report, null, 2);

    const dateStr = new Date().toISOString().split('T')[0];
    const filename = `box-manager-report-${dateStr}.json`;

    return { content, filename };
  }
}
