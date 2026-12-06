import { RouterProvider } from "react-router";
import { Toaster } from "react-hot-toast";

import { ThemeProvider } from "@/features/theme-switch";

import { router } from "./router/router";

function App() {
  return (
    <ThemeProvider>
      <Toaster position="top-right" />

      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
