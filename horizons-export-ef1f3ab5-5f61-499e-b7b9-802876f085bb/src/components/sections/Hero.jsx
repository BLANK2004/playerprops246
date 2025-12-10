import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
const Hero = () => {
  const {
    toast
  } = useToast();
  const scrollToSection = id => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20 bg-black">
      {/* Animated background elements - Neon */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div className="absolute top-20 left-10 w-72 h-72 bg-green-500/20 rounded-full blur-[100px]" animate={{
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.5, 0.3]
      }} transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }} />
        <motion.div className="absolute bottom-20 right-10 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-[120px]" animate={{
        scale: [1.2, 1, 1.2],
        opacity: [0.2, 0.4, 0.2]
      }} transition={{
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut"
      }} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,127,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,127,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <motion.div initial={{
        opacity: 0,
        y: -30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8
      }} className="mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-black border border-green-400 rounded-full mb-8 shadow-[0_0_15px_rgba(74,222,128,0.5)]">
            <Zap className="w-4 h-4 text-green-400 fill-green-400 animate-pulse" />
            <span className="text-sm text-green-400 font-bold tracking-widest uppercase">PlayerProps</span>
          </div>
        </motion.div>

        <motion.h1 initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="text-5xl md:text-7xl font-extrabold mb-8 text-white tracking-tight">
          Win at sports trading by doing the <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-cyan-400 to-green-400 animate-gradient-x drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]">exact opposite</span> of what 99% of gamblers do!
        </motion.h1>

        <motion.p initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.4
      }} className="text-xl md:text-2xl text-cyan-100 mb-12 max-w-3xl mx-auto font-light">
          Join thousands of investors using PlayerProps' advanced algorithms to make data-driven investment decisions with <span className="text-green-400 font-bold">confidence</span>.
        </motion.p>

        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.6
      }} className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <Button onClick={() => scrollToSection('lead-capture')} className="bg-green-500 hover:bg-green-400 text-black font-extrabold px-10 py-7 text-xl rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.6)] hover:shadow-[0_0_40px_rgba(34,197,94,0.8)] transition-all duration-300 transform hover:scale-105 border-2 border-green-400">
            <TrendingUp className="w-6 h-6 mr-2" />
            START FREE TRIAL
          </Button>
        </motion.div>

        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 1,
        delay: 0.8
      }} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[{
          icon: TrendingUp,
          text: "94% Accuracy Rate",
          color: "text-green-400",
          border: "border-green-500/30",
          shadow: "shadow-green-500/20"
        }, {
          icon: Shield,
          text: "Bank-Level Security",
          color: "text-cyan-400",
          border: "border-cyan-500/30",
          shadow: "shadow-cyan-500/20"
        }, {
          icon: Zap,
          text: "Real-Time Insights",
          color: "text-fuchsia-400",
          border: "border-fuchsia-500/30",
          shadow: "shadow-fuchsia-500/20"
        }].map((item, index) => <motion.div key={index} whileHover={{
          scale: 1.05,
          y: -5
        }} className={`bg-neutral-900/80 backdrop-blur-md border ${item.border} rounded-2xl p-6 shadow-lg ${item.shadow} hover:border-white/50 transition-all duration-300`}>
              <item.icon className={`w-8 h-8 mb-3 mx-auto ${item.color} drop-shadow-[0_0_10px_currentColor]`} />
              <p className={`font-bold tracking-wide ${item.color}`}>{item.text}</p>
            </motion.div>)}
        </motion.div>
      </div>
    </section>;
};
export default Hero;