import type { AxiosInstance, AxiosResponse } from "axios";
import type { Car } from "../model/Car";
import type { Page } from "../model/Page";
import type { ICarService } from "./ICarService";

export class CarService implements ICarService {
  private axiosInstance: AxiosInstance;

  constructor(axiosInstance: AxiosInstance) {
    this.axiosInstance = axiosInstance;
  }
  edit(car: Car): Promise<AxiosResponse<Car>> {
    return this.axiosInstance.put(`/cars/${car.id}`, car);
  }

  delete(id: number): Promise<AxiosResponse<void>> {
    return this.axiosInstance.delete(`/cars/${id}`);
  }

  async create(car: Car): Promise<AxiosResponse<Car>> {
    return this.axiosInstance.post("/cars", car);
  }

  async findAll(
    page: number,
    size: number,
    sort?: string
  ): Promise<AxiosResponse<Page<Car>>> {
    return this.axiosInstance.get("/cars", {
      params: {
        page,
        size,
        sort,
      },
    });
  }
}
