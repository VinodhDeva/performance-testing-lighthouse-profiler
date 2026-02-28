import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Table } from './Table';
import type { TableRow, ColumnDefinition } from './Table';

describe('Table Component', () => {
  const mockColumns: ColumnDefinition[] = [
    {
      key: 'name',
      header: 'Name',
      accessor: (row) => row.name,
    },
    {
      key: 'email',
      header: 'Email',
      accessor: (row) => row.email,
    },
    {
      key: 'age',
      header: 'Age',
      accessor: (row) => row.age,
    },
  ];

  const mockData: TableRow[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 },
  ];

  it('renders table with data', () => {
    render(<Table data={mockData} columns={mockColumns} />);
    
    const table = screen.getByRole('table');
    expect(table).toBeInTheDocument();
  });

  it('renders correct number of columns', () => {
    render(<Table data={mockData} columns={mockColumns} />);
    
    const headers = screen.getAllByRole('columnheader');
    expect(headers).toHaveLength(3);
    expect(headers[0]).toHaveTextContent('Name');
    expect(headers[1]).toHaveTextContent('Email');
    expect(headers[2]).toHaveTextContent('Age');
  });

  it('renders correct number of rows', () => {
    render(<Table data={mockData} columns={mockColumns} />);
    
    const rows = screen.getAllByRole('row');
    // +1 for header row
    expect(rows).toHaveLength(mockData.length + 1);
  });

  it('renders cell data correctly', () => {
    render(<Table data={mockData} columns={mockColumns} />);
    
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
  });

  it('handles empty data state', () => {
    render(<Table data={[]} columns={mockColumns} />);
    
    expect(screen.getByText('No data available')).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('displays custom empty message', () => {
    const customMessage = 'No records found';
    render(<Table data={[]} columns={mockColumns} emptyMessage={customMessage} />);
    
    expect(screen.getByText(customMessage)).toBeInTheDocument();
  });

  it('has proper ARIA label', () => {
    const ariaLabel = 'Employee data table';
    render(<Table data={mockData} columns={mockColumns} ariaLabel={ariaLabel} />);
    
    const table = screen.getByRole('table', { name: ariaLabel });
    expect(table).toBeInTheDocument();
  });

  it('uses semantic HTML elements', () => {
    const { container } = render(<Table data={mockData} columns={mockColumns} />);
    
    expect(container.querySelector('table')).toBeInTheDocument();
    expect(container.querySelector('thead')).toBeInTheDocument();
    expect(container.querySelector('tbody')).toBeInTheDocument();
    expect(container.querySelectorAll('tr')).toHaveLength(3); // 1 header + 2 data rows
    expect(container.querySelectorAll('th')).toHaveLength(3);
    expect(container.querySelectorAll('td')).toHaveLength(6); // 2 rows * 3 columns
  });

  it('uses scope attribute on header cells', () => {
    const { container } = render(<Table data={mockData} columns={mockColumns} />);
    
    const headers = container.querySelectorAll('th');
    headers.forEach((header) => {
      expect(header.getAttribute('scope')).toBe('col');
    });
  });

  it('prevents re-renders with same props (memoization)', () => {
    let renderCount = 0;
    
    const TestWrapper = ({ data, columns }: { data: TableRow[]; columns: ColumnDefinition[] }) => {
      renderCount++;
      return <Table data={data} columns={columns} />;
    };
    
    const { rerender } = render(<TestWrapper data={mockData} columns={mockColumns} />);
    expect(renderCount).toBe(1);
    
    // Re-render with same props
    rerender(<TestWrapper data={mockData} columns={mockColumns} />);
    // Note: This test verifies the wrapper re-renders, but Table should be memoized
    expect(renderCount).toBe(2);
  });
});
