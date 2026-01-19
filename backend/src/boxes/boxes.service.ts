import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Box } from './entities/box.entity';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class BoxesService {
  constructor(
    @InjectRepository(Box)
    private boxesRepository: Repository<Box>,
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async create(name?: string) {
    const boxCount = await this.boxesRepository.count();
    const boxName = name || `Коробка #${boxCount + 1}`;

    const box = this.boxesRepository.create({
      name: boxName,
      isFull: false,
    });

    return await this.boxesRepository.save(box);
  }

  async findAll() {
    const boxes = await this.boxesRepository.find({
      order: { createdAt: 'ASC' },
    });

    const boxesWithProducts = await Promise.all(
      boxes.map(async (box) => {
        const products = await this.productsRepository.find({
          where: { box: { id: box.id } },
        });

        const shouldBeFull = products.length >= 5;
        if (box.isFull !== shouldBeFull) {
          box.isFull = shouldBeFull;
          await this.boxesRepository.save(box);
        }

        return {
          ...box,
          products,
        };
      }),
    );

    return boxesWithProducts;
  }

  async findOne(id: number) {
    const box = await this.boxesRepository.findOne({
      where: { id },
    });

    if (!box) {
      throw new NotFoundException(`Box with ID ${id} not found`);
    }

    const products = await this.productsRepository.find({
      where: { box: { id } },
    });

    return {
      ...box,
      products,
    };
  }

  async remove(id: number) {
    const box = await this.boxesRepository.findOne({
      where: { id },
    });

    if (!box) {
      throw new NotFoundException(`Box with ID ${id} not found`);
    }

    await this.productsRepository.delete({ box: { id } });

    await this.boxesRepository.remove(box);

    return {
      message: `Box "${box.name}" and all its products have been deleted`,
      deletedBox: box.name,
      deletedProductsCount: await this.productsRepository.count({
        where: { box: { id } },
      }),
    };
  }

  async getCurrentBox() {
    const boxes = await this.boxesRepository.find({
      where: { isFull: false },
      order: { createdAt: 'ASC' },
    });

    for (const box of boxes) {
      const productCount = await this.productsRepository.count({
        where: { box: { id: box.id } },
      });

      if (productCount < 5) {
        const products = await this.productsRepository.find({
          where: { box: { id: box.id } },
        });

        return {
          ...box,
          products,
        };
      } else {
        box.isFull = true;
        await this.boxesRepository.save(box);
      }
    }

    return this.create();
  }

  async getBoxesStatistics() {
    const boxes = await this.findAll();

    const totalBoxes = boxes.length;
    const fullBoxes = boxes.filter((box) => box.isFull).length;
    const nonFullBoxes = totalBoxes - fullBoxes;
    const totalProducts = boxes.reduce(
      (sum, box) => sum + box.products.length,
      0,
    );

    return {
      totalBoxes,
      fullBoxes,
      nonFullBoxes,
      totalProducts,
      boxes: boxes.map((box) => ({
        id: box.id,
        name: box.name,
        productCount: box.products.length,
        isFull: box.isFull,
      })),
    };
  }

  async fixBoxesStatus() {
    const boxes = await this.boxesRepository.find();
    let fixed = 0;

    for (const box of boxes) {
      const productCount = await this.productsRepository.count({
        where: { box: { id: box.id } },
      });

      const shouldBeFull = productCount >= 5;

      if (box.isFull !== shouldBeFull) {
        box.isFull = shouldBeFull;
        await this.boxesRepository.save(box);
        fixed++;
        console.log(
          `Исправлена коробка "${box.name}": isFull = ${shouldBeFull} (${productCount} продуктов)`,
        );
      }
    }

    return {
      fixedBoxes: fixed,
      totalBoxes: boxes.length,
      message:
        fixed > 0
          ? `Исправлено ${fixed} коробок`
          : 'Все коробки имеют правильный статус',
    };
  }
}
