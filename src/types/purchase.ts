export interface FormValues {
  products: (string | number)[];
}

export interface CalcResult {
  subtotal: number;
  discountPercent: number; // 0, 10, 20, 30, 0 (% según rangos)
  discountValue: number;
  total: number;
}

export type ValidationErrors = {
  [key: string]: string | undefined;
};

export type Mode = 'auto' | 'button';
