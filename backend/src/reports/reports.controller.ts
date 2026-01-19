import { Controller, Get, Res, Header } from '@nestjs/common';
import { ReportsService } from './reports.service';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get()
  async getReport() {
    return this.reportsService.generateReport();
  }

  @Get('download')
  @Header('Content-Type', 'application/json')
  async downloadReport(@Res() res: any) {
    const { content, filename } =
      await this.reportsService.generateReportForDownload();

    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    res.send(content);
  }
}
