import { LayoutDashboard, CheckCircle2, Clock, Archive } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { exampleRecords } from '../data';

export default function HomePage() {
  const total = exampleRecords.length;
  const active = exampleRecords.filter((r) => r.status === 'active').length;
  const pending = exampleRecords.filter((r) => r.status === 'pending').length;
  const archived = exampleRecords.filter((r) => r.status === 'archived').length;

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex items-center gap-3">
        <LayoutDashboard className="size-6 text-primary" />
        <h1 className="text-2xl font-bold text-foreground">Panel</h1>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total" value={total} icon={LayoutDashboard} />
        <StatCard label="Activos" value={active} icon={CheckCircle2} />
        <StatCard label="Pendientes" value={pending} icon={Clock} />
        <StatCard label="Archivados" value={archived} icon={Archive} />
      </div>

      <p className="text-muted-foreground">
        Edita <code className="rounded bg-muted px-1 py-0.5 text-foreground">pages/Home.tsx</code> para
        construir tu módulo. Usa solo tokens semánticos (bg-card, text-foreground, text-muted-foreground,
        bg-primary…) y el modo claro/oscuro funcionará solo.
      </p>
    </div>
  );
}
