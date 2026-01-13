import React from 'react'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-quartz.css'

import { useGrid } from '../../hooks/useGrid'
import type { ColDef } from 'ag-grid-community'

interface DataGridProps<T> {
  rowData: T[]
  columnDefs: ColDef[]
  height?: number
}

export const DataGrid = <T,>({ rowData, columnDefs, height = 500 }: DataGridProps<T>) => {
  const { memoizedDefaultColDef, gridOptions } = useGrid()

  return (
    <div className="ag-theme-quartz" style={{ height, width: '100%' }}>
      <AgGridReact rowData={rowData} columnDefs={columnDefs} defaultColDef={memoizedDefaultColDef} {...gridOptions} />
    </div>
  )
}

export default DataGrid
