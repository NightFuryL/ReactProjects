import { RouterProvider } from "react-router";
import { router } from "./router";
import ThemeProvider from "./context/ThemeContext";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <ThemeProvider>
      {/* Toasters ... */}
      <Toaster position="top-right" />

      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
