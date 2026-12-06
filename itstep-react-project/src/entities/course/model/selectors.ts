export const selectCoursesState = (state: RootState) => state.courses;

export const selectFilteredCourses = (state: RootState) => {
  const { items, searchQuery } = state.courses;
  const normalizedQuery = searchQuery.trim().toLowerCase();

  if (!normalizedQuery) return items;

  return items.filter((course) =>
    course.title.toLowerCase().includes(normalizedQuery),
  );
};
