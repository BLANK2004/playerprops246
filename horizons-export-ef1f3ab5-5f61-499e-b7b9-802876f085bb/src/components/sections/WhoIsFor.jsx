
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Rocket, PiggyBank } from 'lucide-react';

const WhoIsFor = () => {
  const audiences = [
    {
      icon: Briefcase,
      title: "Professional Traders",
      description: "Enhance your trading strategy with AI-powered insights.",
      color: "green"
    },
    {
      icon: GraduationCap,
      title: "Beginner Investors",
      description: "Start your investment journey with confidence.",
      color: "cyan"
    },
    {
      icon: Rocket,
      title: "Day Traders",
      description: "Stay ahead of market movements with real-time alerts.",
      color: "fuchsia"
    },
    {
      icon: PiggyBank,
      title: "Long-Term Investors",
      description: "Build wealth strategically with data-driven portfolio recommendations.",
      color: "green"
    }
  ];

  return (
    <section className="py-20 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
            Who Is <span className="text-fuchsia-400 drop-shadow-[0_0_10px_rgba(232,121,249,0.5)]">PlayerProps</span> For?
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            PlayerProps adapts to your investment style and goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {audiences.map((audience, index) => {
             let colorClass = audience.color === 'green' ? 'text-green-400' : audience.color === 'cyan' ? 'text-cyan-400' : 'text-fuchsia-400';
             let borderClass = audience.color === 'green' ? 'border-green-500/30' : audience.color === 'cyan' ? 'border-cyan-500/30' : 'border-fuchsia-500/30';

             return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className={`bg-neutral-900 border ${borderClass} rounded-3xl p-8 shadow-2xl hover:shadow-white/5 transition-all duration-300`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0 border ${borderClass} bg-black`}>
                    <audience.icon className={`w-7 h-7 ${colorClass}`} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-white">{audience.title}</h3>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed">{audience.description}</p>
              </motion.div>
             );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhoIsFor;
