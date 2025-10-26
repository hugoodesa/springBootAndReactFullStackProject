package br.com.project_car_crud_backend.project_car_crud_back.infrastructure.dto;

import br.com.project_car_crud_backend.project_car_crud_back.domain.enums.CarColor;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateCarResponse {

    private Long id;
    private String make;
    private String model;
    private Integer year;
    private CarColor color;
    private Long km;

}
