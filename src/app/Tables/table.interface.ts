type StatusTable =  "DISPONIBLE" | "RESERVADA" | "FUERA_DE_SERVICIO";

export interface TableData {
  tableNumber: string;
  capacity: string;
  status: StatusTable;
  isTableVip: boolean;
}

export interface TableResponse {
    id: string;
    tableNumber: string;
    capacity: string;
    status: StatusTable;
    isTableVip: boolean;

}