import { type ChangeEvent, memo } from "react";
import { Loader2, Search } from "lucide-react";

interface CourseSearchInputProps {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  isLoading?: boolean;
}

export const CourseSearchInput = memo(function CourseSearchInput({
  value,
  onChange,
  isLoading = false,
}: CourseSearchInputProps) {
  return (
    <div className="relative mb-6">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Введіть назву технології або курсу (наприклад, React, Python, SQL)..."
        className="w-full pl-11 pr-10 py-3 bg-white border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
      />
      {isLoading && (
        <Loader2 className="absolute right-3.5 top-1/2 -translate-y-1/2 text-blue-600 w-5 h-5 animate-spin" />
      )}
    </div>
  );
});
