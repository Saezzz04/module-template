import type { ExampleRecord, RecordStatus } from '../types';

// The ONE place a color scale is allowed: the color ENCODES meaning (status).
// Every entry ships a dark: variant so it stays readable in dark mode. For all
// other chrome, use semantic tokens (see the table shell below).
const STATUS_BADGE: Record<RecordStatus, string> = {
  active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  pending: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
  archived: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

export function DataTable({ rows }: { rows: ExampleRecord[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead className="bg-muted/50 text-muted-foreground">
          <tr>
            <th className="px-4 py-2 text-left font-medium">Nombre</th>
            <th className="px-4 py-2 text-left font-medium">Estado</th>
            <th className="px-4 py-2 text-left font-medium">Creado</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-accent/50">
              <td className="px-4 py-2 text-foreground">{row.name}</td>
              <td className="px-4 py-2">
                <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_BADGE[row.status]}`}>
                  {row.status}
                </span>
              </td>
              <td className="px-4 py-2 text-muted-foreground">
                {new Date(row.createdAt).toLocaleDateString('es-ES')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
