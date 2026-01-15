import { useRef, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';

import { DataGrid } from './DataGrid';
import { DashboardActions } from './DashboardActions';
import { Employee } from '../types/employee';
import { DashboardHeader } from './DashboardHeader';
import  employeesData  from "../../data/employees.json"
import { employeeColumnDefs } from './employeeColumns';


const Dashboard = () => {
  const gridRef = useRef<AgGridReact<Employee>>(null);
  const [search, setSearch] = useState('');

  return (
    <div style={{ padding: 24 }}>
      <DashboardHeader
        title="Employee Dashboard"
        subtitle="Client-side AG Grid with filtering, sorting, pagination and export"
      />

      <DashboardActions
        search={search}
        onSearchChange={setSearch}
        onExport={() =>
          gridRef.current?.api.exportDataAsCsv({ fileName: 'employees.csv' })
        }
        onClear={() => gridRef.current?.api.setFilterModel(null)}
      />

      <DataGrid
        ref={gridRef}
        rowData={employeesData.employees}
        columnDefs={employeeColumnDefs}
        quickFilterText={search}
        pagination={true}
        paginationPageSize={10}
        paginationPageSizeSelector={[10, 20, 50]}
      />
    </div>
  );
};

export default Dashboard;
