import React from 'react'
import DataGrid from '../Grid/DataGrid'
import { columnDefs } from '../Grid/gridConfig'
import { sampleData } from '../../data/sampleData'
import GridToolbar from '../Grid/GridToolbar'

export const Dashboard: React.FC = () => {
  return (
    <div style={{ padding: 24 }}>
      <h2>User Management Dashboard</h2>
      <p>Client-side AG Grid with filtering, sorting and pagination</p>

      <GridToolbar onRefresh={() => window.location.reload()} />

      <DataGrid rowData={sampleData} columnDefs={columnDefs} />
    </div>
  )
}

export default Dashboard
