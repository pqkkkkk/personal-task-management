import type { TaskStatus } from "../types/Task";

type FilterType = TaskStatus | 'All';

interface TaskFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  taskCounts: {
    All: number;
    InProgress: number;
    Completed: number;
  };
}

export default function TaskFilter({ currentFilter, onFilterChange, taskCounts }: TaskFilterProps) {
  const filters: { type: FilterType; label: string }[] = [
    { type: 'All', label: 'Tất cả' },
    { type: 'InProgress', label: 'Đang làm' },
    { type: 'Completed', label: 'Hoàn thành' },
  ];

  return (
    <div className="mb-6 bg-white p-4 rounded-xl shadow-lg border border-indigo-100">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.type}
            onClick={() => onFilterChange(filter.type)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              currentFilter === filter.type
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md transform scale-105'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:shadow-sm'
            }`}
          >
            {filter.label} ({taskCounts[filter.type]})
          </button>
        ))}
      </div>
    </div>
  );
}

export type { FilterType };
