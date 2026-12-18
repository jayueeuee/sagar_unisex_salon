import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  const handleSelectServiceFromMenu = (bookingValue: string) => {
    setSelectedService(bookingValue);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#131313] text-[#E5E2E1]">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectServiceFromMenu} />
        <GallerySection />
        <WhyChooseUsSection />
        <ReviewsSection />
        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions selectedService={selectedService} />
    </div>
  );
}
