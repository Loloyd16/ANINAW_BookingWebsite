import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { ServiceSelectionPage } from './pages/ServiceSelectionPage';
import { SelectTalentPage } from './pages/SelectTalentPage';
import { AddOnsPage } from './pages/AddOnsPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { BookingConfirmedPage } from './pages/BookingConfirmedPage';
import { CreatorOrdersPage } from './pages/CreatorOrdersPage';

export function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#0A0A0A] text-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/book/services" element={<ServiceSelectionPage />} />
            <Route path="/book/select-talent" element={<SelectTalentPage />} />
            <Route path="/book/addons" element={<AddOnsPage />} />
            <Route path="/book/checkout" element={<CheckoutPage />} />
            <Route
              path="/booking-confirmed"
              element={<BookingConfirmedPage />}
            />
            <Route path="/creator-orders" element={<CreatorOrdersPage />} />
            <Route path="/creator-inbox" element={<CreatorOrdersPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </BookingProvider>
  );
}

export default App;
