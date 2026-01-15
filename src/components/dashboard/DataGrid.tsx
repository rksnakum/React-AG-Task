import { forwardRef } from 'react';
import { AgGridReact } from 'ag-grid-react';

export interface DataGridProps<T> {
  rowData: T[];
  columnDefs: any[];
  quickFilterText: string;
}

export const DataGrid = forwardRef<AgGridReact, DataGridProps<any>>(
  ({ rowData, columnDefs, quickFilterText }, ref) => {
    return (
      <div style={{ height: '600px', width: '100%' }}>
        <AgGridReact
          ref={ref}
          rowData={rowData}
          columnDefs={columnDefs}
          quickFilterText={quickFilterText}
          pagination={true}
          paginationPageSize={10}
        />
      </div>
    );
  }
);

DataGrid.displayName = 'DataGrid';