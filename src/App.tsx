import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import Index from "./pages/Index";
import Library from "./pages/Library";
import Templates from "./pages/Templates";
import Knowledge from "./pages/Knowledge";
import Workflows from "./pages/Workflows";
import Sandbox from "./pages/Sandbox";
import Analytics from "./pages/Analytics";
import Auth from "./pages/Auth";
import History from "./pages/History";
import MasterPrompts from "./pages/MasterPrompts";
import ContextEngineer from "./pages/ContextEngineer";
import NotFound from "./pages/NotFound";
import { PremiumGate } from "@/components/PremiumGate";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/library" element={<Library />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/knowledge" element={<Knowledge />} />
            <Route path="/workflows" element={<PremiumGate feature="Workflows"><Workflows /></PremiumGate>} />
            <Route path="/sandbox" element={<PremiumGate feature="Testing Sandbox"><Sandbox /></PremiumGate>} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/history" element={<History />} />
            <Route path="/master-prompts" element={<PremiumGate feature="Master Prompts"><MasterPrompts /></PremiumGate>} />
            <Route path="/context-engineer" element={<PremiumGate feature="Context Engineer"><ContextEngineer /></PremiumGate>} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
