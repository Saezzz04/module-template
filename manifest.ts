import { Boxes } from 'lucide-react';

// ModuleManifest shape (subset). When you port this module into the GestionPro
// monorepo (apps/web/modules/<id>), import the full type:
//   import type { ModuleManifest } from '@shared/module-system';
// sidebar.icon is the lucide COMPONENT (e.g. Boxes), never a string.
export const manifest = {
  id: 'custom-module',
  name: 'Custom Module',
  description: 'A GestionPro module built with Build',
  version: '0.0.1',
  // PascalCase permission key — maps to tenants.modules in the host app.
  moduleName: 'CustomModule',
  sidebar: {
    icon: Boxes,
    label: 'Custom Module',
    group: 'tools',
  },
  routes: { basePath: '/custom-module' },
  dbSchema: 'custom_module',
} as const;
