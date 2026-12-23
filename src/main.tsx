import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import CounterContextProvider from "./context/CounterContext";
import AuthContextProvider from "./context/AuthContext.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import axios from "axios";

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem(`userToken`)) {
      localStorage.removeItem(`userToken`)
      localStorage.removeItem(`userData`)
      window.location.href = `/`
    }
    return Promise.reject(error)
  },
)

const queryClient = new QueryClient()
createRoot(document.getElementById("root")!).render(
  <AuthContextProvider>
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <CounterContextProvider>
        <App />
      </CounterContextProvider>
    </QueryClientProvider>
  </AuthContextProvider>,
);