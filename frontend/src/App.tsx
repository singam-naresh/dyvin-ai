import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MacMenuBar } from './components/MacMenuBar';
import { AiDashboardMockup } from './components/AiDashboardMockup';
import { CoreMessage } from './components/CoreMessage';
import { AiVisibilitySection } from './components/AiVisibilitySection';
import { PublicWebsiteAnalysis } from './components/PublicWebsiteAnalysis';
import { FeaturesSection } from './components/FeaturesSection';
import { AiIntelligenceOverview } from './components/AiIntelligenceOverview';
import { LogoCloud } from './components/LogoCloud';
import { Testimonials } from './components/Testimonials';
import { PricingSection } from './components/PricingSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { OnboardingModal } from './components/OnboardingModal';
import { authService } from './lib/auth';

export function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [onboardingModalOpen, setOnboardingModalOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState('');
  const [authMode, setAuthMode] = useState<'signup' | 'login' | 'forgot'>('signup');

  const handleOpenAuth = (domain?: string, mode: 'signup' | 'login' | 'forgot' = 'signup') => {
    if (domain) {
      setSelectedDomain(domain);
    }
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleCloseAuth = () => {
    setAuthModalOpen(false);
  };

  const handleAuthSuccess = (targetUrl?: string) => {
    setAuthModalOpen(false);
    if (targetUrl) {
      window.location.href = targetUrl;
    } else {
      setOnboardingModalOpen(true);
    }
  };

  const handleCompleteOnboarding = () => {
    setOnboardingModalOpen(false);
    window.location.href = 'http://localhost:3000/overview';
  };

  const handleExplore = () => {
    const mockupEl = document.getElementById('dashboard-mockup');
    if (mockupEl) {
      mockupEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0c0c0c] text-white selection:bg-[#3D81E3]/30 font-sans">
      
      {/* Global SVG Noise Filter for Headlines */}
      <svg style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}>
        <filter id="c3-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" />
          <feComposite in2="SourceGraphic" operator="in" result="noise" />
          <feBlend in="SourceGraphic" in2="noise" mode="multiply" />
        </filter>
      </svg>

      {/* Global Background Video (Fixed, behind everything) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover pointer-events-none opacity-80"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c]/40 via-transparent to-[#0c0c0c]" />
      </div>

      {/* Vertical Container Guide Lines */}
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 -translate-x-[calc(50%+36rem)] w-px bg-white/10 z-[5]" />
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 translate-x-[calc(-50%+36rem)] w-px bg-white/10 z-[5]" />

      {/* Page Content Layers */}
      <div className="relative z-10">
        <Navbar onOpenAuth={(d) => handleOpenAuth(typeof d === 'string' ? d : undefined, 'signup')} />
        <HeroSection onOpenAuth={() => handleOpenAuth(undefined, 'signup')} onExplore={handleExplore} />
        <MacMenuBar />
        <AiDashboardMockup onOpenAuth={() => handleOpenAuth(undefined, 'signup')} />
        <CoreMessage />
        <AiVisibilitySection />
        <PublicWebsiteAnalysis onOpenAuth={(domain) => handleOpenAuth(domain, 'signup')} />
        <FeaturesSection onOpenAuth={() => handleOpenAuth(undefined, 'signup')} />
        <AiIntelligenceOverview />
        <LogoCloud />
        <Testimonials />
        <PricingSection onOpenAuth={() => handleOpenAuth(undefined, 'signup')} />
        <FinalCtaSection onOpenAuth={() => handleOpenAuth(undefined, 'signup')} />
        <Footer />
      </div>

      {/* Auth Portal Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={handleCloseAuth}
        initialDomain={selectedDomain}
        initialMode={authMode}
        onSuccess={handleAuthSuccess}
      />

      {/* Workspace Onboarding Modal */}
      <OnboardingModal
        isOpen={onboardingModalOpen}
        onClose={() => setOnboardingModalOpen(false)}
        initialDomain={selectedDomain || authService.getWorkspace().brandDomain}
        onComplete={handleCompleteOnboarding}
      />
    </div>
  );
}

export default App;
