import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {IndicatorsBar} from './components/IndicatorsBar';
import {PromoPopup} from './components/PromoPopup';
import {PurposeSection} from './components/PurposeSection';
import {ServicesSection} from './components/ServicesSection';
import {WhatsAppFloat} from './components/WhatsAppFloat';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <IndicatorsBar />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <PurposeSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
      <PromoPopup />
    </div>
  );
}
