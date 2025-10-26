package br.com.project_car_crud_backend.project_car_crud_back.infrastructure.mapper;

import br.com.project_car_crud_backend.project_car_crud_back.domain.entity.Car;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.dto.CreateCarRequest;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.dto.CreateCarResponse;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.persistence.car.CarEntity;
import org.springframework.stereotype.Component;

@Component
public class CarMapper {

    public Car requestToDomain(CreateCarRequest request) {
        if (request == null) return null;

        return new Car(request.getMake(), request.getModel(), request.getYear(), request.getColor(), request.getKm());
    }

    public CreateCarResponse domainToResponse(Car car) {
        if (car == null) return null;

        CreateCarResponse response = new CreateCarResponse();
        response.setMake(car.getMake());
        response.setModel(car.getModel());
        response.setYear(car.getYear());
        response.setColor(car.getColor());
        response.setKm(car.getKm());
        return response;
    }

    public CreateCarResponse entityToDTO(CarEntity car) {
        if (car == null) return null;

        CreateCarResponse response = new CreateCarResponse();
        response.setId(car.getId());
        response.setMake(car.getMake());
        response.setModel(car.getModel());
        response.setYear(car.getYear());
        response.setColor(car.getColor());
        response.setKm(car.getKm());
        return response;
    }

    public CarEntity toEntity(Car car) {
        if (car == null) return null;

        CarEntity entity = new CarEntity();
        entity.setMake(car.getMake());
        entity.setModel(car.getModel());
        entity.setYear(car.getYear());
        entity.setColor(car.getColor());
        entity.setKm(car.getKm());
        return entity;
    }

    public Car toDomain(CarEntity entity) {
        if (entity == null) return null;

        return new Car(entity.getMake(), entity.getModel(), entity.getYear(), entity.getColor(), entity.getKm());
    }
}
