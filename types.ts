export type RecordStatus = 'active' | 'pending' | 'archived';

export interface ExampleRecord {
  id: string;
  name: string;
  status: RecordStatus;
  createdAt: string; // ISO date
}
