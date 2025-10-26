import type { AxiosResponse } from "axios";
import type { Car } from "../model/Car";
import type { Page } from "../model/Page";

export interface ICarService {
  create(car: Car): Promise<AxiosResponse<Car>>;
  edit(car: Car): Promise<AxiosResponse<Car>>;
  delete(id: number): Promise<AxiosResponse<void>>;
  findAll(
    page: number,
    size: number,
    sort: string
  ): Promise<AxiosResponse<Page<Car>>>;
}
