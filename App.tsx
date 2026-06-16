import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import IntroVideo from './components/ui/IntroVideo';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import { useEffect } from 'react';
import Lenis from 'lenis';

import ScrollProgress from './components/ui/ScrollProgress';
import ComingSoon from './pages/ComingSoon';
import CoursesPage from './pages/CoursesPage';

import ProjectsPage from './pages/Projects';
import TeamPage from './pages/Team';
import CommunityPage from './pages/Community';
import ActiveBackground from './components/layout/ActiveBackground';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

import { useState } from 'react';
import JoinPopup from './components/ui/JoinPopup';

// Define PageTransition component
const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    className="flex-grow w-full"
  >
    {children}
  </motion.div>
);

import LandscapeWarning from './components/ui/LandscapeWarning';
import CustomTooltip from './components/ui/CustomTooltip';

function AppContent() {
  const location = useLocation();
  const isCustomPage = location.pathname === '/coming-soon' || location.pathname === '/events' || location.pathname === '/projects' || location.pathname === '/team' || location.pathname === '/community';
  const [showJoinPopup, setShowJoinPopup] = useState(() => !sessionStorage.getItem('hasSeenJoinPopup'));
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem('hasSeenIntro'));

  useEffect(() => {
    const handleOpenJoinPopup = () => setShowJoinPopup(true);
    window.addEventListener('openJoinPopup', handleOpenJoinPopup);
    return () => window.removeEventListener('openJoinPopup', handleOpenJoinPopup);
  }, []);

  return (
    <>
      <LandscapeWarning />
      <CustomTooltip />
      <ActiveBackground />
      <ScrollToTop />


      <AnimatePresence mode="wait">
        {showIntro ? (
          <IntroVideo key="intro" onComplete={() => {
            setShowIntro(false);
            sessionStorage.setItem('hasSeenIntro', 'true');
          }} />
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="flex flex-col min-h-screen"
          >
            <JoinPopup isOpen={showJoinPopup} onClose={() => {
              setShowJoinPopup(false);
              sessionStorage.setItem('hasSeenJoinPopup', 'true');
            }} />
            {!isCustomPage && <ScrollProgress />}
            {!isCustomPage && <Navbar />}

            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageTransition><Home /></PageTransition>} />
                <Route path="/coming-soon" element={<PageTransition><CoursesPage /></PageTransition>} />
                <Route path="/courses" element={<PageTransition><CoursesPage /></PageTransition>} />
                <Route path="/events" element={<PageTransition><ComingSoon /></PageTransition>} />
                <Route path="/projects" element={<PageTransition><ProjectsPage /></PageTransition>} />
                <Route path="/team" element={<PageTransition><TeamPage /></PageTransition>} />
                <Route path="/community" element={<PageTransition><CommunityPage /></PageTransition>} />
              </Routes>
            </AnimatePresence>

            {!isCustomPage && <Footer />}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
