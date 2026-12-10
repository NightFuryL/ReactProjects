import { http, HttpResponse } from "msw";
import { courseDetailsData } from "./courses";

export const handlers = [
  http.get("*/api/courses", () => {
    return HttpResponse.json(courseDetailsData);
  }),
  // Додаєте обробники решти запитів (практика/дз)
];