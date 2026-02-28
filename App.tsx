
import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SecondHero } from './components/SecondHero';
import { Services } from './components/Services';

import { Gallery } from './components/Gallery';
import { ProjectDetail } from './components/ProjectDetail';
import { Testimonials } from './components/Testimonials';
import { Project, Review } from './types';
import { projects as initialProjects, initialReviews } from './data';
import { FAQ } from './components/FAQ';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SchemaMarkup } from './components/SchemaMarkup';
import { QuoteModal } from './components/QuoteModal';
import { AdminDashboard } from './components/AdminDashboard';
import { BackToTop } from './components/BackToTop';
import { VersionDialog } from './components/VersionDialog';

export interface Lead {
  id: number;
  name: string;
  phone: string;
  email?: string;
  service?: string;
  details?: string;
  postcode?: string;
  date: string;
  type: 'Quote' | 'Contact';
}

export interface HeroSlide {
  keyword: string;
  targetId: string;
  image: string;
}

const initialHeroSlides: HeroSlide[] = [
  {
    keyword: 'Fencing',
    targetId: 'fencing',
    image: 'https://oxshottfencing.co.uk/wp-content/uploads/2023/04/Double-slatted-Fetcham-1-rotated.jpg',
  },
  {
    keyword: 'Gates',
    targetId: 'gates',
    image: 'https://oxshottfencing.co.uk/wp-content/uploads/2023/04/Gate-1-scaled.jpg',
  },
  {
    keyword: 'Decking',
    targetId: 'decking',
    image: 'https://images.weserv.nl/?url=oxshottfencing.co.uk/wp-content/uploads/2022/01/IMG_3570-scaled.jpg',
  },
];

const App: React.FC = () => {
  const appVersion = "v3.0.4";
  const [showVersionDialog, setShowVersionDialog] = useState(false);

  useEffect(() => {
    const lastVersionSeen = localStorage.getItem('oxshott_last_version');
    if (lastVersionSeen !== appVersion) {
      setShowVersionDialog(true);
    }
  }, [appVersion]);

  const handleCloseVersionDialog = () => {
    setShowVersionDialog(false);
    localStorage.setItem('oxshott_last_version', appVersion);
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  // Persistence for Hero Slides
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(() => {
    try {
      const saved = localStorage.getItem('oxshott_hero_slides');
      if (saved) {
        const parsed = JSON.parse(saved);
        // If the saved slides have a different length than the initial slides, update them
        if (parsed.length !== initialHeroSlides.length) {
          return initialHeroSlides;
        }
        return parsed.length > 0 ? parsed : initialHeroSlides;
      }
      return initialHeroSlides;
    } catch {
      return initialHeroSlides;
    }
  });

  useEffect(() => {
    localStorage.setItem('oxshott_hero_slides', JSON.stringify(heroSlides));
  }, [heroSlides]);

  // Persistence for Projects
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem('oxshott_projects');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.length > 0 ? parsed : initialProjects;
      }
      return initialProjects;
    } catch {
      return initialProjects;
    }
  });

  // Persistence for Testimonials
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('oxshott_reviews');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.length > 0 ? parsed : initialReviews;
      }
      return initialReviews;
    } catch {
      return initialReviews;
    }
  });

  // Persistence for Leads (Where the forms go!)
  const [leads, setLeads] = useState<Lead[]>(() => {
    try {
      const saved = localStorage.getItem('oxshott_leads');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('oxshott_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('oxshott_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('oxshott_leads', JSON.stringify(leads));
  }, [leads]);

  const addLead = (leadData: Omit<Lead, 'id' | 'date'>) => {
    const newLead: Lead = {
      ...leadData,
      id: Date.now(),
      date: new Date().toLocaleString('en-GB'),
    };
    setLeads(prev => [newLead, ...prev]);
  };

  // Derived active project with fallback
  const activeProject = useMemo(() => {
    if (selectedProjectId === null) return null;
    return projects.find(p => p.id === selectedProjectId) || null;
  }, [selectedProjectId, projects]);

  const scrollToSection = (id: string) => {
    if (selectedProjectId !== null) {
      setSelectedProjectId(null);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const openProject = (id: number) => {
    setSelectedProjectId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden bg-[#faf9f6] text-slate-800 selection:bg-brand-600 selection:text-white">
      <SchemaMarkup />
      
      <Header 
        onOpenModal={() => setIsModalOpen(true)} 
        onNavigate={scrollToSection} 
        isSubPage={activeProject !== null}
        onBackHome={() => setSelectedProjectId(null)}
      />
      
      <main className="flex-grow">
        {activeProject ? (
          <ProjectDetail 
            projectId={activeProject.id} 
            onBack={() => setSelectedProjectId(null)} 
            projects={projects} 
          />
        ) : (
          <div className="animate-in fade-in duration-700">
            <Hero onOpenModal={() => setIsModalOpen(true)} onNavigate={scrollToSection} slides={heroSlides} />
            <div className="my-12">
              <SecondHero />
            </div>
            <div id="services">
              <Services />
            </div>
            <div id="gallery">
              <Gallery onProjectClick={openProject} projects={projects} />
            </div>


            <div id="contact">
              <ContactSection onLeadCapture={(data) => addLead({ ...data, type: 'Contact' })} />
            </div>
            <div id="testimonials">
              <Testimonials reviews={reviews} />
            </div>
            <div id="faq">
              <FAQ />
            </div>
          </div>
        )}
      </main>

      <Footer onNavigate={scrollToSection} onAdminOpen={() => setIsAdminOpen(true)} version={appVersion} />

      <BackToTop />

      {isModalOpen && (
        <QuoteModal 
          onClose={() => setIsModalOpen(false)} 
          onLeadCapture={(data) => addLead({ ...data, type: 'Quote' })}
        />
      )}
      
      {isAdminOpen && (
        <AdminDashboard 
          onClose={() => setIsAdminOpen(false)} 
          projects={projects}
          setProjects={setProjects}
          reviews={reviews}
          setReviews={setReviews}
          leads={leads}
          setLeads={setLeads}
          heroSlides={heroSlides}
          setHeroSlides={setHeroSlides}
        />
      )}

      {showVersionDialog && (
        <VersionDialog version={appVersion} onClose={handleCloseVersionDialog} />
      )}
    </div>
  );
};

export default App;
