import { http, HttpResponse } from "msw";
import { assignmentsData, type Assignment } from "./assignments";
import { courseDetailsData } from "./courses";

const mockCourses = courseDetailsData.map((course) => ({
  ...course,
  modules: course.modules.map((module) => ({ ...module })),
}));

const mockAssignments: Assignment[] = assignmentsData.map((assignment) => ({
  ...assignment,
}));

let mockProfile = {
  fullName: "Лев",
  group: "P-410",
  specialty: "Fullstack Developer",
  phone: "+380 12 345 67 89",
  email: "lvumba@gmail.com",
  city: "Одеса, Україна",
  isOnline: true,
  phones: [{ number: "+380 12 345 67 89" }],
  languages: [
    { value: "uk", label: "Українська" },
    { value: "en", label: "Англійська" },
  ],
  socials: [{ name: "GitHub", url: "https://github.com" }],
};

// CORS-заголовки потрібні, бо axios відправляє запити з withCredentials: true
const getCorsHeaders = (request: Request) => {
  const origin = request.headers.get("origin");
  if (!origin) return undefined;

  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  };
};

export const handlers = [
  http.options("*/api/*", ({ request }) => {
    return new HttpResponse(null, {
      status: 204,
      headers: getCorsHeaders(request),
    });
  }),

  // Авторизація
  http.post("*/api/login", async ({ request }) => {
    const body = (await request.json()) as { email?: string };

    return HttpResponse.json(
      {
        accessToken: "mock-access-token",
        refreshToken: "mock-refresh-token",
        user: {
          name: mockProfile.fullName,
          email: body.email || mockProfile.email,
        },
      },
      { headers: getCorsHeaders(request) },
    );
  }),

  http.post("*/api/refresh", ({ request }) => {
    return HttpResponse.json(
      { message: "Access token refreshed" },
      { headers: getCorsHeaders(request) },
    );
  }),

  http.get("*/api/me", ({ request }) => {
    return HttpResponse.json(
      {
        role: "student",
        user: {
          name: mockProfile.fullName,
          email: mockProfile.email,
        },
      },
      { headers: getCorsHeaders(request) },
    );
  }),

  // Курси
  http.get("*/api/courses", ({ request }) => {
    return HttpResponse.json(mockCourses, {
      headers: getCorsHeaders(request),
    });
  }),

  http.get("*/api/courses/catalog", ({ request }) => {
    const catalog = mockCourses.map(({ id, title }) => ({ id, title }));
    return HttpResponse.json(catalog, { headers: getCorsHeaders(request) });
  }),

  http.get("*/api/courses/search", ({ request }) => {
    const url = new URL(request.url);
    const query = (url.searchParams.get("q") || "").trim().toLowerCase();

    if (!query) {
      return HttpResponse.json([], { headers: getCorsHeaders(request) });
    }

    const results = mockCourses
      .filter((course) => course.title.toLowerCase().includes(query))
      .map(({ id, title }) => ({ id, title }));

    return HttpResponse.json(results, { headers: getCorsHeaders(request) });
  }),

  http.get("*/api/courses/:id", ({ params, request }) => {
    const course = mockCourses.find((c) => c.id === params.id);

    if (!course) {
      return HttpResponse.json(
        { message: "Course not found" },
        { status: 404, headers: getCorsHeaders(request) },
      );
    }

    return HttpResponse.json(course, { headers: getCorsHeaders(request) });
  }),

  http.patch("*/api/courses/:id/toggle-module", async ({ params, request }) => {
    const { moduleName } = (await request.json()) as { moduleName: string };
    const course = mockCourses.find((c) => c.id === params.id);

    if (!course) {
      return HttpResponse.json(
        { message: "Курс не знайдено" },
        { status: 404, headers: getCorsHeaders(request) },
      );
    }

    const targetModule = course.modules.find((m) => m.name === moduleName);
    if (!targetModule) {
      return HttpResponse.json(
        { message: "Модуль не знайдено" },
        { status: 404, headers: getCorsHeaders(request) },
      );
    }

    targetModule.isCompleted = !targetModule.isCompleted;
    course.completedModules = course.modules.filter((m) => m.isCompleted).length;

    return HttpResponse.json(
      { message: "Статус збережено", course },
      { headers: getCorsHeaders(request) },
    );
  }),

  // Профіль
  http.get("*/api/update-profile", ({ request }) => {
    return HttpResponse.json(mockProfile, {
      headers: getCorsHeaders(request),
    });
  }),

  http.post("*/api/update-profile", async ({ request }) => {
    const body = (await request.json()) as Partial<typeof mockProfile>;

    if (!body.fullName?.trim() || !body.email?.trim()) {
      return HttpResponse.json(
        { message: "Заповніть обов'язкові поля" },
        { status: 400, headers: getCorsHeaders(request) },
      );
    }

    mockProfile = { ...mockProfile, ...body };
    return HttpResponse.json(
      { message: "Профіль успішно збережено", data: mockProfile },
      { headers: getCorsHeaders(request) },
    );
  }),

  // Завдання
  http.get("*/api/assignments", ({ request }) => {
    return HttpResponse.json(mockAssignments, {
      headers: getCorsHeaders(request),
    });
  }),

  http.patch("*/api/assignments/:id/toggle-status", ({ params, request }) => {
    const assignment = mockAssignments.find((a) => a.id === params.id);

    if (!assignment) {
      return HttpResponse.json(
        { message: "Завдання не знайдено" },
        { status: 404, headers: getCorsHeaders(request) },
      );
    }

    assignment.status = assignment.status === "Здано" ? "Не здано" : "Здано";

    return HttpResponse.json(
      { message: "Статус завдання змінено", assignment },
      { headers: getCorsHeaders(request) },
    );
  }),

  http.patch("*/api/assignments/:id", async ({ params, request }) => {
    const assignment = mockAssignments.find((a) => a.id === params.id);

    if (!assignment) {
      return HttpResponse.json(
        { message: "Завдання не знайдено" },
        { status: 404, headers: getCorsHeaders(request) },
      );
    }

    const body = (await request.json()) as { status?: Assignment["status"] };
    assignment.status =
      body.status || (assignment.status === "Здано" ? "Не здано" : "Здано");

    return HttpResponse.json(
      { message: "Статус завдання змінено", assignment },
      { headers: getCorsHeaders(request) },
    );
  }),
];
