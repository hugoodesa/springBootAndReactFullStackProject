package br.com.project_car_crud_backend.project_car_crud_back.domain.entity;

import br.com.project_car_crud_backend.project_car_crud_back.domain.enums.CarColor;
import lombok.Data;

@Data
public class Car {

    private String make;
    private String model;
    private Integer year;
    private CarColor color;
    private Long km;


    public Car(String make, String model, Integer year, CarColor color, Long km) {
        if (make == null || make.isBlank()) {
            throw new IllegalArgumentException("Make cannot be empty");
        }
        if (model == null || model.isBlank()) {
            throw new IllegalArgumentException("Model cannot be empty");
        }
        if (year == null || year < 1886 || year > java.time.Year.now().getValue()) {
            throw new IllegalArgumentException("Invalid car year");
        }
        if (km == null || km < 0) {
            throw new IllegalArgumentException("Kilometers cannot be negative");
        }
        if (color == null) {
            throw new IllegalArgumentException("Color is required");
        }

        this.make = make;
        this.model = model;
        this.year = year;
        this.color = color;
        this.km = km;
    }

    public Car() {
        if (make == null || make.isBlank()) {
            throw new IllegalArgumentException("Make cannot be empty");
        }
        if (model == null || model.isBlank()) {
            throw new IllegalArgumentException("Model cannot be empty");
        }
        if (year == null || year < 1886 || year > java.time.Year.now().getValue()) {
            throw new IllegalArgumentException("Invalid car year");
        }
        if (km == null || km < 0) {
            throw new IllegalArgumentException("Kilometers cannot be negative");
        }
        if (color == null) {
            throw new IllegalArgumentException("Color is required");
        }
    }
}
