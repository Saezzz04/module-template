import { List as ListIcon } from 'lucide-react';
import { DataTable } from '../components/DataTable';
import { exampleRecords } from '../data';

export default function ListPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex items-center gap-3">
        <ListIcon className="size-6 text-primary" />
        <h1 className="text-2xl font-bold text-foreground">Registros</h1>
      </div>
      <DataTable rows={exampleRecords} />
    </div>
  );
}
