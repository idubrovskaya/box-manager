export interface Product {
  id: number;
  name: string;
  box: {
    id: number;
    name: string;
    isFull: boolean;
  } | null;
  createdAt: string;
}

export interface Box {
  id: number;
  name: string;
  isFull: boolean;
  products: Product[];
  createdAt: string;
}

export interface StatisticsData {
  uniqueProductsCount: number;
  boxesCount: number;
  productsInCurrentBox: number;
  totalProducts: number;
  fullBoxesCount: number;
  nonFullBoxesCount: number;
  timestamp: string;
}

export interface StatisticsProps {
  statistics: StatisticsData | null;
}

export interface Report {
  StartDate: string;
  EndDate: string;
  boxes: Array<{
    name: string;
    products: string[];
  }>;
}
