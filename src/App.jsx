import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import BookingModal from './components/BookingModal';
import Home from './pages/Home';
import About from './pages/About';
import Specialties from './pages/Specialties';
import Facilities from './pages/Facilities';
import Doctors from './pages/Doctors';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    doctor: '',
    department: '',
  });

  const openBooking = (opts = {}) => {
    setBookingState({
      isOpen: true,
      doctor: opts.doctor || '',
      department: opts.department || '',
    });
  };

  const closeBooking = () => {
    setBookingState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <SplashScreen />
      <ScrollToTop />
      <Navbar onBookClick={openBooking} />

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home onBookClick={openBooking} />} />
            <Route path="/about" element={<About onBookClick={openBooking} />} />
            <Route path="/specialties" element={<Specialties onBookClick={openBooking} />} />
            <Route path="/facilities" element={<Facilities onBookClick={openBooking} />} />
            <Route path="/doctors" element={<Doctors onBookClick={openBooking} />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </div>

      <Footer onBookClick={openBooking} />
      <FloatingActions onBookClick={openBooking} />

      <BookingModal
        isOpen={bookingState.isOpen}
        onClose={closeBooking}
        preselectedDoctor={bookingState.doctor}
        preselectedDepartment={bookingState.department}
      />
    </div>
  );
}
