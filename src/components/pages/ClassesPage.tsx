import { classes } from '../../data/classes';
import { DataTable } from '../shared/DataTable';
import type { ClassRoom } from '../../types';

const COLS = [
  { header: 'Class',        render: (c: ClassRoom) => <strong>{c.name}</strong> },
  { header: 'Strength',     render: (c: ClassRoom) => String(c.strength) },
  { header: 'Class Teacher', render: (c: ClassRoom) => c.teacher },
  { header: 'Room No.',     render: (c: ClassRoom) => c.room },
];

export function ClassesPage() {
  return (
    <div className="p-7 overflow-y-auto flex-1 animate-fadeIn">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-heading mb-2.5">Classes</h1>
        <p className="text-text-dim text-sm">Class information and strength</p>
      </div>
      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <DataTable columns={COLS} rows={classes} rowKey={c => c.name} />
      </div>
    </div>
  );
}
