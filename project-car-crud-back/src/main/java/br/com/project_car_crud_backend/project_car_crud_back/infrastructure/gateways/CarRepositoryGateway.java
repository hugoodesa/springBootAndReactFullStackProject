package br.com.project_car_crud_backend.project_car_crud_back.infrastructure.gateways;

import br.com.project_car_crud_backend.project_car_crud_back.application.gateways.CarGateway;
import br.com.project_car_crud_backend.project_car_crud_back.domain.entity.Car;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.dto.CreateCarResponse;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.mapper.CarMapper;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.persistence.car.CarEntity;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.persistence.car.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class CarRepositoryGateway implements CarGateway {

    private final CarMapper carMapper;
    private final CarRepository carRepository;

    @Override
    public Car createCar(Car car) {
        CarEntity carEntity = carRepository.save(carMapper.toEntity(car));
        return carMapper.toDomain(carEntity);
    }

    @Override
    public Page<CreateCarResponse> getAll(Pageable pageable) {
        return carRepository.findAll(pageable).map(carMapper::entityToDTO);
    }

    @Override
    public void deleteCar(Long id) {
        this.carRepository.deleteById(id);
    }

    @Override
    public Car updateCar(Long id, Car car) {
        CarEntity entity = this.carMapper.toEntity(car);
        entity.setId(id);
        CarEntity saved = this.carRepository.save(entity);
        return this.carMapper.toDomain(saved);
    }
}
