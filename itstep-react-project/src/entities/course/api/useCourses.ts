import { useQuery } from "@tanstack/react-query";
import api from "@/shared/api/client";
import type { Course } from "../model/types";

const fetchAllCourses = async (): Promise<Course[]> => {
  const response = await api.get<Course[]>("/api/courses/catalog");
  return response.data;
};

export function useCourses() {
  return useQuery({
    queryKey: ["courses"],
    queryFn: fetchAllCourses,
    staleTime: 5 * 60 * 1000,
  });
}
