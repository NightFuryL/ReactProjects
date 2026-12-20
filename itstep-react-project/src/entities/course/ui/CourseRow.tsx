import { Link } from "react-router";
import type { RowComponentProps } from "react-window";
import { BookOpen } from "lucide-react";
import type { Course } from "../model/types";

export function CourseRow({
  index,
  style,
  ariaAttributes,
  courses,
}: RowComponentProps<{ courses: Course[] }>) {
  const course = courses[index];

  return (
    <div style={style} {...ariaAttributes} className="pb-3 pr-1">
      <Link
        to={`/courses/${course.id}`}
        className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-md transition-all group"
      >
        <div className="p-2 bg-blue-50 text-blue-700 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
          <BookOpen className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h2 className="font-semibold text-lg text-gray-900 group-hover:text-blue-700 truncate">
            {course.title}
          </h2>
          <span className="text-xs text-gray-400">ID: {course.id}</span>
        </div>
      </Link>
    </div>
  );
}
