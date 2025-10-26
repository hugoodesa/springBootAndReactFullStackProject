import "bootstrap/dist/css/bootstrap.min.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { CarComponent } from "./components/FormCar";
import { ListCar } from "./components/ListCar";
import NavBar from "./components/Menu";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<ListCar />} />
        <Route path="/list" element={<ListCar />} />
        <Route path="/create" element={<CarComponent />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
