import { type ReactNode } from 'react';

interface Column<T> {
  header: string;
  render: (row: T) => ReactNode;
  width?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  rowClass?: (row: T) => string;
}

export function DataTable<T>({ columns, rows, rowKey, rowClass }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr>
            {columns.map(col => (
              <th
                key={col.header}
                style={col.width ? { width: col.width } : undefined}
                className="bg-surface-deep text-text-dim px-3 py-3 text-left font-semibold border-b border-border-subtle"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr
              key={rowKey(row)}
              className={rowClass?.(row) ?? 'hover:bg-surface transition-colors'}
            >
              {columns.map(col => (
                <td key={col.header} className="px-3 py-3 border-b border-border-subtle text-text-body">
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
