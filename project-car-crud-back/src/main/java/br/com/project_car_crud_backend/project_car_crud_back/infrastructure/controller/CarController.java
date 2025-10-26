package br.com.project_car_crud_backend.project_car_crud_back.infrastructure.controller;

import br.com.project_car_crud_backend.project_car_crud_back.application.usecases.CreateCarInteractor;
import br.com.project_car_crud_backend.project_car_crud_back.domain.entity.Car;
import br.com.project_car_crud_backend.project_car_crud_back.domain.enums.CarColor;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.dto.CreateCarRequest;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.dto.CreateCarResponse;
import br.com.project_car_crud_backend.project_car_crud_back.infrastructure.mapper.CarMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/v1/api/cars")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173", allowedHeaders = "*")
public class CarController {

    private final CarMapper carMapper;
    private final CreateCarInteractor createCarInteractor;

    @PostMapping
    public ResponseEntity<?> createCar(@RequestBody CreateCarRequest carRequest) {
        try {
            Car car = createCarInteractor.createCar(carMapper.requestToDomain(carRequest));
            return ResponseEntity.ok(carMapper.domainToResponse(car));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateCar(@PathVariable Long id, @RequestBody CreateCarRequest carRequest) {
        try {
            Car car = createCarInteractor.updateCar(id, carMapper.requestToDomain(carRequest));
            return ResponseEntity.ok(carMapper.domainToResponse(car));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @GetMapping
    public Page<CreateCarResponse> getAll(@PageableDefault Pageable pageable) {
        return createCarInteractor.getAll(pageable);
    }

    @GetMapping("/colors")
    public ResponseEntity<List<String>> getColorStats() {
        return ResponseEntity.ok(CarColor.getAllDescriptions());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCar(@PathVariable Long id) {
        createCarInteractor.deleteCar(id);
        return ResponseEntity.noContent().build();
    }

}

