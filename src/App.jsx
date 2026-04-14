import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import { ThemeProvider } from "./components/ThemeProvider";
import { ViewProvider } from "./components/ViewProvider";
import { AuthProvider } from "./components/AuthProvider";
import { TaskProvider } from "./components/TaskProvider";

import Index from "./pages/Index";
// import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <ViewProvider>
        <AuthProvider>
          <TaskProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <Routes>
                  <Route path="/" element={<Index />} />
                  {/* <Route path="*" element={<NotFound />} /> */}
                </Routes>
              </BrowserRouter>
            </TooltipProvider>
          </TaskProvider>
        </AuthProvider>
      </ViewProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
