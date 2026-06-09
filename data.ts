import type { ExampleRecord } from './types';

// In-memory sample data so the preview renders without a backend. Replace with
// Supabase queries when you wire real persistence (scope by company_id, assume RLS).
export const exampleRecords: ExampleRecord[] = [
  { id: '1', name: 'Registro de ejemplo A', status: 'active', createdAt: '2026-01-05T10:00:00Z' },
  { id: '2', name: 'Registro de ejemplo B', status: 'pending', createdAt: '2026-01-08T09:30:00Z' },
  { id: '3', name: 'Registro de ejemplo C', status: 'archived', createdAt: '2025-12-20T14:15:00Z' },
];
