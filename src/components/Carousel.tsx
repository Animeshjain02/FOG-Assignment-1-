import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Gamepad2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { games } from '../lib/games';

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % games.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + games.length) % games.length);
  };

  const handleDragEnd = (_e: any, { offset, velocity }: any) => {
    const swipe = offset.x;
    if (swipe < -50 || velocity.x < -20) {
      handleNext();
    } else if (swipe > 50 || velocity.x > 20) {
      handlePrev();
    }
  };

  const handleCardClick = (_id: string, index: number) => {
    if (index !== currentIndex) {
      setCurrentIndex(index);
    }
  };

  return (
    <div className="relative w-full h-[75vh] md:h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background radial glow */}
      <motion.div 
        animate={{ opacity: [0.1, 0.3, 0.1], scale: [0.9, 1.1, 0.9] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none" 
      />
      
      <div className="absolute top-8 flex flex-col items-center z-10 space-y-3">
        <motion.div
           initial={{ y: -20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="relative"
        >
          <Gamepad2 className="w-12 h-12 text-emerald-400 drop-shadow-[0_0_25px_rgba(52,211,153,0.8)]" />
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute -top-2 -right-2 text-cyan-400"
          >
            <Sparkles className="w-4 h-4" />
          </motion.div>
        </motion.div>
        <motion.h1 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-emerald-300 via-emerald-500 to-cyan-500 drop-shadow-sm uppercase"
        >
          SELECT MISSION
        </motion.h1>
      </div>

      <div className="relative w-full max-w-7xl mx-auto h-full flex items-center justify-center z-10 pt-24" style={{ perspective: 1500 }}>
        <AnimatePresence initial={false}>
          {games.map((game, index) => {
            let relativeIndex = index - currentIndex;
            if (relativeIndex > games.length / 2) relativeIndex -= games.length;
            if (relativeIndex < -games.length / 2) relativeIndex += games.length;

            const isCenter = relativeIndex === 0;
            const xOffset = relativeIndex * 240;
            const zOffset = Math.abs(relativeIndex) * -180;
            const rotateY = relativeIndex * -20; // Creates the 3D Apple coverflow rotation
            const scale = isCenter ? 1.05 : 0.85;
            const opacity = isCenter ? 1 : Math.abs(relativeIndex) <= 2 ? 0.6 - (Math.abs(relativeIndex) * 0.15) : 0;
            const blur = isCenter ? '0px' : '8px';

            if (opacity === 0) return null;

            return (
              <motion.div
                key={game.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.1}
                onDragEnd={handleDragEnd}
                onClick={() => handleCardClick(game.id, index)}
                initial={{ x: xOffset, z: zOffset, rotateY, scale, opacity, filter: `blur(${blur})` }}
                animate={{
                  x: xOffset,
                  z: zOffset,
                  rotateY,
                  scale,
                  opacity,
                  filter: `blur(${blur})`,
                  zIndex: isCenter ? 30 : 20 - Math.abs(relativeIndex),
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 25, mass: 1 }}
                className={`absolute w-72 h-[26rem] md:w-[22rem] md:h-[32rem] rounded-[2rem] cursor-pointer select-none border border-white/5
                  ${isCenter ? 'ring-4 ring-emerald-500/40 shadow-[0_0_80px_rgba(16,185,129,0.3)]' : 'shadow-2xl'}`}
              >
                <div className="w-full h-full rounded-[2rem] overflow-hidden relative group bg-zinc-900 border border-white/5">
                  <motion.img
                    src={game.image}
                    alt={game.title}
                    animate={{ scale: isCenter ? 1.1 : 1 }}
                    transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
                    className="w-full h-full object-cover transform-gpu"
                    loading={isCenter ? "eager" : "lazy"}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t transition-all duration-700 ${isCenter ? 'from-zinc-950 via-zinc-950/40 to-transparent' : 'from-black/90 via-black/70 to-black/40'}`} />
                  
                  {isCenter && (
                    <motion.div 
                      className="absolute inset-0 border-[3px] border-emerald-400/30 rounded-[2rem] z-20 pointer-events-none"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                  )}

                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: isCenter ? 0 : 20, opacity: isCenter ? 1 : 0.4 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    className="absolute bottom-0 left-0 p-8 w-full z-30"
                  >
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2, type: "spring" }}
                      className="inline-block px-4 py-1.5 bg-zinc-950/80 border border-emerald-500/40 rounded-full backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                    >
                      <p className="text-emerald-400 text-[10px] md:text-xs font-black tracking-[0.2em] uppercase">{game.genre}</p>
                    </motion.div>
                    
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-2 leading-tight drop-shadow-lg uppercase italic tracking-tight">{game.title}</h2>
                    
                    <AnimatePresence>
                      {isCenter && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0, y: 10 }}
                          animate={{ opacity: 1, height: 'auto', y: 0 }}
                          exit={{ opacity: 0, height: 0, y: 10 }}
                          className="mt-6"
                        >
                           <button 
                             onClick={(e) => {
                               e.stopPropagation();
                               navigate(`/game/${game.id}`);
                             }}
                             className="group relative w-full py-4 bg-white hover:bg-emerald-400 overflow-hidden text-zinc-950 rounded-xl font-black tracking-[0.15em] transition-all duration-300 z-50 pointer-events-auto transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(52,211,153,0.5)]"
                           >
                             <span className="relative z-10 text-sm">INITIALIZE</span>
                             <div className="absolute inset-0 bg-gradient-to-r from-emerald-300 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                           </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Modern Navigation Arrows */}
      <div className="absolute bottom-8 md:bottom-12 flex gap-4 md:gap-8 z-20">
        <button 
          onClick={handlePrev}
          className="p-4 rounded-full bg-zinc-900/60 hover:bg-emerald-500/20 backdrop-blur-2xl border border-white/5 hover:border-emerald-500/50 text-white transition-all transform hover:-translate-x-2 active:scale-95 group shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        >
          <ChevronLeft className="w-5 h-5 md:w-7 md:h-7 group-hover:text-emerald-400 transition-colors" />
        </button>
        <button 
          onClick={handleNext}
          className="p-4 rounded-full bg-zinc-900/60 hover:bg-emerald-500/20 backdrop-blur-2xl border border-white/5 hover:border-emerald-500/50 text-white transition-all transform hover:translate-x-2 active:scale-95 group shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        >
          <ChevronRight className="w-5 h-5 md:w-7 md:h-7 group-hover:text-emerald-400 transition-colors" />
        </button>
      </div>
    </div>
  );
};

export default Carousel;
