package br.com.project_car_crud_backend.project_car_crud_back.domain.enums;

import lombok.Getter;

import java.util.ArrayList;
import java.util.List;

@Getter
public enum CarColor {

    RED("Red"),
    BLUE("Blue"),
    BLACK("Black"),
    WHITE("White"),
    GREY("Grey"),
    SILVER("Silver"),
    GREEN("Green"),
    YELLOW("Yellow"),
    ORANGE("Orange"),
    BROWN("Brown");

    private final String description;

    CarColor(String description) {
        this.description = description;
    }

    public static List<String> getAllDescriptions() {
        List<String> descriptions = new ArrayList<>();
        for (CarColor color : CarColor.values()) {
            descriptions.add(color.description);
        }
        return descriptions;
    }

}
