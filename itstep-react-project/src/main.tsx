import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";

import "./app/index.css";
import "./app/App.css";
import App from "./app/App.tsx";
import { store } from "./app/store/store.ts";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

async function enableMocking() {
  if (import.meta.env.DEV) {
    try {
      const { worker } = await import("@/shared/api/mocks/browser.ts");
      await worker.start({ onUnhandledFrame: "bypass" });
    } catch (error) {
      console.error("MSW failed to start: ", error);
    }
  }
}

enableMocking().finally(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </Provider>
    </StrictMode>,
  );
});
