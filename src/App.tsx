import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { ContactEnquirySection } from './components/ContactEnquirySection';
import { DocumentsSection } from './components/DocumentsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationsSection } from './components/LocationsSection';
import { Navbar } from './components/Navbar';
import { RoomsPricingSection } from './components/RoomsPricingSection';
import {
  ROOM_PLANS,
  type FoodPreferenceOption,
  type LocationId,
  type RoomPlan,
  type RoomTypeOption,
} from './data/pgData';
import { buildDirectWhatsAppUrl } from './utils/whatsapp';

export function App() {
  const [selectedLocation, setSelectedLocation] = useState<LocationId>('Velachery');
  const [selectedRoomType, setSelectedRoomType] = useState<RoomTypeOption>(
    ROOM_PLANS[0].optionValue
  );
  const [selectedFoodPref, setSelectedFoodPref] = useState<FoodPreferenceOption>(
    'With South Indian Food (3 Times)'
  );

  const scrollToEnquiry = () => {
    const enquiryEl = document.getElementById('enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnquireLocation = (locationId: LocationId) => {
    setSelectedLocation(locationId);
    scrollToEnquiry();
  };

  const handleBookRoomPlan = (room: RoomPlan) => {
    setSelectedRoomType(room.optionValue);
    setSelectedFoodPref(
      room.includesFood ? 'With South Indian Food (3 Times)' : 'Without Food'
    );
    scrollToEnquiry();
  };

  return (
    <div className="min-h-screen bg-[#FBF6EE] text-[#3B2C1E]">
      <Navbar onBookRoomClick={scrollToEnquiry} />

      <main>
        <HeroSection onBookRoomClick={scrollToEnquiry} />
        <AboutSection />
        <LocationsSection onEnquireLocation={handleEnquireLocation} />
        <RoomsPricingSection onBookRoomPlan={handleBookRoomPlan} />
        <AmenitiesSection />
        <DocumentsSection />
        <ContactEnquirySection
          preferredLocation={selectedLocation}
          roomType={selectedRoomType}
          foodPreference={selectedFoodPref}
          onLocationChange={setSelectedLocation}
          onRoomTypeChange={setSelectedRoomType}
          onFoodPreferenceChange={setSelectedFoodPref}
        />
      </main>

      <Footer />

      {/* Sticky Floating WhatsApp Logo Button */}
      <a
        href={buildDirectWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with DJ MEN'S PG on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed right-4 bottom-4 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#241910]/45 transition-all duration-200 active:scale-95 hover:-translate-y-1 hover:scale-105 sm:right-5 sm:bottom-5 sm:h-14 sm:w-14"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-8 w-8 fill-current"
          aria-hidden="true"
        >
          <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.47 1.72 6.42L3.1 29.1l6.85-1.8a12.76 12.76 0 0 0 6.06 1.54h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.64-3.75-9.05A12.71 12.71 0 0 0 16.01 3.2Zm7.45 18.2c-.31.88-1.82 1.68-2.52 1.79-.64.1-1.45.14-2.34-.14-.54-.17-1.23-.4-2.12-.78-3.74-1.62-6.18-5.38-6.36-5.63-.19-.25-1.52-2.02-1.52-3.86 0-1.84.96-2.74 1.3-3.12.34-.37.75-.47 1-.47.25 0 .5 0 .72.01.23.01.54-.09.85.65.31.75 1.07 2.61 1.16 2.8.1.19.16.41.03.66-.12.25-.19.4-.37.62-.19.22-.39.49-.56.66-.19.19-.38.39-.16.76.22.37.97 1.6 2.09 2.59 1.44 1.28 2.65 1.68 3.03 1.87.37.19.59.16.81-.09.22-.25.93-1.09 1.18-1.46.25-.37.5-.31.84-.19.34.12 2.18 1.03 2.55 1.21.37.19.62.28.72.44.09.16.09.91-.22 1.79Z" />
        </svg>
      </a>
    </div>
  );
}

export default App;
