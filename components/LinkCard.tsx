import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, Users, Book, Twitter, Github, Globe, Zap, Cpu, ArrowRight,
  Instagram, Linkedin, Youtube, Mail, Link as LinkIcon, MapPin, Calendar, 
  MessageCircle, PlayCircle, ShoppingBag 
} from 'lucide-react';
import { LinkItem } from '../types';
import GlassSurface from './GlassSurface';
import { useSound } from '../hooks/useSound';

// Icon mapping helper
const getIcon = (name: string) => {
  const props = { size: 20, className: "text-pintar-neon" };
  switch (name) {
    case 'users': return <Users {...props} />;
    case 'book': return <Book {...props} />;
    case 'twitter': return <Twitter {...props} />;
    case 'github': return <Github {...props} />;
    case 'globe': return <Globe {...props} />;
    case 'zap': return <Zap {...props} />;
    case 'cpu': return <Cpu {...props} />;
    case 'instagram': return <Instagram {...props} />;
    case 'linkedin': return <Linkedin {...props} />;
    case 'youtube': return <Youtube {...props} />;
    case 'mail': return <Mail {...props} />;
    case 'link': return <LinkIcon {...props} />;
    case 'map-pin': return <MapPin {...props} />;
    case 'calendar': return <Calendar {...props} />;
    case 'message-circle': return <MessageCircle {...props} />;
    case 'play-circle': return <PlayCircle {...props} />;
    case 'shopping-bag': return <ShoppingBag {...props} />;
    case 'sparkles':
    default: return <Sparkles {...props} />;
  }
};

interface LinkCardProps {
  link: LinkItem;
}

export const LinkCard: React.FC<LinkCardProps> = ({ link }) => {
  const { playHover, playClick } = useSound();

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block w-full mb-4 focus:outline-none"
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onMouseEnter={playHover}
      onClick={playClick}
    >
      <GlassSurface
        borderRadius={16}
        brightness={20}
        opacity={0.8}
        blur={12}
        displace={0.8}
        distortionScale={40}
        backgroundOpacity={0.9}
        mixBlendMode="normal"
        className="w-full min-h-[80px] transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(0,255,209,0.3)] border border-white/10 bg-black/80 backdrop-blur-md drop-shadow-md"
      >
        <div className="flex items-center w-full px-4 justify-between relative z-10">
          
          {/* Hover Glow Background - Subtle */}
          <div className="absolute inset-0 bg-gradient-to-r from-pintar-neon/0 via-pintar-neon/5 to-pintar-neon/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none rounded-xl" />

          <div className="flex items-center gap-4 flex-grow">
            {/* Icon Container */}
            <div className="relative flex-shrink-0 w-12 h-12 flex items-center justify-center bg-pintar-black/60 rounded-xl border border-white/10 group-hover:scale-110 transition-transform duration-300 group-hover:border-pintar-neon/30 shadow-lg">
              {getIcon(link.icon)}
            </div>

            {/* Text Content */}
            <div className="flex-grow">
              <h3 className="text-white font-display font-semibold text-lg tracking-wide group-hover:text-pintar-neon transition-colors drop-shadow-md">
                {link.title}
              </h3>
            </div>
          </div>

          {/* Arrow Action */}
          <div className="text-pintar-neon opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 drop-shadow-[0_0_8px_rgba(0,255,209,0.8)]">
            <ArrowRight size={20} />
          </div>
        </div>
      </GlassSurface>
    </motion.a>
  );
};