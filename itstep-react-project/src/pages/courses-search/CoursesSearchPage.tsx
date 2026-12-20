import { List } from "react-window";
import { CourseRow, useCourses } from "@/entities/course";
import { CourseSearchInput, useCourseSearch } from "@/features/course-search";

const ROW_HEIGHT = 92;
const LIST_HEIGHT = 540;

export function CoursesSearchPage() {
  const { data: courses = [], isLoading, isError } = useCourses();
  const { inputValue, urlQuery, filteredCourses, handleInputChange } =
    useCourseSearch(courses);

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold text-blue-950 mb-6">Пошук курсів</h1>

      <CourseSearchInput
        value={inputValue}
        onChange={handleInputChange}
        isLoading={isLoading}
      />

      {isError && (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg border border-red-200">
          Сталася помилка під час завантаження курсів. Спробуйте пізніше.
        </div>
      )}

      {!isLoading && !isError && courses.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Список курсів порожній
        </div>
      )}

      {!isLoading &&
        !isError &&
        courses.length > 0 &&
        filteredCourses.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            За запитом{" "}
            <span className="font-semibold text-gray-800">«{urlQuery}»</span>{" "}
            нічого не знайдено
          </div>
        )}

      {filteredCourses.length > 0 && (
        <div>
          <p className="text-sm text-gray-500 mb-3">
            Показано {filteredCourses.length} з {courses.length} курсів
          </p>

          <List
            rowComponent={CourseRow}
            rowCount={filteredCourses.length}
            rowHeight={ROW_HEIGHT}
            rowProps={{ courses: filteredCourses }}
            overscanCount={5}
            style={{ height: LIST_HEIGHT }}
          />
        </div>
      )}
    </div>
  );
}
