import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";
import Index from "./pages/Index.tsx";

const ApieMusPage = lazy(() => import("./pages/ApieMusPage.tsx"));
const GamybinesPatalposPage = lazy(() => import("./pages/GamybinesPatalposPage.tsx"));
const ApgyvendinimasPage = lazy(() => import("./pages/ApgyvendinimasPage.tsx"));
const NaujienosPage = lazy(() => import("./pages/NaujienosPage.tsx"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage.tsx"));
const KontaktaiPage = lazy(() => import("./pages/KontaktaiPage.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

const queryClient = new QueryClient();

const Loading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/apie-mus" element={<ApieMusPage />} />
            <Route path="/gamybiniu-patalpu-nuoma" element={<GamybinesPatalposPage />} />
            <Route path="/patalpu-nuoma-darbuotojams" element={<ApgyvendinimasPage />} />
            <Route path="/naujienos" element={<NaujienosPage />} />
            <Route path="/naujienos/:slug" element={<BlogPostPage />} />
            <Route path="/kontaktai" element={<KontaktaiPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
