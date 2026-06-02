import type { ColumnDef } from '@tanstack/react-table';
import type { User } from '../types/user';

export const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => {
      const image = row.original.image;
      return (
        <div className="flex items-center gap-2">
          <img
            src={image}
            alt={row.getValue<string>('name')}
            className="w-8 h-8 rounded-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Crect fill='%2360a5fa' width='32' height='32'/%3E%3C/svg%3E`;
            }}
          />
          <span className="font-medium text-slate-100">{row.getValue<string>('name')}</span>
        </div>
      );
    },
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({ row }) => (
      <span className="text-sm text-slate-400">{row.getValue<string>('email')}</span>
    ),
  },
  {
    accessorKey: 'age',
    header: 'Age',
    cell: ({ row }) => (
      <span className="text-sm text-slate-100">{row.getValue<number>('age')}</span>
    ),
  },
  {
    accessorKey: 'gender',
    header: 'Gender',
    cell: ({ row }) => {
      const gender = row.getValue<string>('gender');
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-700 text-slate-300 capitalize">
          {gender}
        </span>
      );
    },
  },
  {
    accessorKey: 'department',
    header: 'Department',
    cell: ({ row }) => (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-700 text-slate-300">
        {row.getValue<string>('department')}
      </span>
    ),
  },
  {
    accessorKey: 'title',
    header: 'Ttile',
    cell: ({ row }) => <span className="text-sm text-slate-100">{row.getValue<string>('title')}</span>,
  },
];
