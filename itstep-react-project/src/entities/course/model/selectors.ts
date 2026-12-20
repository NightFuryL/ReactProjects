import { createSelector } from "@reduxjs/toolkit";

export const selectCoursesState = (state: RootState) => state.courses;

export const selectFilteredCourses = createSelector(
  [
    (state: RootState) => state.courses.items,
    (state: RootState) => state.courses.searchQuery,
  ],
  (items, searchQuery) => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (!normalizedQuery) return items;

    return items.filter((course) =>
      course.title.toLowerCase().includes(normalizedQuery),
    );
  },
);
