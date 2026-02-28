/**
 * Data loader module for loading and managing table data
 */

export interface TableDataRecord {
  id: number;
  name: string;
  email: string;
  age: number;
  active: boolean;
  department: string;
  joinDate: string;
  salary: number;
  performance: number;
  location: string;
}

/**
 * Loads table data from the static JSON file using dynamic import
 * @returns Promise resolving to array of table data records, or empty array on error
 */
export async function loadTableData(): Promise<TableDataRecord[]> {
  try {
    // Use dynamic import for code splitting
    const data = await import('./tableData.json');
    return data.default as TableDataRecord[];
  } catch (error) {
    console.error('Failed to load table data:', error);
    // Return empty array as fallback on error
    return [];
  }
}
