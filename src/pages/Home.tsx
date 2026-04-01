import { motion } from 'framer-motion';
import { Bell, Search, UserCircle, Coins } from 'lucide-react';
import Carousel from '../components/Carousel';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-hidden relative font-sans">
      {/* Animated Glowing Orbs Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -100, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] bg-emerald-900/30 blur-[130px] rounded-full mix-blend-screen"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, 100, 0], scale: [1, 1.5, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[40%] -right-[10%] w-[50vw] h-[50vw] bg-cyan-900/20 blur-[140px] rounded-full mix-blend-screen"
        />
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, 50, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-[20%] left-[20%] w-[70vw] h-[70vw] bg-purple-900/20 blur-[150px] rounded-full mix-blend-screen"
        />
      </div>

      {/* Geometric Sub-Grid Overlay */}
      <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-[0.06] z-0 pointer-events-none mix-blend-overlay"></div>

      {/* Sleek Glassmorphic Top Navbar */}
      <nav className="fixed top-0 left-0 w-full px-6 md:px-12 py-8 flex justify-between items-center z-50">
        <motion.div 
          initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center gap-4 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 p-[2px] shadow-[0_0_20px_rgba(52,211,153,0.3)] group-hover:shadow-[0_0_30px_rgba(52,211,153,0.6)] transition-all duration-300">
            <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center">
              <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 text-lg">NX</span>
            </div>
          </div>
          <span className="font-black text-2xl tracking-[0.2em] uppercase hidden md:block text-white group-hover:text-emerald-400 transition-colors">
            Nexus<span className="text-zinc-600 font-light tracking-wide">Hub</span>
          </span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="hidden lg:flex flex-1 max-w-xl mx-12 relative group"
        >
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-emerald-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Search games, players, tournaments..." 
            className="w-full bg-white/5 border border-white/10 rounded-full py-3.5 pl-14 pr-6 text-sm font-bold tracking-wide text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:bg-white/10 focus:shadow-[0_0_30px_rgba(52,211,153,0.1)] transition-all backdrop-blur-xl"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex items-center gap-6 md:gap-8"
        >
          <div className="hidden sm:flex items-center gap-3 bg-zinc-900/60 border border-white/5 hover:border-amber-500/30 px-5 py-2.5 rounded-full backdrop-blur-xl transition-all cursor-pointer shadow-inner">
            <Coins className="w-5 h-5 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
            <span className="font-black text-sm tracking-widest text-zinc-100">24,500</span>
          </div>
          
          <button className="relative p-2 text-zinc-400 hover:text-white transition-colors transform hover:scale-110 active:scale-95">
            <Bell className="w-6 h-6 md:w-7 md:h-7" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse border-2 border-[#030712] shadow-[0_0_10px_rgba(52,211,153,0.8)]"></span>
          </button>
          
          <div className="flex items-center gap-4 cursor-pointer group">
            <div className="text-right hidden md:block">
              <p className="text-sm font-black text-white group-hover:text-emerald-400 transition-colors tracking-wide">Commander</p>
              <p className="text-[10px] font-black tracking-[0.2em] text-cyan-400 uppercase drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">Level 84</p>
            </div>
            <div className="relative transform group-hover:scale-105 transition-all">
              <UserCircle className="w-10 h-10 md:w-12 md:h-12 text-zinc-500 group-hover:text-white transition-colors drop-shadow-md" />
              <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-emerald-500 border-[3px] border-[#030712] rounded-full shadow-[0_0_8px_rgba(16,185,129,0.9)]"></div>
            </div>
          </div>
        </motion.div>
      </nav>

      {/* Side HUD Decor (Left) */}
      <div className="fixed left-6 bottom-32 z-20 flex flex-col gap-6 opacity-0 md:opacity-30 lg:opacity-50">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-4 group cursor-help">
            <div className="w-1.5 h-10 bg-zinc-800 rounded-full overflow-hidden">
               <motion.div animate={{ height: ["0%", "100%", "0%"] }} transition={{ duration: 2 + i, repeat: Infinity }} className="w-full bg-emerald-500" />
            </div>
            <div className="text-[10px] font-black tracking-widest uppercase text-zinc-500 group-hover:text-emerald-400 transition-colors">
               SYS_LINK_0{i}
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 w-full h-full flex flex-col justify-center items-center pt-24 md:pt-32 pb-40">
        <Carousel />
      </main>

      {/* Pro Tier Footer */}
      <footer className="fixed bottom-0 left-0 w-full z-40 bg-zinc-950/40 backdrop-blur-3xl border-t border-white/5 py-6 px-12">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-8 text-zinc-500 text-[10px] font-black tracking-[0.25em] uppercase">
            <a href="#" className="hover:text-emerald-400 transition-colors">Terminals</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Protocols</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Servers</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Support</a>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[9px] font-black text-zinc-600 tracking-widest uppercase">Global Traffic</span>
              <span className="text-sm font-black text-emerald-400">1,248,322 <span className="text-zinc-600">REQ/S</span></span>
            </div>
            <div className="h-8 w-[1px] bg-white/10" />
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
              <span className="text-[10px] font-black tracking-widest text-zinc-300 uppercase">System Online</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Subtle fade overlay at the bottom so the carousel cards blend smoothly */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#030712] via-[#030712]/80 to-transparent pointer-events-none z-20"></div>
    </div>
  );
};

export default Home;
