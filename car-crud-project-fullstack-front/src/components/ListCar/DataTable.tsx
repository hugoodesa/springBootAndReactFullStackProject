import { Button, Paper } from "@mui/material";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";
import {
  DataGrid,
  type GridColDef,
  type GridPaginationModel,
  type GridRenderCellParams,
} from "@mui/x-data-grid";
import { useCallback, useEffect, useState } from "react";
import type { Car } from "../../model/Car";
import { SingletonCarService } from "../../service/SingletonCarService";
import { CentralizedContainer } from "../CentralizerContainer";
import { EditFormCar } from "../EditFormCar";
import styles from "./style.module.css";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

export default function DataTable() {
  const [carEdit, setCarEdit] = useState<Car | null>(null);
  const [rows, setRows] = useState<Car[]>([]);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [rowCount, setRowCount] = useState(0);
  const [loading, setLoading] = useState(false);

  /*modal*/
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const deleteCar = async (id: number) => {
    try {
      await SingletonCarService.instance.delete(id);
      fetchCars(page, pageSize);
    } catch (error) {
      console.error("Erro ao deletar carro:", error);
    }
  };

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "make", headerName: "MAKE", width: 130 },
    { field: "model", headerName: "MODEL", width: 130 },
    { field: "year", headerName: "YEAR", width: 90 },
    { field: "km", headerName: "KM", width: 100 },
    { field: "color", headerName: "COLOR", width: 100 },
    {
      field: "actions",
      headerName: "Actions",
      width: 180,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <div className={styles.actions}>
          <Button
            variant="contained"
            color="error"
            onClick={() => deleteCar(params.row.id)}
          >
            Delete
          </Button>
          <Button
            variant="contained"
            color="info"
            onClick={() => {
              setCarEdit(params.row);
              handleOpen();
            }}
          >
            Edit
          </Button>
        </div>
      ),
    },
  ];

  const fetchCars = useCallback(async (page: number, size: number) => {
    setLoading(true);
    try {
      const response = await SingletonCarService.instance.findAll(page, size);
      setRows(response.data.content);
      setRowCount(response.data.totalElements);
    } catch (error) {
      console.error("Erro ao buscar carros:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateList = () => {
    fetchCars(page, pageSize);
  };

  useEffect(() => {
    fetchCars(page, pageSize);
  }, [fetchCars, page, pageSize]);

  const handlePaginationModelChange = (model: GridPaginationModel) => {
    setPage(model.page);
    setPageSize(model.pageSize);
  };

  return (
    <CentralizedContainer>
      <div className={styles.table}>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Edit Car
            </Typography>
            <EditFormCar
              handleCloseModal={handleClose}
              updateList={updateList}
              carEdit={carEdit}
            />
            <Button size="large" onClick={handleClose} variant="outlined">
              Cancel
            </Button>
          </Box>
        </Modal>
        <Paper sx={{ height: 500, width: "fit-content" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            getRowId={(row) => row.id}
            paginationMode="server"
            rowCount={rowCount}
            paginationModel={{ page, pageSize }}
            onPaginationModelChange={handlePaginationModelChange}
            pageSizeOptions={[5, 10, 20]}
            loading={loading}
          />
        </Paper>
      </div>
    </CentralizedContainer>
  );
}
