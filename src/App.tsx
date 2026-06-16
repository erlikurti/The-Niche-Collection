import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

import NicheBoutiqueHotel from "./pages/NicheBoutiqueHotel";
import Reserve from "./pages/Reserve";
import RoomDetail from "./pages/RoomDetail";
import UniqueTraditionalHouse from "./pages/UniqueTraditionalHouse";
import VillaNicheByBratheim from "./pages/VillaNicheByBratheim";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />

      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Index />} />

          <Route
            path="/niche-boutique-hotel"
            element={<NicheBoutiqueHotel />}
          />

          <Route
            path="/unique-traditional-house"
            element={<UniqueTraditionalHouse />}
          />

          <Route
            path="/villa-niche"
            element={<VillaNicheByBratheim />}
          />

          <Route path="/reserve" element={<Reserve />} />

          <Route path="/:propertyId/rooms/:roomSlug" element={<RoomDetail />} />

          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
