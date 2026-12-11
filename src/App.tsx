import { useState } from 'react';
import { LangProvider } from './i18n';
import { Navbar, ScrollProgress } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { MarketPulse, Services } from './components/Services';
import { WhyOneHouse } from './components/WhyOneHouse';
import { Process } from './components/Process';
import { Work } from './components/Work';
import { Clients, Engage } from './components/Clients';
import { Faq, Team, Voices } from './components/Team';
import { GrowthCheckA } from './components/GrowthCheckA';
import { Contact } from './components/Contact';
import { FloatingWhatsApp, Footer } from './components/Footer';

function Site() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div className="min-h-screen bg-night-900 text-cream">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onSelect={setSelected} />
        <MarketPulse />
        <WhyOneHouse />
        <Process />
        <Work onPlan={setSelected} />
        <Clients />
        <Engage onSelect={setSelected} />
        <Team />
        <Voices />
        <Faq />
        <GrowthCheckA onPlan={setSelected} />
        <Contact selected={selected} setSelected={setSelected} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export function App() {
  return (
    <LangProvider>
      <Site />
    </LangProvider>
  );
}

export default App;
