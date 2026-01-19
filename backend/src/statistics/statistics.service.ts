import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../products/entities/product.entity';
import { Box } from '../boxes/entities/box.entity';
import { StatisticsDto } from './dto/statistics.dto';

@Injectable()
export class StatisticsService {
  private systemStartDate: Date;

  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    @InjectRepository(Box)
    private boxesRepository: Repository<Box>,
  ) {
    this.systemStartDate = new Date();
  }

  async getStatistics(): Promise<StatisticsDto> {
    const uniqueProductsCount = await this.productsRepository.count();

    const boxesCount = await this.boxesRepository.count();

    const currentBox = await this.boxesRepository.findOne({
      where: { isFull: false },
      relations: ['products'],
      order: { createdAt: 'DESC' },
    });

    const productsInCurrentBox = currentBox ? currentBox.products.length : 0;

    const totalProducts = await this.productsRepository.count();

    const fullBoxesCount = await this.boxesRepository.count({
      where: { isFull: true },
    });

    const nonFullBoxesCount = boxesCount - fullBoxesCount;

    return {
      uniqueProductsCount,
      boxesCount,
      productsInCurrentBox,
      totalProducts,
      fullBoxesCount,
      nonFullBoxesCount,
      timestamp: new Date(),
    };
  }

  getSystemStartDate(): Date {
    return this.systemStartDate;
  }

  async updateStatisticsAfterOperation(): Promise<StatisticsDto> {
    return this.getStatistics();
  }
}
