import { lazy } from "react";
import { createBrowserRouter } from "react-router";

import { HomePage } from "@/pages/home";
import { LoginPage } from "@/pages/login";
// import { DashboardPage } from "@/pages/dashboard";
import { CoursesSearchPage } from "@/pages/courses-search";
import { EditProfilePage } from "@/pages/edit-profile";
import { AssignmentsPage } from "@/pages/assignments";
import { SchedulePage } from "@/pages/schedule";
import { CourseDetailsPage } from "@/pages/course-details";

import { MainLayout } from "../layouts/MainLayout";

import { ProtectedRoute } from "./ProtectedRoute";
import { PublicRoute } from "./PublicRoute";

const DashboardPage = lazy(() =>
  import("@/pages/dashboard").then((m) => ({ default: m.DashboardPage })),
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
