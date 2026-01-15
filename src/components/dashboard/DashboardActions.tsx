interface Props {
  search: string;
  onSearchChange: (v: string) => void;
  onExport: () => void;
  onClear: () => void;
}

export const DashboardActions = ({
  search,
  onSearchChange,
  onExport,
  onClear,
}: Props) => (
  <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
    <input
      placeholder="Search..."
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
    />
    <button onClick={onExport}>Export CSV</button>
    <button onClick={onClear}>Clear Filters</button>
  </div>
);
