import { useState, useEffect, useRef } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ProductsSection } from '@/components/ProductsSection';
import { SourcingSection } from '@/components/SourcingSection';
import { ComplianceSection } from '@/components/ComplianceSection';
import { AboutSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

const Index = () => {
  const [currentSection, setCurrentSection] = useState('home');
  const [isDark, setIsDark] = useState(true);

  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    products: useRef<HTMLDivElement>(null),
    sourcing: useRef<HTMLDivElement>(null),
    compliance: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    contact: useRef<HTMLDivElement>(null),
  };

  useEffect(() => {
    // Set initial dark mode
    document.documentElement.classList.add('dark');
  }, []);

  const handleToggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
    const ref = sectionRefs[section as keyof typeof sectionRefs];
    if (ref?.current) {
      const headerOffset = 80;
      const elementPosition = ref.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Update current section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const [section, ref] of Object.entries(sectionRefs)) {
        if (ref.current) {
          const { offsetTop, offsetHeight } = ref.current;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header
        currentSection={currentSection}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        <div ref={sectionRefs.home}>
          <HeroSection onNavigate={handleNavigate} />
        </div>
        <div ref={sectionRefs.products}>
          <ProductsSection />
        </div>
        <div ref={sectionRefs.sourcing}>
          <SourcingSection />
        </div>
        <div ref={sectionRefs.compliance}>
          <ComplianceSection />
        </div>
        <div ref={sectionRefs.about}>
          <AboutSection />
        </div>
        <div ref={sectionRefs.contact}>
          <ContactSection />
        </div>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default Index;
