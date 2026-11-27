import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { BookingsProvider } from './lib/bookings';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Photographers } from './pages/Photographers';
import { Profile } from './pages/Profile';
import { Book } from './pages/Book';
import { Confirmation } from './pages/Confirmation';
import { MyBookings } from './pages/MyBookings';

/** Scroll to top on navigation, or to #hash targets. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <main key={location.pathname} className="min-h-[70vh] animate-fade-in">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/photographers" element={<Photographers />} />
        <Route path="/photographers/:id" element={<Profile />} />
        <Route path="/book/:id" element={<Book />} />
        <Route path="/bookings" element={<MyBookings />} />
        <Route path="/bookings/:ref" element={<Confirmation />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
}

export default function App() {
  return (
    <BookingsProvider>
      <BrowserRouter>
        <ScrollManager />
        <Navbar />
        <AnimatedRoutes />
        <Footer />
      </BrowserRouter>
    </BookingsProvider>
  );
}
