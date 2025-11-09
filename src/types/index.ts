export type TipPercent = 10 | 15 | 20;

export interface FormState {
  amount: string;          // valor como string para controlar el input
  percent: TipPercent | ''; // '' cuando no se ha elegido
}

export interface CalcResult {
  tip: number;    // monto de propina
  total: number;  // total a pagar (amount + tip)
}

export interface ValidationErrors {
  amount?: string;
  percent?: string;
}
