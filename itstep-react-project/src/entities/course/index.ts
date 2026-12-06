export { CourseCard } from "./ui/CourseCard";
export { CourseProgressWrapper } from "./ui/CourseProgressWrapper";
export { ModulesLeft } from "./ui/ModulesLeft";
export {
  default as coursesReducer,
  fetchCoursesThunk,
  selectCourse,
  setSearchQuery,
} from "./model/coursesSlice";
export type { CourseDetails, Module } from "./model/types";
