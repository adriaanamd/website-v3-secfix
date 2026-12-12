import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Tutorial from "./pages/Tutorial";
import LoadingScreen from "@/components/LoadingScreen";

const queryClient = new QueryClient();

const RouteMetaManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname.startsWith("/tutorial")) {
      document.title = "Tutorial | War of Dots";
    } else if (pathname === "/") {
      document.title = "War of Dots | Military Grand-Strategy RTS";
    } else {
      document.title = "Page Not Found | War of Dots";
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
};

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {isLoading ? (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        ) : (
          <BrowserRouter>
            <RouteMetaManager />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/tutorial" element={<Tutorial />} />
              <Route path="/tutorial/" element={<Tutorial />} />
              <Route path="/how-to-play" element={<Navigate to="/tutorial" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
