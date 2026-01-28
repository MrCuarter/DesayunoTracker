export enum BreakfastType {
  CEREAL = 'Cereales',
  TOAST = 'Tostadas',
  FRUIT = 'Fruta',
  DAIRY = 'Lácteos',
  PASTRY = 'Bollería',
  EGGS = 'Huevos',
  SANDWICH = 'Bocadillo',
  COFFEE = 'Café',
  CHOCOLATE = 'Chocolate',
  CHORIZO = 'Chorizo',
  NOTHING = 'Nada',
  OTHER = 'Otro'
}

export interface Student {
  id: string;
  name: string;
  breakfast: BreakfastType[];
  customDetails?: string;
  timestamp: number;
}

export interface BreakfastOptionConfig {
  type: BreakfastType;
  icon: string; // Emoji
  color: string; // Tailwind color class base (e.g., 'orange')
  bgColor: string;
  textColor: string;
  borderColor: string;
}