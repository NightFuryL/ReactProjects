import { Suspense, useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";

import { assignmentsData } from "@/shared/api/mocks/assignments";
import { initialHomeworkList } from "@/shared/api/mocks/homework";
import { lessonsData } from "@/shared/api/mocks/lessons";
import { useAppDispatch, useAppSelector } from "@/shared/model/redux";
import { Section } from "@/shared/ui";

import {
  CourseCard,
  CourseProgressWrapper,
  fetchCoursesThunk,
  selectCourse,
  selectCoursesState,
  selectFilteredCourses,
  setSearchQuery,
} from "@/entities/course";
import {
  selectUserProfile,
  updateProfile,
  UserProfile,
} from "@/entities/user";
import {
  AssignmentCard,
  AssignmentDetails,
  AssignmentDetailsSkeleton,
  assignmentsApi,
  type Assignment,
} from "@/entities/assignment";
import {
  HomeworkCard,
  markHomeworkCompleted,
  type HomeworkItem,
} from "@/entities/homework";
import { LessonCard } from "@/entities/lesson";

import { FocusTimer } from "@/features/focus-timer";
import { StudyReminder } from "@/features/study-reminder";

const PREVIEW_LESSONS = lessonsData.slice(0, 4);

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const { selectedCourseId, searchQuery, status, error } =
    useAppSelector(selectCoursesState);
  const filteredCourses = useAppSelector(selectFilteredCourses);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchCoursesThunk());
    }
  }, [status, dispatch]);

  const userProfile = useAppSelector(selectUserProfile);

  const handleTransfer = () => {
    dispatch(updateProfile({ isOnline: !userProfile.isOnline }));
  };

  const [homeworkList, setHomeworkList] = useState<HomeworkItem[]>(() =>
    initialHomeworkList.slice(0, 3),
  );
  const [selectedAssignmentId, setSelectedAssignmentId] = useState<
    string | null
  >(null);

  const handleSelectCourse = useCallback(
    (courseId: string) => {
      dispatch(selectCourse(courseId));
    },
    [dispatch],
  );

  const handleTurnInHomework = useCallback((hwId: number) => {
    setHomeworkList((prev) => markHomeworkCompleted(prev, hwId));
  }, []);

  const handleSelectAssignment = useCallback((assignmentId: string) => {
    setSelectedAssignmentId(assignmentId);
  }, []);

  const { data: assignments = assignmentsData } = useQuery<Assignment[]>({
    queryKey: ["assignments"],
    queryFn: assignmentsApi.getAll,
  });

  const coursesContent =
    status === "loading" ? (
      <div className="text-gray-500">Завантажуємо курси...</div>
    ) : status === "failed" ? (
      <div className="text-rose-400">Помилка завантаження курсів: {error}</div>
    ) : filteredCourses.length > 0 ? (
      filteredCourses.map((course) => (
        <CourseCard
          key={course.id}
          id={course.id}
          title={course.title}
          completedModules={course.completedModules}
          modules={course.modules}
          onSelect={handleSelectCourse}
        />
      ))
    ) : (
      <p className="text-gray-500">Курсів не знайдено.</p>
    );

  return (
    <div className="App p-4 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <aside className="w-full lg:w-80 flex flex-col gap-4 shrink-0">
          <UserProfile />

          <Link
            to="/profile"
            className="text-center text-xs font-semibold py-2 px-3 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors"
          >
            ✏️ Редагувати профіль
          </Link>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 uppercase font-semibold block">
                Група
              </span>
              <span className="text-sm font-bold text-gray-800">
                {userProfile.group}
              </span>
            </div>
            <div className="text-right">
              <button
                onClick={handleTransfer}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  userProfile.isOnline
                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                    : "bg-red-100 text-red-700 hover:bg-red-200"
                }`}
              >
                ● {userProfile.isOnline ? "Онлайн" : "Офлайн"} (змінити)
              </button>
            </div>
          </div>

          <CourseProgressWrapper id={selectedCourseId} />

          <FocusTimer />
        </aside>

        <main className="flex-1 flex flex-col gap-6 w-full min-w-0">
          <Section title="Мої курси">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <input
                type="text"
                placeholder="Пошук курсів або викладача..."
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                className="w-full max-w-sm px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white transition-all"
              />
              {searchQuery && (
                <span className="text-xs text-gray-500">
                  Знайдено курсів: <strong>{filteredCourses.length}</strong>
                </span>
              )}
            </div>
            <div className="flex flex-wrap">{coursesContent}</div>
          </Section>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
            <Section title="Мої домашні завдання">
              <div className="flex justify-end mb-2">
                <Link
                  to="/assignments"
                  className="text-xs text-blue-600 hover:underline font-medium"
                >
                  Всі завдання →
                </Link>
              </div>
              <div className="cards-list">
                {homeworkList.map((hw) => (
                  <HomeworkCard
                    key={hw.id}
                    id={hw.id}
                    title={hw.title}
                    course={hw.course}
                    isCompleted={hw.isCompleted}
                    score={hw.score}
                    onToggleComplete={handleTurnInHomework}
                  />
                ))}
              </div>
            </Section>

            <Section title="Мої заняття (Розклад)">
              <div className="flex justify-end mb-2">
                <Link
                  to="/schedule"
                  className="text-xs text-blue-600 hover:underline font-medium"
                >
                  Повний розклад →
                </Link>
              </div>
              <div className="lessons-list">
                {PREVIEW_LESSONS.map((lesson) => (
                  <LessonCard
                    key={lesson.id}
                    topic={lesson.topic}
                    date={lesson.date}
                    isOnline={lesson.isOnline}
                    zoomLink={lesson.zoomLink}
                  />
                ))}
              </div>
            </Section>
          </div>

          <Section title="Секція завдань">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="flex flex-col gap-3">
                {assignments.map((assignment) => (
                  <AssignmentCard
                    key={assignment.id}
                    id={assignment.id}
                    courseTitle={assignment.courseTitle}
                    issueDate={assignment.issueDate}
                    status={assignment.status}
                    isSelected={selectedAssignmentId === assignment.id}
                    onSelect={handleSelectAssignment}
                  />
                ))}
              </div>
              <Suspense
                key={selectedAssignmentId}
                fallback={<AssignmentDetailsSkeleton />}
              >
                <AssignmentDetails id={selectedAssignmentId} />
              </Suspense>
            </div>
          </Section>

          <Section title="Нагадування про навчання">
            <StudyReminder />
          </Section>
        </main>
      </div>
    </div>
  );
}
