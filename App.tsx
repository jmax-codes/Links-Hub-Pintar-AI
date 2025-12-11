import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Hexagon, Instagram } from 'lucide-react';
import { LinkCard } from './components/LinkCard';
import { AdminPanel } from './components/AdminPanel';
import GradientBlinds from './components/GradientBlinds';
import { getStoredLinks, saveStoredLinks, getStoredProfile } from './services/linkService';
import { LinkItem, ProfileData } from './types';
import { useSound } from './hooks/useSound';

function App() {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const { playClick, playHover } = useSound();

  // Initialize Data
  useEffect(() => {
    const loadedLinks = getStoredLinks();
    const loadedProfile = getStoredProfile();
    setLinks(loadedLinks);
    setProfile(loadedProfile);
    setLoaded(true);
  }, []);

  // Persist Links when changed
  useEffect(() => {
    if (loaded) {
      saveStoredLinks(links);
    }
  }, [links, loaded]);

  const gradientColors = useMemo(() => ['#0061ff', '#60efff'], []);

  if (!profile) return null;

  const visibleLinks = links.filter(l => l.visible);

  return (
    <div className="min-h-screen relative flex flex-col items-center overflow-x-hidden selection:bg-pintar-neon selection:text-black">
      
      {/* Background Ambience with GradientBlinds - Z-Index 0 */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
        <GradientBlinds
          gradientColors={gradientColors}
          angle={45}
          noise={0.3}
          blindCount={12}
          blindMinWidth={50}
          spotlightRadius={0.5}
          spotlightSoftness={1.5}
          spotlightOpacity={0.4}
          mouseDampening={0.15}
          distortAmount={0}
          shineDirection="left"
          mixBlendMode="normal"
        />
      </div>

      {/* Top Vignette for Header Readability - Z-Index 5 */}
      <div className="fixed top-0 left-0 w-full h-64 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none z-[5]" />

      {/* Vignette for Footer Readability - Z-Index 5 */}
      <div className="fixed bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-[5]" />

      {/* Admin Toggle (Sticky) - Z-Index 20 */}
      <motion.button
        className="fixed top-6 right-6 z-20 p-3 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/10 text-white transition-colors"
        onClick={() => {
          playClick();
          setIsAdminOpen(true);
        }}
        onMouseEnter={playHover}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ rotate: 90 }}
      >
        <Settings size={20} />
      </motion.button>

      {/* Main Content - Z-Index 10 */}
      <main className="w-full max-w-md px-6 py-16 flex flex-col items-center relative z-10 min-h-screen">
        
        {/* Header Section */}
        <motion.div 
          className="flex flex-col items-center text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {!logoError ? (
            <motion.img 
              src="/pintar-logo.png" 
              alt={profile.name}
              className="w-48 md:w-56 mb-4 object-contain drop-shadow-[0_0_15px_rgba(0,97,255,0.3)]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              onError={() => setLogoError(true)}
            />
          ) : (
            <motion.h1 
              className="text-4xl md:text-5xl font-display font-bold text-white mb-2 tracking-tight"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              {profile.name}
            </motion.h1>
          )}

          <motion.p 
            className="text-white font-medium text-lg tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {profile.tagline}
          </motion.p>
        </motion.div>

        {/* Links List */}
        <motion.div 
          className="w-full flex flex-col items-center"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          <AnimatePresence mode='popLayout'>
            {visibleLinks.length > 0 ? (
              visibleLinks.map((link, index) => (
                <motion.div 
                  key={link.id}
                  className="w-full"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  layoutId={link.id}
                >
                  <LinkCard link={link} />
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="text-pintar-gray/50 text-sm py-8"
              >
                No links visible. Check the admin panel.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer */}
        <motion.footer 
          className="mt-auto pt-16 flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="flex gap-6">
            <a 
              href="https://instagram.com/pintarai.official" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white hover:text-pintar-neon transition-colors transform hover:-translate-y-1 drop-shadow-xl"
              onMouseEnter={playHover}
              onClick={playClick}
            >
              <Instagram size={20} />
            </a>
          </div>
          <div className="flex items-center gap-2 text-white text-xs font-display tracking-widest uppercase drop-shadow-xl shadow-black">
            <Hexagon size={12} className="text-pintar-neon" />
            <span className="opacity-90">Powered by Pintar AI</span>
          </div>
        </motion.footer>

      </main>

      {/* Admin Overlay - Z-Index 50 */}
      <AnimatePresence>
        {isAdminOpen && (
          <AdminPanel 
            links={links} 
            setLinks={setLinks} 
            onClose={() => setIsAdminOpen(false)} 
          />
        )}
      </AnimatePresence>

    </div>
  );
}

export default App;