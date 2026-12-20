import {
  type ChangeEvent,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useSearchParams } from "react-router";
import type { Course } from "@/entities/course";

export function useCourseSearch(courses: Course[]) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") || "";
  const [inputValue, setInputValue] = useState(urlQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchParams(
        (prev) => {
          const trimmed = inputValue.trim();
          if (trimmed) {
            prev.set("q", trimmed);
          } else {
            prev.delete("q");
          }
          return prev;
        },
        { replace: true },
      );
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue, setSearchParams]);

  const filteredCourses = useMemo(() => {
    const normalizedQuery = urlQuery.toLowerCase();
    if (!normalizedQuery) return courses;

    return courses.filter((course) =>
      course.title.toLowerCase().includes(normalizedQuery),
    );
  }, [courses, urlQuery]);

  const handleInputChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  }, []);

  return {
    inputValue,
    urlQuery,
    filteredCourses,
    handleInputChange,
  };
}
