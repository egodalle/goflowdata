import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DataPulseAuthProvider } from "@/contexts/DataPulseAuthContext";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import TechStack from "./pages/TechStack";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import About from "./pages/About";
import Contact from "./pages/Contact";
import DataPulse from "./pages/DataPulse";
import DataPulseDemo from "./pages/DataPulseDemo";
import DataPulseContact from "./pages/DataPulseContact";
import DataPulseLogin from "./pages/DataPulseLogin";
import DataPulseOnboarding from "./pages/DataPulseOnboarding";
import DataPulseDashboard from "./pages/DataPulseDashboard";
import HealthCheck from "./pages/HealthCheck";
import Pricing from "./pages/Pricing";
import { Privacy, Terms } from "./pages/Legal";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <DataPulseAuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/tech-stack" element={<TechStack />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/health-check" element={<HealthCheck />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/datapulse" element={<DataPulse />} />
            <Route path="/datapulse/demo" element={<DataPulseDemo />} />
            <Route path="/datapulse/contact" element={<DataPulseContact />} />
            <Route path="/datapulse/login" element={<DataPulseLogin />} />
            <Route path="/datapulse/onboarding" element={<DataPulseOnboarding />} />
            <Route path="/datapulse/dashboard" element={<DataPulseDashboard />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </DataPulseAuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
