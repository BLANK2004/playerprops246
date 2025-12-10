
import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Mail, Shield, Info } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-green-500/20 pt-16 pb-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-green-500/10 border border-green-500 w-10 h-10 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
              <span className="text-2xl font-bold text-white tracking-widest uppercase">PlayerProps</span>
            </div>
            
            <div className="flex items-center gap-2 mt-4">
              <Mail className="w-4 h-4 text-green-400" />
              <a href="mailto:playerprops246@gmail.com" className="text-gray-300 hover:text-green-400 transition-colors duration-300 font-medium hover:shadow-[0_0_10px_rgba(34,197,94,0.3)]">
                playerprops246@gmail.com
              </a>
            </div>
          </div>

          {/* Trust & Security */}
          <div>
            <span className="text-lg font-bold mb-4 block text-green-400 uppercase tracking-wide">Trust & Security</span>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Shield className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0 drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
                <p className="text-gray-400 text-sm">256-bit SSL encryption</p>
              </div>
              <div className="flex items-start gap-2">
                <Shield className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0 drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
                <p className="text-gray-400 text-sm">Secure platform</p>
              </div>
              <div className="flex items-start gap-2">
                <Shield className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0 drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
                <p className="text-gray-400 text-sm">Your data never shared</p>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 mb-8 text-center"
        >
          <div className="flex flex-col items-center gap-3">
            <Info className="w-6 h-6 text-green-400 mb-1" />
            <p className="text-gray-500 text-xs leading-relaxed max-w-3xl mx-auto uppercase tracking-wide">
              This channel is for entertainment purpose only not for any illegal activities, all predictions are based on knowledge and opinions
            </p>
          </div>
        </motion.div>

        {/* Legal Links */}
        <div className="border-t border-neutral-900 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 uppercase tracking-wider">
            <p>© {currentYear} PlayerProps. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-green-400 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-green-400 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-green-400 transition-colors duration-300">Disclaimer</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
