import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import CurrentProjectsPage from "./pages/CurrentProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import PreviousProjectsPage from "./pages/PreviousProjectsPage";
import AchievementsPage from "./pages/AchievementsPage";
import EventsPage from "./pages/EventsPage";
import TeamPage from "./pages/TeamPage";
import FacultyPage from "./pages/FacultyPage";
import ProductsPage from "./pages/ProductsPage";
import AlumniPage from "./pages/AlumniPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/current-projects" element={<CurrentProjectsPage />} />
          <Route path="/current-projects/:projectId" element={<ProjectDetailPage />} />
          <Route path="/previous-projects" element={<PreviousProjectsPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/faculty" element={<FacultyPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/alumni" element={<AlumniPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
