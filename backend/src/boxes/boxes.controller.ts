import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { BoxesService } from './boxes.service';
import { CreateBoxDto } from './dto/box.dto';

@Controller('boxes')
export class BoxesController {
  constructor(private readonly boxesService: BoxesService) {}

  @Post()
  create(@Body() createBoxDto: CreateBoxDto) {
    return this.boxesService.create(createBoxDto.name);
  }

  @Get()
  findAll() {
    return this.boxesService.findAll();
  }

  @Get('current')
  getCurrentBox() {
    return this.boxesService.getCurrentBox();
  }

  @Get('statistics')
  getStatistics() {
    return this.boxesService.getBoxesStatistics();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.boxesService.findOne(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.boxesService.remove(+id);
  }
}
