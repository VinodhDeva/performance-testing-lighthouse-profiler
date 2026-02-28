import React, { Profiler } from 'react';
import './Table.css';
import { performanceMonitor } from '../../utils/performanceMonitor';

// TypeScript interfaces
export interface TableRow {
  id: string | number;
  [key: string]: any;
}

export interface ColumnDefinition {
  key: string;
  header: string;
  accessor: (row: TableRow) => React.ReactNode;
}

export interface TableProps {
  data: TableRow[];
  columns: ColumnDefinition[];
  emptyMessage?: string;
  ariaLabel?: string;
}

// Table component implementation
const TableComponent: React.FC<TableProps> = ({
  data,
  columns,
  emptyMessage = 'No data available',
  ariaLabel = 'Data table',
}) => {
  // Handle empty data state
  if (data.length === 0) {
    return (
      <div className="table-empty-state" role="status" aria-live="polite">
        {emptyMessage}
      </div>
    );
  }

  return (
    <Profiler id="Table" onRender={performanceMonitor.onRenderCallback}>
      <table className="data-table" aria-label={ariaLabel}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={`${row.id}-${column.key}`}>
                  {column.accessor(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Profiler>
  );
};

// Export memoized component to prevent unnecessary re-renders
export const Table = React.memo(TableComponent);
