import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { AxiosError } from "axios";
import { useRef } from "react";
import toast, { Toaster } from "react-hot-toast";
import type { Car } from "../../model/Car";
import { CarColor } from "../../model/enums/CarColor";
import { SingletonCarService } from "../../service/SingletonCarService";
import styles from "./style.module.css";

export const CarComponent = () => {
  const makeRef = useRef<HTMLInputElement | null>(null);
  const modelRef = useRef<HTMLInputElement | null>(null);
  const yearRef = useRef<HTMLInputElement | null>(null);
  const kmRef = useRef<HTMLInputElement | null>(null);

  function getValue(ref: React.RefObject<HTMLInputElement | null>): string {
    if (!ref.current) {
      return "";
    }
    return ref.current.value;
  }

  const handleSubmit = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();

    const car: Car = {
      color: CarColor.BROWN,
      km: Number(getValue(kmRef)),
      year: Number(getValue(yearRef)),
      model: getValue(modelRef),
      make: getValue(makeRef),
    };

    saveCar(car);
  };

  const saveCar = async (car: Car) => {
    try {
      const response = await SingletonCarService.instance.create({
        ...car,
      });
      const { status } = response;
      const success = status === 200;
      showToast(success);
    } catch (error) {
      console.log(error);

      const isAxiosError = error instanceof AxiosError;
      if (isAxiosError) {
        const axiosError = (await error) as AxiosError;
        console.log(axiosError.response?.data);
      }

      showToast(false);
    }
  };

  const showToast = (success: boolean) => {
    if (success) {
      toast.success("Success on create new car");
      return;
    }

    toast.error("Error on create new car");
  };

  return (
    <form className={styles["car-form"]}>
      <div className={styles.content}>
        <h1>Create a new Car</h1>
        <TextField
          required={true}
          id="make"
          label="make"
          variant="outlined"
          inputRef={makeRef}
        />
        <TextField
          required={true}
          id="model"
          label="model"
          variant="outlined"
          inputRef={modelRef}
        />
        <TextField
          required={true}
          type="number"
          id="year"
          label="year"
          variant="outlined"
          inputRef={yearRef}
        />
        <TextField
          required={true}
          type="number"
          id="km"
          label="km"
          variant="outlined"
          inputRef={kmRef}
        />
        <FormControl sx={{ minWidth: "203px" }}>
          <InputLabel id="demo-simple-select-label">Color</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={1}
            label="Color"
          >
            <MenuItem selected={true} value={10}>
              Ten
            </MenuItem>
            <MenuItem value={20}>Twenty</MenuItem>
            <MenuItem value={30}>Thirty</MenuItem>
          </Select>
        </FormControl>
        <Button size="large" onClick={handleSubmit} variant="contained">
          Create Car
        </Button>
        <Toaster position="top-right" reverseOrder={false} />{" "}
      </div>
    </form>
  );
};
