import type {
  ColDef,
  ValueFormatterParams,
  ValueGetterParams,
} from 'ag-grid-community';
import { Employee } from '../types/employee';

export const employeeColumnDefs: ColDef<Employee>[] = [
  { headerName: 'ID', field: 'id', width: 80, pinned: 'left' },
  {
    headerName: 'Name',
    valueGetter: (p: ValueGetterParams<Employee, string>) =>
      `${p.data?.firstName ?? ''} ${p.data?.lastName ?? ''}`,
    filter: 'agTextColumnFilter',
  },
  { field: 'email', filter: 'agTextColumnFilter' },
  { field: 'department', filter: 'agSetColumnFilter' },
  { field: 'position', filter: 'agTextColumnFilter' },
  {
    field: 'salary',
    filter: 'agNumberColumnFilter',
    valueFormatter: (p: ValueFormatterParams<Employee, number>) =>
      p.value != null ? `₹${p.value.toLocaleString()}` : '',
  },
  { field: 'location', filter: 'agSetColumnFilter' },
  { field: 'performanceRating', headerName: 'Rating' },
  { field: 'projectsCompleted' },
  {
    field: 'isActive',
    headerName: 'Active',
    cellRenderer: (p: { value: boolean }) =>
      p.value ? '✅ Active' : '❌ Inactive',
    filter: 'agSetColumnFilter',
  },
  {
    field: 'skills',
    valueFormatter: (p: ValueFormatterParams<Employee, string[]>) =>
      p.value?.join(', ') ?? '',
  },
  { field: 'manager' },
];
