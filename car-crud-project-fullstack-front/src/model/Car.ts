import type { CarColor } from "./enums/CarColor";

export interface Car {
  id?: number;
  make: string;
  model: string;
  year: number;
  color: CarColor;
  km: number;
}
