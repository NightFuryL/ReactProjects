export interface CourseDetails {
  id: string;
  title: string;
  description: string;
  teacher: string;
  modules: Module[];
  completedModules: number;
}

export interface Module {
  name: string;
  isCompleted: boolean;
}

export interface SearchCourseResult {
  id: string;
  title: string;
}
