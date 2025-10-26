package br.com.project_car_crud_backend.project_car_crud_back.application.usecases;

import br.com.project_car_crud_backend.project_car_crud_back.application.gateways.CarGateway;
import br.com.project_car_crud_backend.project_car_crud_back.domain.entity.Car;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.dto.CreateCarResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CreateCarInteractor {

    private final CarGateway carGateway;

    public Car createCar(Car car) {
        return carGateway.createCar(car);
    }

    public Page<CreateCarResponse> getAll(Pageable pageable) {
        return carGateway.getAll(pageable);
    }

    public void deleteCar(Long id) {
        this.carGateway.deleteCar(id);
    }

    public Car updateCar(Long id, Car car) {
        return this.carGateway.updateCar(id, car);
    }
}
