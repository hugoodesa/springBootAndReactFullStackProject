package br.com.project_car_crud_backend.project_car_crud_back.infrastructure.persistence.car;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CarRepository extends JpaRepository<CarEntity, Long> {
}
