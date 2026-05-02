import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Apply from "./pages/Apply";
import BookCounseling from "./pages/BookCounseling";
import Destination from "./pages/Destination";
import Destinations from "./pages/Destinations";
import DubaiUAE from "./pages/DubaiUAE";
import Mbbs from "./pages/Mbbs";
import MbbsRussia from "./pages/MbbsRussia";
import MbbsUzbekistan from "./pages/MbbsUzbekistan";
import MbbsKyrgyzstan from "./pages/MbbsKyrgyzstan";
import MbbsGeorgia from "./pages/MbbsGeorgia";
import MbbsKazakhstan from "./pages/MbbsKazakhstan";
import MbbsVietnam from "./pages/MbbsVietnam";
import MbbsNepal from "./pages/MbbsNepal";
import Universities from "./pages/Universities";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import FloatingContactButtons from "./components/common/FloatingContactButtons";
import ChatPopup from "./components/common/ChatPopup";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <ChatPopup />
        <FloatingContactButtons />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/mbbs" element={<Mbbs />} />
          <Route path="/mbbs/russia" element={<MbbsRussia />} />
          <Route path="/mbbs/uzbekistan" element={<MbbsUzbekistan />} />
          <Route path="/mbbs/kyrgyzstan" element={<MbbsKyrgyzstan />} />
          <Route path="/mbbs/georgia" element={<MbbsGeorgia />} />
          <Route path="/mbbs/kazakhstan" element={<MbbsKazakhstan />} />
          <Route path="/mbbs/vietnam" element={<MbbsVietnam />} />
          <Route path="/mbbs/nepal" element={<MbbsNepal />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/book-counseling" element={<BookCounseling />} />
          <Route path="/testimonials" element={<Index />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:country" element={<Destination />} />
          <Route path="/destinations/dubai-uae" element={<DubaiUAE />} />
          <Route path="/universities" element={<Universities />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
