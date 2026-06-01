import React, { useEffect, useState } from 'react';
import { Menu, ArrowRight, User, UserCheck, Zap, Target, Briefcase, HeartHandshake, Heart, TrendingUp, Cpu, ShieldCheck, Laptop, Cloud, Globe, CreditCard, Activity, ShoppingBag, Rocket, CheckCircle, Users, Star, ArrowDown, Mail, Phone, Linkedin, AlertCircle } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import About from './components/About';
import Foundations from './components/Foundations';
import Advantage from './components/Advantage';
import Services from './components/Services';
import Industries from './components/Industries';
import Workflow from './components/Workflow';
import AiHuman from './components/AiHuman';
import Journey from './components/Journey';
import Testimonials from './components/Testimonials';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import CareersModal from './components/CareersModal';
import ToastContainer from './components/ToastContainer';

function App() {
  const [toast, setToast] = useState(null);
  const [isCareersModalOpen, setIsCareersModalOpen] = useState(false);

  useEffect(() => {
    // Scroll Reveal Logic
    const revealElements = document.querySelectorAll('.reveal');
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    };
    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };
    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    revealElements.forEach(el => revealObserver.observe(el));

    // Cleanup
    return () => {
      revealObserver.disconnect();
    };
  }, []);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToast({ message, type, id });
    setTimeout(() => {
      setToast(current => current?.id === id ? null : current);
    }, 4500); // clear after 4.5s
  };

  return (
    <>
      <div className="ambient-bg shape-1"></div>
      <div className="ambient-bg shape-2"></div>
      <div className="ambient-bg shape-3"></div>

      <Header />
      <Hero />
      <Problem />
      <About />
      <Foundations />
      <Advantage />
      <Services />
      <Industries />
      <Workflow />
      <AiHuman />
      <Journey />
      <Testimonials />
      <CtaSection showToast={showToast} />
      <Footer onOpenCareers={() => setIsCareersModalOpen(true)} />

      <CareersModal 
        isOpen={isCareersModalOpen} 
        onClose={() => setIsCareersModalOpen(false)} 
      />

      {toast && <ToastContainer message={toast.message} type={toast.type} />}
    </>
  );
}

export default App;
