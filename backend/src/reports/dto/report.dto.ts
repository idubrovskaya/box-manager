export class ReportBoxDto {
  name: string;
  products: string[];
}

export class ReportDto {
  startDate: string;
  endDate: string;
  boxes: ReportBoxDto[];
}
