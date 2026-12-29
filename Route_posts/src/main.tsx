import { StrictMode } from "react";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { Toaster } from "react-hot-toast";
import CounterContextProvider from "./Context/CounterContext";
import AuthContextProvider from "./Context/AuthContext";
import UserContextProvider from "./Context/UserContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <>
    <AuthContextProvider>
      <UserContextProvider>
        <CounterContextProvider>
          <QueryClientProvider client={queryClient}>
            <App />
            <ReactQueryDevtools  initialIsOpen={false} />
          </QueryClientProvider>
        </CounterContextProvider>
      </UserContextProvider>
    </AuthContextProvider>

    <Toaster />
  </>,
);
