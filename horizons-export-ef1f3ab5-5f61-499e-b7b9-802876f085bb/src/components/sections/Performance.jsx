
import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Target, Users, DollarSign } from 'lucide-react';

const Performance = () => {
  const stats = [
    {
      icon: Target,
      value: "94%",
      label: "Prediction Accuracy",
      description: "Historical accuracy rate",
      color: "green"
    },
    {
      icon: TrendingUp,
      value: "+127%",
      label: "Portfolio Growth",
      description: "Year-over-year growth",
      color: "cyan"
    },
    {
      icon: Users,
      value: "50K+",
      label: "Active Investors",
      description: "Growing community",
      color: "fuchsia"
    },
    {
      icon: DollarSign,
      value: "$2.4B+",
      label: "Assets Tracked",
      description: "Total value on platform",
      color: "green"
    }
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-black">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-40 left-1/2 transform -translate-x-1/2 w-[800px] h-[400px] bg-green-500/10 rounded-full blur-[100px]"
          animate={{
            scale: [1, 1.2, 1],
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
            Performance <span className="text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]">Snapshot</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real numbers. Real results. Verified data.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
             let colorClass = stat.color === 'green' ? 'text-green-400' : stat.color === 'cyan' ? 'text-cyan-400' : 'text-fuchsia-400';
             let borderClass = stat.color === 'green' ? 'border-green-500/30' : stat.color === 'cyan' ? 'border-cyan-500/30' : 'border-fuchsia-500/30';
             let shadowClass = stat.color === 'green' ? 'shadow-green-500/20' : stat.color === 'cyan' ? 'shadow-cyan-500/20' : 'shadow-fuchsia-500/20';
             
             return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`bg-neutral-900 border ${borderClass} rounded-2xl p-8 text-center shadow-lg ${shadowClass} hover:border-white/20 transition-all duration-300`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-neutral-800 border ${borderClass}`}>
                  <stat.icon className={`w-8 h-8 ${colorClass}`} />
                </div>
                
                <motion.div
                  initial={{ scale: 1 }}
                  whileInView={{ scale: [1, 1.1, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  className={`text-5xl font-black mb-2 ${colorClass} drop-shadow-[0_0_5px_currentColor]`}
                >
                  {stat.value}
                </motion.div>
                
                <h3 className="text-xl font-bold mb-2 text-white">{stat.label}</h3>
                <p className="text-gray-500 text-sm">{stat.description}</p>
              </motion.div>
             );
          })}
        </div>
      </div>
    </section>
  );
};

export default Performance;
