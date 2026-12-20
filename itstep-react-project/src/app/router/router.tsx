import { lazy } from "react";
import { createBrowserRouter } from "react-router";

import { HomePage } from "@/pages/home";
import { LoginPage } from "@/pages/login";
import { CoursesSearchPage } from "@/pages/courses-search";

import { MainLayout } from "../layouts/MainLayout";

import { ProtectedRoute } from "./ProtectedRoute";
import { PublicRoute } from "./PublicRoute";

const DashboardPage = lazy(() =>
  import("@/pages/dashboard").then((m) => ({ default: m.DashboardPage })),
);
const EditProfilePage = lazy(() =>
  import("@/pages/edit-profile").then((m) => ({ default: m.EditProfilePage })),
);
const AssignmentsPage = lazy(() =>
  import("@/pages/assignments").then((m) => ({ default: m.AssignmentsPage })),
);
const SchedulePage = lazy(() =>
  import("@/pages/schedule").then((m) => ({ default: m.SchedulePage })),
);
const CourseDetailsPage = lazy(() =>
  import("@/pages/course-details").then((m) => ({
    default: m.CourseDetailsPage,
  })),
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "/dashboard",
            element: <DashboardPage />,
          },
          {
            path: "/profile",
            element: <EditProfilePage />,
          },
          {
            path: "/profile/edit",
            element: <EditProfilePage />,
          },
          {
            path: "/assignments",
            element: <AssignmentsPage />,
          },
          {
            path: "/tasks",
            element: <AssignmentsPage />,
          },
          {
            path: "/schedule",
            element: <SchedulePage />,
          },
        ],
      },
      {
        element: <PublicRoute />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: "/login",
            element: <LoginPage />,
          },
        ],
      },
      {
        path: "/search",
        element: <CoursesSearchPage />,
      },
      {
        path: "/courses/:id",
        element: <CourseDetailsPage />,
      },
    ],
  },
]);
