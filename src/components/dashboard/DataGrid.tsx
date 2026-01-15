import { AgGridReact } from 'ag-grid-react';
import { ColDef } from 'ag-grid-community';
import { useMemo, forwardRef } from 'react';

interface DataGridProps<T> {
    rowData: T[];
    columnDefs: ColDef<T>[];
    quickFilterText?: string;
}

function DataGridInner<T>(
    { rowData, columnDefs, quickFilterText }: DataGridProps<T>,
    ref: React.Ref<AgGridReact<T>>
) {
    const defaultColDef = useMemo<ColDef>(() => ({
        flex: 1,
        minWidth: 120,
        sortable: true,
        filter: true,
        resizable: true,
    }), []);

    return (
        <div className="ag-theme-quartz" style={{ height: 520 }}>
            <AgGridReact<T>
                ref={ref}
                rowData={rowData}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                pagination
                paginationPageSize={10}
                paginationPageSizeSelector={[10, 20, 50]}
                animateRows
                quickFilterText={quickFilterText}
            />
        </div>
    );
}

export const DataGrid = forwardRef(DataGridInner) as
    <T>(p: DataGridProps<T> & { ref?: React.Ref<AgGridReact<T>> }) => JSX.Element;
