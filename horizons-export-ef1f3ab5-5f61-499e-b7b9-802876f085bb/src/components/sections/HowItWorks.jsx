
import React from 'react';
import { motion } from 'framer-motion';
import { Database, Cpu, TrendingUp } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: Database,
      title: "Data Collection",
      description: "Our AI continuously analyzes real-time market data, news sentiment, social media trends, and historical patterns.",
      color: "green"
    },
    {
      number: "02",
      icon: Cpu,
      title: "AI Processing",
      description: "Advanced machine learning algorithms process millions of data points to identify patterns and correlations.",
      color: "cyan"
    },
    {
      number: "03",
      icon: TrendingUp,
      title: "Actionable Insights",
      description: "Receive clear, easy-to-understand predictions with confidence scores delivered directly to your dashboard.",
      color: "fuchsia"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
            How It <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">Works</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Our three-step process transforms complex market data into simple, profitable insights.
          </p>
        </motion.div>

        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, index) => {
              // Dynamic color classes based on step color
              let borderClass = step.color === 'green' ? 'border-green-500/30' : step.color === 'cyan' ? 'border-cyan-500/30' : 'border-fuchsia-500/30';
              let textClass = step.color === 'green' ? 'text-green-400' : step.color === 'cyan' ? 'text-cyan-400' : 'text-fuchsia-400';
              let bgClass = step.color === 'green' ? 'bg-green-500/10' : step.color === 'cyan' ? 'bg-cyan-500/10' : 'bg-fuchsia-500/10';
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="relative h-full"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className={`bg-neutral-900 border ${borderClass} rounded-3xl p-8 text-center shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] transition-all duration-300 h-full flex flex-col`}
                  >
                    {/* Step number */}
                    <div className={`text-6xl font-black ${textClass} opacity-20 mb-4`}>
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className={`${bgClass} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 border ${borderClass}`}>
                      <step.icon className={`w-10 h-10 ${textClass}`} />
                    </div>

                    <h3 className={`text-2xl font-bold mb-4 ${textClass} uppercase tracking-wider`}>{step.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{step.description}</p>
                  </motion.div>

                  {/* Connector arrow for desktop */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <motion.div
                        animate={{ x: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="text-white/50"
                      >
                         <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                          <path d="M12 8L20 16L12 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </motion.div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
