package br.com.project_car_crud_backend.project_car_crud_back.infrastructure.persistence.car;

import br.com.project_car_crud_backend.project_car_crud_back.domain.enums.CarColor;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "cars")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class CarEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String make;
    private String model;
    @Column(name = "car_year")
    private Integer year;
    @Enumerated(EnumType.STRING)
    private CarColor color;
    private Long km;

}
