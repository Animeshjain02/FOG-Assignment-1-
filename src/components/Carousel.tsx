import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Gamepad2, Sparkles, X, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { games } from '../lib/games';

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination, Keyboard } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Carousel = () => {
  const [modalVideoId, setModalVideoId] = useState<string | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const navigate = useNavigate();

  // Escape to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalVideoId(null);
    };
    if (modalVideoId) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalVideoId]);

  return (
    <div className="relative w-full h-[75vh] md:h-[85vh] flex flex-col items-center justify-center overflow-hidden">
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

      <div className="w-full max-w-[1600px] mx-auto h-full flex flex-col items-center justify-center z-10 pt-32 md:pt-40 pb-16 px-4">
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          initialSlide={0}
          keyboard={{ enabled: true }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: false,
          }}
          pagination={{ el: '.custom-pagination', clickable: true }}
          navigation={{ nextEl: '.custom-next', prevEl: '.custom-prev' }}
          modules={[EffectCoverflow, Pagination, Navigation, Keyboard]}
          className="w-full !overflow-visible"
        >
          {games.map((game, index) => (
            <SwiperSlide key={game.id} className="!w-[260px] !h-[380px] md:!w-[340px] md:!h-[480px]">
              {({ isActive }) => (
                <motion.div
                  animate={{
                    scale: isActive ? 1.15 : 0.9,
                    opacity: isActive ? 1 : 0.7,
                    filter: isActive ? 'blur(0px) brightness(1)' : 'blur(3px) brightness(0.6)',
                  }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  whileHover={{ 
                    scale: isActive ? 1.18 : 0.95, 
                    boxShadow: isActive ? '0 0 30px rgba(52,211,153,0.3)' : '0 0 10px rgba(0,0,0,0)' 
                  }}
                  whileTap={{ scale: isActive ? 1.1 : 0.88 }}
                  onClick={() => {
                    if (!isActive) swiperRef.current?.slideTo(index);
                    else setModalVideoId(game.id);
                  }}
                  className={`w-full h-full rounded-[2rem] overflow-hidden relative group cursor-pointer border border-white/5 ${
                    isActive ? 'ring-2 ring-emerald-500/40 shadow-[0_0_60px_rgba(16,185,129,0.25)]' : 'shadow-2xl'
                  } transition-shadow duration-300`}
                >
                  <img
                    src={game.image}
                    alt={game.title}
                    className="w-full h-full object-cover"
                    loading={isActive ? 'eager' : 'lazy'}
                  />
                  
                  {/* Styling gradient overlay for text readability */}
                  <div className={`absolute inset-0 bg-gradient-to-t transition-all duration-500 ${
                    isActive ? 'from-zinc-950 via-zinc-950/60 to-transparent' : 'from-black/95 via-black/80 to-black/50'
                  }`} />
                  
                  {isActive && (
                    <motion.div 
                      className="absolute inset-0 border-[2px] border-emerald-400/20 rounded-[2rem] z-20 pointer-events-none"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                  )}

                  <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full z-30 flex flex-col items-center md:items-start">
                    <motion.div
                      initial={false}
                      animate={{ y: isActive ? 0 : 20, opacity: isActive ? 1 : 0.4 }}
                      transition={{ duration: 0.4 }}
                      className="w-full flex flex-col items-center md:items-start"
                    >
                      <div className="inline-block px-4 py-1.5 bg-zinc-950/80 border border-emerald-500/30 rounded-full backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                        <p className="text-emerald-400 text-[10px] md:text-xs font-black tracking-[0.2em] uppercase">{game.genre}</p>
                      </div>
                      
                      <h2 className={`text-2xl md:text-3xl font-black text-white mb-2 leading-tight uppercase tracking-tight text-center md:text-left ${isActive ? 'drop-shadow-md' : ''}`}>
                         {game.title}
                      </h2>
                      
                      {isActive && (
                        <div className="mt-4 flex flex-col gap-3 w-full">
                           <button 
                             onClick={(e) => {
                               e.stopPropagation();
                               setModalVideoId(game.id);
                             }}
                             className="group relative w-full py-3 bg-emerald-500 hover:bg-emerald-400 overflow-hidden text-zinc-950 rounded-xl font-black tracking-[0.1em] transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(52,211,153,0.3)] flex items-center justify-center gap-2"
                           >
                              <Play className="w-4 h-4 fill-zinc-950" />
                              <span className="text-xs md:text-sm">PLAY TRAILER</span>
                           </button>
                           
                           <button 
                             onClick={(e) => {
                               e.stopPropagation();
                               navigate(`/game/${game.id}`);
                             }}
                             className="group relative w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-black tracking-[0.1em] transition-all duration-300 transform hover:scale-105 active:scale-95"
                           >
                              <span className="text-xs md:text-sm">ENTER GAME</span>
                           </button>
                        </div>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
        
        {/* Navigation & Pagination */}
        <div className="flex flex-col items-center gap-6 mt-16 md:mt-24 z-20">
          <div className="flex items-center gap-6 md:gap-8">
            <button className="custom-prev p-3 md:p-4 rounded-full bg-zinc-900/80 hover:bg-emerald-500/20 backdrop-blur-2xl border border-white/10 hover:border-emerald-500/50 text-white transition-all transform hover:-translate-x-2 active:scale-95 group shadow-lg z-20">
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:text-emerald-400 transition-colors" />
            </button>
            <div className="custom-pagination flex items-center justify-center gap-2 !w-auto"></div>
            <button className="custom-next p-3 md:p-4 rounded-full bg-zinc-900/80 hover:bg-emerald-500/20 backdrop-blur-2xl border border-white/10 hover:border-emerald-500/50 text-white transition-all transform hover:translate-x-2 active:scale-95 group shadow-lg z-20">
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:text-emerald-400 transition-colors" />
            </button>
          </div>
        </div>
      </div>

      {/* Video Modal Overlay */}
      <AnimatePresence>
        {modalVideoId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12 bg-black/90 backdrop-blur-xl"
            onClick={() => setModalVideoId(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden bg-zinc-950 shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setModalVideoId(null)}
                className="absolute top-4 right-4 z-50 p-2.5 bg-black/50 hover:bg-emerald-500/80 text-white rounded-full backdrop-blur-md transition-colors transform hover:scale-110"
              >
                <X className="w-5 h-5 md:w-6 md:h-6" />
              </button>
              
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/c7nRTF2SowQ?autoplay=1&mute=0&loop=1&playlist=c7nRTF2SowQ&modestbranding=1`}
                title="Trailer Player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Carousel;
