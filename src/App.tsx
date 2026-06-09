import { useState } from 'react';
import { NavLink, useRoutes, Navigate } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { routes } from '../routes';

// Preview harness ONLY. In GestionPro the host renders the module's routes and
// supplies the surrounding chrome (sidebar, theme). Here we mount the routes
// standalone and add nav + a theme toggle so you can verify dark/light works.
export default function App() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  const element = useRoutes([
    ...routes,
    { path: '*', element: <Navigate to="/custom-module" replace /> },
  ]);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-1.5 text-sm transition-colors ${
      isActive ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground'
    }`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between border-b border-border px-6 py-3">
        <nav className="flex items-center gap-1">
          <NavLink to="/custom-module" end className={linkCls}>
            Panel
          </NavLink>
          <NavLink to="/custom-module/list" className={linkCls}>
            Registros
          </NavLink>
        </nav>
        <button
          onClick={toggleTheme}
          className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-sm text-foreground hover:bg-accent"
        >
          {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          {dark ? 'Claro' : 'Oscuro'}
        </button>
      </header>
      {element}
    </div>
  );
}
