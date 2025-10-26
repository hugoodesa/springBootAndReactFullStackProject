package br.com.project_car_crud_backend.project_car_crud_back.application.gateways;

import br.com.project_car_crud_backend.project_car_crud_back.domain.entity.Car;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.dto.CreateCarResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface CarGateway {

    Car createCar(Car car);

    Page<CreateCarResponse> getAll(Pageable pageable);

    void deleteCar(Long id);

    Car updateCar(Long id, Car car);
}
