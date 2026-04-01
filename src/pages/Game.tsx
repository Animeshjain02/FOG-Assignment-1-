import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Crosshair, Map, ShieldAlert, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import { games } from '../lib/games';

const GamePage = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const game = games.find((g) => g.id === gameId);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  if (!game) return null;

  return (
    <div className="min-h-screen bg-zinc-950 w-full relative overflow-hidden flex flex-col items-center justify-center font-sans tracking-wide">
      {/* Retro/Hardcore Scanlines overlay */}
      <div className="absolute inset-0 pointer-events-none z-50 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSJub25lIiAvPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSIxIiBmaWxsPSJyZ2JhKDAsMCwwLDAuMTMpIiAvPgo8L3N2Zz4=')] opacity-60 mix-blend-overlay"></div>

      {/* Top UI Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50 bg-gradient-to-b from-zinc-950 via-zinc-950/60 to-transparent"
      >
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-3 text-zinc-400 hover:text-white transition-all hover:-translate-x-1 px-4 py-2"
        >
          <ChevronLeft className="w-5 h-5 text-emerald-500" />
          <span className="font-black text-[10px] md:text-xs uppercase tracking-[0.25em]">Abort Mission</span>
        </button>
        <div className="flex items-center gap-4 bg-zinc-950/80 px-4 py-2.5 rounded-sm border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.15)] backdrop-blur-md">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
          <span className="text-emerald-400 font-black tracking-[0.15em] text-[10px] uppercase">
            Uplink Active
          </span>
        </div>
      </motion.div>

      {/* Loading Sequence */}
      {loading ? (
        <div className="flex flex-col items-center justify-center gap-8 z-10 w-full h-full relative">
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="w-32 h-32 border-2 border-zinc-900 rounded-full flex items-center justify-center relative shadow-[0_0_50px_rgba(16,185,129,0.1)]"
          >
            <div className="w-32 h-32 border-[3px] border-emerald-500/10 border-t-emerald-500 rounded-full absolute" />
            <div className="w-24 h-24 border border-zinc-800 border-b-cyan-500 rounded-full absolute animate-spin-reverse" style={{ animationDirection: 'reverse', animationDuration: '3s' }} />
            <Crosshair className="w-10 h-10 text-emerald-500/70" />
          </motion.div>
          <div className="overflow-hidden flex flex-col items-center gap-2">
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-emerald-400 tracking-[0.35em] font-black text-sm uppercase drop-shadow-[0_0_10px_rgba(52,211,153,0.8)]"
            >
              ESTABLISHING NEURAL LINK
            </motion.p>
            <motion.div 
              initial={{ width: 0 }} 
              animate={{ width: "100%" }} 
              transition={{ duration: 1.8, ease: "easeInOut" }} 
              className="h-0.5 bg-gradient-to-r from-emerald-500/0 via-emerald-400 to-emerald-500/0 mt-2" 
            />
          </div>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="w-full h-full absolute inset-0 bg-black pointer-events-none overflow-hidden"
        >
          {/* Intense Cinematic Trailer Iframe */}
          <iframe
            className="w-[130vw] h-[130vh] max-w-none max-h-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.85] mix-blend-screen contrast-125 saturate-[1.1]"
            src="https://www.youtube.com/embed/c7nRTF2SowQ?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&playlist=c7nRTF2SowQ&modestbranding=1&playsinline=1&iv_load_policy=3"
            title="War Game Background"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent"></div>

          {/* Bottom Info HUD */}
          <div className="absolute bottom-0 left-0 w-full min-h-[45vh] flex items-end p-6 md:p-16 z-30 pointer-events-auto">
             <div className="max-w-4xl w-full">
               <motion.div
                 initial={{ opacity: 0, x: -80, skewX: -10 }}
                 animate={{ opacity: 1, x: 0, skewX: 0 }}
                 transition={{ delay: 0.3, duration: 0.9, type: "spring", bounce: 0.4 }}
               >
                 <div className="flex gap-4 items-center pl-1 mb-6">
                   <div className="w-12 h-1 bg-emerald-500 rounded-full"></div>
                   <span className="text-emerald-400 text-xs font-black tracking-[0.25em] uppercase border border-emerald-500/20 px-3 py-1 bg-emerald-500/5 rounded-sm">
                     {game.genre}
                   </span>
                 </div>
                 <h2 className="text-5xl md:text-8xl font-black text-white mb-6 uppercase tracking-[-0.03em] drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] leading-[0.9]">
                   {game.title}
                 </h2>
               </motion.div>

               <motion.div
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.6, duration: 0.8 }}
                 className="flex flex-wrap gap-x-10 gap-y-4 mb-10 text-zinc-100 text-sm md:text-base font-bold tracking-widest uppercase bg-zinc-950/60 p-5 rounded-lg border border-white/10 backdrop-blur-xl w-fit"
               >
                  <div className="flex items-center gap-3">
                    <Map className="w-5 h-5 text-emerald-500 opacity-80" />
                    <span>Sector Alpha 7</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="w-5 h-5 text-cyan-500 opacity-80" />
                    <span>Combat Zone</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Cpu className="w-5 h-5 text-purple-400 opacity-80" />
                    <span>18ms Ping Server</span>
                  </div>
               </motion.div>
               
               <motion.button 
                 initial={{ opacity: 0, y: 40 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.8, duration: 0.6, type: "spring" }}
                 whileHover={{ scale: 1.03, boxShadow: '0px 0px 40px rgba(16,185,129,0.5)' }}
                 whileTap={{ scale: 0.96 }}
                 onClick={() => alert(`Starting deployment to ${game.title} servers! Locking and loading...`)}
                 className="px-12 py-5 bg-white text-zinc-950 text-sm md:text-base uppercase tracking-[0.25em] font-black rounded border-2 border-transparent hover:border-emerald-200 transition-all duration-300 w-full md:w-auto relative group overflow-hidden"
               >
                 <span className="relative z-10 flex items-center justify-center gap-3">
                    <Crosshair className="w-5 h-5" />
                    Deploy to Battlefield
                 </span>
                 <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                 {/* Shimmer sweep effect */}
                 <div className="absolute inset-0 -translate-x-[150%] animate-[shimmer_2s_infinite] group-hover:block hidden bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg]"></div>
               </motion.button>
             </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GamePage;
