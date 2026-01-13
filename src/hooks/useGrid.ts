import { useMemo } from 'react'
import { defaultColDef } from '../components/Grid/gridConfig'

export const useGrid = () => {
  const memoizedDefaultColDef = useMemo(() => defaultColDef, [])

  const gridOptions = useMemo(
    () => ({
      rowSelection: 'multiple' as const,
      animateRows: true,
      pagination: true,
      paginationPageSize: 10,
    }),
    []
  )

  return { memoizedDefaultColDef, gridOptions }
}
