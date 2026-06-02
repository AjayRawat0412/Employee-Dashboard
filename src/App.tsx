import { useState, useCallback } from "react";
import { Users, ChevronLeft, ChevronRight } from "lucide-react";

import { SearchBar } from "./components/SearchBar";
import { FilterBar } from "./components/FilterBar";
import { DataTable } from "./components/DataTable";
import { columns } from "./components/columns";

import { useUsers, useDepartments, useTitles } from "./hooks/useUsers";

export default function App() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [title, setTitle] = useState("all");
  const [page, setPage] = useState(1);
     
  const pageSize = 30;


  

  const { data: result, isLoading: usersLoading } = useUsers({
    search: search || undefined,
    department: department !== "all" ? department : undefined,
    title: title !== "all" ? title : undefined,
    page,
    pageSize,
  });

  const { data: departments = [] } = useDepartments();
  const { data: titles = [] } = useTitles();

  const users = result?.data || [];
  const totalPages = result?.totalPages || 0;
  const totalUsers = result?.total || 0;

  const handleClearFilters = useCallback(() => {
    setSearch("");
    setDepartment("all");
    setTitle("all");
    setPage(1);
  }, []);

  const hasActiveFilters =
    search || department !== "all" || title !== "all";

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white">
                Employee Directory
              </h1>
              <p className="text-sm text-slate-400">
                Search and manage employees
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Search Employees
              </h2>
              <p className="text-sm text-slate-400">
                {users.length} employees found
              </p>
            </div>

            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="px-4 py-2 text-sm bg-slate-800 text-white rounded-lg"
              >
                Clear Filters
              </button>
            )}
          </div>

          <SearchBar value={search} onChange={setSearch} />
        </div>

        {/* Filters */}
        <FilterBar
          departments={departments}
          titles={titles}
          selectedDepartment={department}
          selectedTitle={title}
          onDepartmentChange={setDepartment}
          onTitleChange={setTitle}
          isLoading={usersLoading}
        />

        {/* Table */}
        <div className="mt-6">
          <DataTable
            columns={columns}
            data={users}
            isLoading={usersLoading}
          />
        </div>

        {/* Pagination */}
        {totalUsers > 0 && (
          <div className="flex items-center justify-between mt-6 p-4 bg-slate-800 rounded-lg">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="flex items-center gap-2 px-3 py-2 bg-slate-700 rounded disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>

            <p className="text-slate-300">
              Page {page} of {totalPages}
            </p>

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="flex items-center gap-2 px-3 py-2 bg-slate-700 rounded disabled:opacity-50"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}