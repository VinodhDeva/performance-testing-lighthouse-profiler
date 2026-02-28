/**
 * Validation utilities for data validation with type guards
 */

import { TableDataRecord } from '../data/dataLoader';

export interface ValidationResult<T> {
  valid: boolean;
  data?: T;
  error?: string;
}

/**
 * Validates email format using regex
 * @param email - Email string to validate
 * @returns true if email format is valid
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates ISO 8601 date string format
 * @param dateString - Date string to validate
 * @returns true if date format is valid
 */
function isValidISODate(dateString: string): boolean {
  const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!isoDateRegex.test(dateString)) {
    return false;
  }
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}

/**
 * Type guard to check if a value is a TableDataRecord
 * @param record - Value to check
 * @returns true if record matches TableDataRecord interface
 */
function isTableDataRecord(record: unknown): record is TableDataRecord {
  if (typeof record !== 'object' || record === null) {
    return false;
  }

  const r = record as Record<string, unknown>;

  // Check for required fields and correct types
  if (typeof r.id !== 'number' || r.id <= 0) {
    return false;
  }

  if (typeof r.name !== 'string' || r.name.trim() === '') {
    return false;
  }

  if (typeof r.email !== 'string' || !isValidEmail(r.email)) {
    return false;
  }

  if (typeof r.age !== 'number' || !Number.isInteger(r.age) || r.age < 18 || r.age > 100) {
    return false;
  }

  if (typeof r.active !== 'boolean') {
    return false;
  }

  if (typeof r.department !== 'string' || r.department.trim() === '') {
    return false;
  }

  if (typeof r.joinDate !== 'string' || !isValidISODate(r.joinDate)) {
    return false;
  }

  if (typeof r.salary !== 'number' || r.salary <= 0) {
    return false;
  }

  if (typeof r.performance !== 'number' || r.performance < 0 || r.performance > 100) {
    return false;
  }

  if (typeof r.location !== 'string' || r.location.trim() === '') {
    return false;
  }

  return true;
}

/**
 * Validates table data array with type guards
 * @param data - Data to validate
 * @returns Validation result with typed data or error message
 */
export function validateTableData(data: unknown): ValidationResult<TableDataRecord[]> {
  // Check if data is an array
  if (!Array.isArray(data)) {
    return {
      valid: false,
      error: 'Data must be an array',
    };
  }

  // Check if array is empty
  if (data.length === 0) {
    return {
      valid: false,
      error: 'Data array cannot be empty',
    };
  }

  // Validate each record
  for (let i = 0; i < data.length; i++) {
    if (!isTableDataRecord(data[i])) {
      return {
        valid: false,
        error: `Invalid record at index ${i}: does not match required schema`,
      };
    }
  }

  // Check for unique IDs
  const ids = new Set<number>();
  for (const record of data as TableDataRecord[]) {
    if (ids.has(record.id)) {
      return {
        valid: false,
        error: `Duplicate ID found: ${record.id}`,
      };
    }
    ids.add(record.id);
  }

  return {
    valid: true,
    data: data as TableDataRecord[],
  };
}
