export interface FinancialItem {
  id: number;
  name: string;
  comment: string;
}

export class Category {
  id = -1;
  name = '';
  children: Category[] = [];
  isOpen?: boolean = false;
  keywords?: string;
  values: number[] = [];
  level = 1;
}

export interface ReportRequest {
  startDate: string;
  endDate: string;
}

export class CategoryViewRequest {
  startDate?: string;
  endDate?: string;
  columnHeaders: string[] = [];
  categories: Category[] = [];

  static empty(): CategoryViewRequest {
    return {
      categories: [
        {
          id: 1,
          name: 'Gesamt',
          isOpen: true,
          children: [],
          values: [1000, 2000],
          level: 0,
        },
        {
          id: 2,
          name: 'Einnahmen',
          children: [],
          values: [1200, 2400],
          level: 1,
        },
        {
          id: 3,
          name: 'Ausgaben',
          children: [],
          values: [-200, -400],
          level: 1,
        },
      ],
      columnHeaders: ['Position', '2023', '2024'],
      endDate: '2024-10-01',
      startDate: '2024-10-31',
    };
  }
}

export interface FinancialReport {
  id: number;
  name: string;
  rootId: number;
  modelType: string;
  comment: string;
}

export interface NameMapping {
  id?: number;
  key: string;
  value: string;
}

export interface ValueRow {
  style: string;
  type: string;
  index: number;
  item_id: number;
  name: string;
  comment: string;
  values: number[];
  level?: number;
  columnHeaders: string[];
  color: string;
  hasChildren: boolean;
  expanded: boolean;
}

export enum Periodicity {
  MONTHLY,
  YEARLY,
}

export enum DataLevel {
  IST,
  PLAN,
}
