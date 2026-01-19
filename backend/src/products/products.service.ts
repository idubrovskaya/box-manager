import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Box } from '../boxes/entities/box.entity';
import { CreateProductDto } from './dto/product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    @InjectRepository(Box)
    private boxesRepository: Repository<Box>,
  ) {}

  async create(createProductDto: CreateProductDto) {
    const existingProduct = await this.productsRepository
      .createQueryBuilder('product')
      .where('LOWER(product.name) = LOWER(:name)', {
        name: createProductDto.name,
      })
      .getOne();

    if (existingProduct) {
      throw new ConflictException(
        `Продукт "${createProductDto.name}" уже существует.`,
      );
    }

    const nonFullBoxes = await this.boxesRepository.find({
      where: { isFull: false },
      order: { createdAt: 'ASC' },
    });

    let currentBox: Box | null = null;

    for (const box of nonFullBoxes) {
      const productCount = await this.productsRepository.count({
        where: { box: { id: box.id } },
      });

      console.log(`Коробка "${box.name}": ${productCount}/5 продуктов`);

      if (productCount < 5) {
        currentBox = box;
        break;
      } else {
        box.isFull = true;
        await this.boxesRepository.save(box);
        console.log(`Коробка "${box.name}" помечена как заполненная`);
      }
    }

    if (!currentBox) {
      const boxCount = await this.boxesRepository.count();
      currentBox = this.boxesRepository.create({
        name: `Коробка #${boxCount + 1}`,
        isFull: false,
      });
      await this.boxesRepository.save(currentBox);
      console.log(`Создана новая коробка: "${currentBox.name}"`);
    }

    const product = this.productsRepository.create({
      name: createProductDto.name,
      box: currentBox,
    });

    await this.productsRepository.save(product);

    const productsInBox = await this.productsRepository.count({
      where: { box: { id: currentBox.id } },
    });

    console.log(
      `После добавления: коробка "${currentBox.name}" имеет ${productsInBox}/5 продуктов`,
    );

    if (productsInBox >= 5) {
      currentBox.isFull = true;
      await this.boxesRepository.save(currentBox);
      console.log(`Коробка "${currentBox.name}" теперь заполнена!`);
    }

    return await this.productsRepository.findOne({
      where: { id: product.id },
      relations: ['box'],
    });
  }

  async findAll() {
    return this.productsRepository.find({
      relations: ['box'],
      order: { createdAt: 'DESC' },
    });
  }

  async remove(id: number) {
    const product = await this.productsRepository.findOne({
      where: { id },
      relations: ['box'],
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    const box = product.box;
    const boxId = box?.id;

    await this.productsRepository.remove(product);

    if (boxId) {
      const remainingProducts = await this.productsRepository.count({
        where: { box: { id: boxId } },
      });

      console.log(
        `В коробке "${box.name}" осталось продуктов: ${remainingProducts}`,
      );

      if (remainingProducts === 0) {
        await this.boxesRepository.remove(box);
        console.log(`Коробка "${box.name}" удалена, так как стала пустой`);

        return {
          message:
            'Product deleted successfully. Box was also deleted as it became empty.',
          deletedBox: box.name,
        };
      } else {
        const shouldBeFull = remainingProducts >= 5;
        if (box.isFull !== shouldBeFull) {
          box.isFull = shouldBeFull;
          await this.boxesRepository.save(box);
          console.log(
            `Статус коробки "${box.name}" обновлен: isFull = ${shouldBeFull}`,
          );
        }
      }
    }

    return { message: 'Product deleted successfully' };
  }
}
