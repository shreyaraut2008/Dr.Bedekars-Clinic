import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppointmentModal from './components/AppointmentModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultLocation, setDefaultLocation] = useState('');

  const handleBookClick = (locationName = '') => {
    setDefaultLocation(locationName);
    setModalOpen(true);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#F7F5EE] text-[#1A211D]">
        <Navbar onBookClick={handleBookClick} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onBookClick={handleBookClick} />} />
            <Route path="/about" element={<AboutPage onBookClick={handleBookClick} />} />
            <Route path="/contact" element={<ContactPage onBookClick={handleBookClick} />} />
          </Routes>
        </main>
        <Footer />
        <AppointmentModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          defaultLocation={defaultLocation}
        />
      </div>
    </BrowserRouter>
  );
}
