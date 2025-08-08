import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Horoscope from "./pages/Horoscope";
import Blogs from "./pages/Blogs";
import Celebrity from "./pages/Celebrity";
import AboutUs from "./pages/AboutUs";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        {/* Cosmic background */}
        <div className="absolute inset-0 bg-[url('/src/assets/cosmic-bg.jpg')] bg-cover bg-center opacity-30"></div>
        
       

        {/* Main content */}
        <div className="relative z-10">
         
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/horoscope" element={<Horoscope />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/celebrity" element={<Celebrity />} />
              <Route path="/about" element={<AboutUs />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </div>
      </div>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
