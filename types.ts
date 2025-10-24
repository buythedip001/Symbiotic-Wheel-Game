
export type Multiplier = 2 | 3 | 6 | 48;

export const MULTIPLIERS: Multiplier[] = [2, 3, 6, 48];

export type Bets = {
  [key in Multiplier]?: number;
};

export interface MultiplierOption {
  value: Multiplier;
  color: string;
  textColor: string;
  bgColor: string;
  iconBg: string;
}

export const MULTIPLIER_OPTIONS: MultiplierOption[] = [
  { value: 2, color: 'bg-slate-600', textColor: 'text-slate-300', bgColor: 'bg-slate-700 hover:bg-slate-600', iconBg: 'bg-slate-800' },
  { value: 3, color: 'bg-blue-600', textColor: 'text-blue-200', bgColor: 'bg-blue-700 hover:bg-blue-600', iconBg: 'bg-blue-800' },
  { value: 6, color: 'bg-amber-700', textColor: 'text-amber-200', bgColor: 'bg-amber-800 hover:bg-amber-700', iconBg: 'bg-amber-900' },
  { value: 48, color: 'bg-red-700', textColor: 'text-red-200', bgColor: 'bg-red-800 hover:bg-red-700', iconBg: 'bg-red-900' },
];
