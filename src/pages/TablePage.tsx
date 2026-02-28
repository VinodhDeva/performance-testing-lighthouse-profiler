import { useState, useEffect, useMemo, useCallback } from 'react';
import { Table, ColumnDefinition, TableRow } from '../components/Table/Table';
import Form, { FormData } from '../components/Form/Form';
import { loadTableData, TableDataRecord } from '../data/dataLoader';
import './TablePage.css';

export default function TablePage() {
  const [data, setData] = useState<TableDataRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const tableData = await loadTableData();
        setData(tableData);
      } catch (err) {
        setError('Failed to load table data. Please try again later.');
        console.error('Error loading table data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Define column definitions for the table - memoized to prevent recreation on every render
  const columns: ColumnDefinition[] = useMemo(() => [
    {
      key: 'name',
      header: 'Name',
      accessor: (row: TableRow) => row.name,
    },
    {
      key: 'email',
      header: 'Email',
      accessor: (row: TableRow) => row.email,
    },
    {
      key: 'department',
      header: 'Department',
      accessor: (row: TableRow) => row.department,
    },
    {
      key: 'age',
      header: 'Age',
      accessor: (row: TableRow) => row.age,
    },
    {
      key: 'active',
      header: 'Status',
      accessor: (row: TableRow) => (row.active ? 'Active' : 'Inactive'),
    },
  ], []);

  // Handle form submission - memoized to prevent recreation on every render
  const handleFormSubmit = useCallback((formData: FormData) => {
    console.log('Form submitted:', formData);
    alert(`Form submitted successfully!\n\nText: ${formData.textInput}\nEmail: ${formData.emailInput}\nOption: ${formData.selectInput}\nAgreed: ${formData.checkboxInput}`);
  }, []);

  return (
    <main className="table-page">
      <section className="table-section">
        <h1>Data Table</h1>
        <p className="section-description">
          Browse employee data with interactive table display
        </p>

        {loading && (
          <div className="loading-state" role="status" aria-live="polite">
            <p>Loading data...</p>
          </div>
        )}

        {error && (
          <div className="error-state" role="alert">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="table-container">
            <Table
              data={data}
              columns={columns}
              emptyMessage="No employee data available"
              ariaLabel="Employee data table"
            />
          </div>
        )}
      </section>

      <section className="form-section" id="form">
        <h2>User Input Form</h2>
        <p className="section-description">
          Submit your information using the form below
        </p>
        <div className="form-container">
          <Form onSubmit={handleFormSubmit} />
        </div>
      </section>
    </main>
  );
}
