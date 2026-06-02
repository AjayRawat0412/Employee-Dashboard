import { Filter } from 'lucide-react';

interface FilterBarProps {
  departments: string[];
  titles: string[];
  selectedDepartment: string;
  selectedTitle: string;
  onDepartmentChange: (value: string) => void;
  onTitleChange: (value: string) => void;
  isLoading?: boolean;
}

export function FilterBar({
  departments,
  titles,
  selectedDepartment,
  selectedTitle,
  onDepartmentChange,
  onTitleChange,
  isLoading = false,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-slate-800 rounded-lg border border-slate-700">
      <Filter className="w-4 h-4 text-slate-400 shrink-0" />
      
      <select
        value={selectedDepartment}
        onChange={(e) => onDepartmentChange(e.target.value)}
        disabled={isLoading}
        className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50 cursor-pointer"
      >
        <option value="all">All Departments</option>
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

      <select
        value={selectedTitle}
        onChange={(e) => onTitleChange(e.target.value)}
        disabled={isLoading}
        className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50 cursor-pointer"
      >
        <option value="all">All Titles</option>
        {titles.map((title) => (
          <option key={title} value={title}>
            {title}
          </option>
        ))}
      </select>
    </div>
  );
}
