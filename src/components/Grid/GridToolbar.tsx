import React from 'react'

export const GridToolbar: React.FC<{ onRefresh?: () => void }> = ({ onRefresh }) => {
  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
      <input placeholder="Search..." style={{ padding: '6px 8px', flex: 1 }} />
      <button onClick={onRefresh}>Refresh</button>
    </div>
  )
}

export default GridToolbar
