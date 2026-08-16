import React, { type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@lib/utils';

export interface Column<T> {
  key: string;
  header: string;
  align?: 'left' | 'right' | 'center';
  width?: string;
  render: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
}

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  onRowClick,
  empty,
}: {
  columns: Column<T>[];
  rows: T[];
  onRowClick?: (row: T) => void;
  empty?: ReactNode;
}) {
  if (rows.length === 0 && empty) {
    return <>{empty}</>;
  }

  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-ink-200">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  'py-2.5 px-3 text-xs font-semibold text-ink-500 uppercase tracking-wide whitespace-nowrap',
                  col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'
                )}
                style={{ width: col.width }}
              >
                {col.header}
              </th>
            ))}
            {onRowClick && <th className="w-8" />}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.id}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={cn(
                'border-b border-ink-100 transition-colors animate-rise-in',
                onRowClick && 'cursor-pointer hover:bg-ink-50'
              )}
              style={{ animationDelay: `${Math.min(i * 20, 200)}ms` }}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn(
                    'py-3 px-3 text-sm text-ink-700',
                    col.align === 'right' ? 'text-right tnum' : col.align === 'center' ? 'text-center' : 'text-left'
                  )}
                >
                  {col.render(row)}
                </td>
              ))}
              {onRowClick && (
                <td className="py-3 px-2 text-ink-300">
                  <ChevronRight className="w-4 h-4" />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
