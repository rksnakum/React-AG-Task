import { ColDef } from 'ag-grid-community'

export const defaultColDef: ColDef = {
  sortable: true,
  filter: true,
  resizable: true,
  floatingFilter: true,
}

export const columnDefs: ColDef[] = [
  { field: 'id', headerName: 'ID', width: 80 },
  { field: 'name', headerName: 'Name' },
  { field: 'email', headerName: 'Email' },
  { field: 'role', headerName: 'Role' },
  {
    field: 'status',
    headerName: 'Status',
    cellStyle: (params: any) => ({
      color: params.value === 'Active' ? 'green' : 'red',
      fontWeight: 'bold',
    }),
  },
  { field: 'createdAt', headerName: 'Created At' },
]
