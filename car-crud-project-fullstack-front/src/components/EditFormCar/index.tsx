import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import type { Car } from "../../model/Car";
import { CarColor } from "../../model/enums/CarColor";
import { SingletonCarService } from "../../service/SingletonCarService";
import styles from "./style.module.css";

interface EditFormCarProps {
  carEdit: Car | null;
  updateList: () => void;
  handleCloseModal: () => void;
}

export const EditFormCar = ({
  carEdit,
  updateList,
  handleCloseModal: onUpdate,
}: EditFormCarProps) => {
  const [id, setId] = useState(0);
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState<number | "">("");
  const [km, setKm] = useState<number | "">("");
  const [color, setColor] = useState<CarColor>(CarColor.BLACK);

  // quando abrir o modal e o carEdit for passado
  useEffect(() => {
    console.log(carEdit);
    if (carEdit) {
      setMake(carEdit.make);
      setModel(carEdit.model);
      setYear(carEdit.year);
      setKm(carEdit.km);
      setColor(carEdit.color);
      setId(carEdit.id ?? 0);
    }
  }, [carEdit]);

  const handleSubmit = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();

    const car: Car = {
      make,
      model,
      year: Number(year),
      km: Number(km),
      color,
      id,
    };

    await editCar(car);
  };

  const editCar = async (car: Car) => {
    try {
      const response = await SingletonCarService.instance.edit(car);
      const success = response.status === 200;
      showToast(success);
      updateList();
      onUpdate();
    } catch (error) {
      console.error(error);
      showToast(false);
    }
  };

  const showToast = (success: boolean) => {
    if (success) toast.success("Success on edit car");
    else toast.error("Error on edit car");
  };

  return (
    <form className={styles["car-form"]}>
      <div className={styles.content}>
        <TextField
          required
          id="make"
          label="Make"
          variant="outlined"
          value={make}
          onChange={(e) => setMake(e.target.value)}
        />

        <TextField
          required
          id="model"
          label="Model"
          variant="outlined"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />

        <TextField
          required
          type="number"
          id="year"
          label="Year"
          variant="outlined"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
        />

        <TextField
          required
          type="number"
          id="km"
          label="Km"
          variant="outlined"
          value={km}
          onChange={(e) => setKm(Number(e.target.value))}
        />

        <FormControl sx={{ minWidth: "203px" }}>
          <InputLabel id="color-select-label">Color</InputLabel>
          <Select
            labelId="color-select-label"
            id="color-select"
            value={color}
            label="Color"
            onChange={(e) => setColor(e.target.value as CarColor)}
          >
            {Object.values(CarColor).map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button size="large" onClick={handleSubmit} variant="contained">
          Edit Car
        </Button>

        <Toaster position="top-right" reverseOrder={false} />
      </div>
    </form>
  );
};
