import { forwardRef } from 'react';
import { AgGridReact } from 'ag-grid-react';

export interface DataGridProps<T> {
  rowData: T[];
  columnDefs: any[];
  quickFilterText: string;
  pagination?: boolean;
  paginationPageSize?: number;
  paginationPageSizeSelector?: number[];
  animateRows?: boolean;
}

export const DataGrid = forwardRef<AgGridReact, DataGridProps<any>>(
  ({ rowData, columnDefs, quickFilterText, pagination = true, paginationPageSize = 10, paginationPageSizeSelector = [10, 20, 50], animateRows = true }, ref) => {
    return (
      <div style={{ height: '600px', width: '100%' }}>
        <AgGridReact
          ref={ref}
          rowData={rowData}
          columnDefs={columnDefs}
          quickFilterText={quickFilterText}
          pagination={pagination}
          paginationPageSize={paginationPageSize}
          paginationPageSizeSelector={paginationPageSizeSelector}
          animateRows={animateRows}
        />
      </div>
    );
  }
);

DataGrid.displayName = 'DataGrid';