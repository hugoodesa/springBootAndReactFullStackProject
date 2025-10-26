import { axiosInstance } from "../api/CarApi";
import { CarService } from "./CarService";

export class SingletonCarService {
  static #instance: CarService;

  private constructor() {}

  public static get instance(): CarService {
    if (!SingletonCarService.#instance) {
      SingletonCarService.#instance = new CarService(axiosInstance);
    }

    return SingletonCarService.#instance;
  }
}
