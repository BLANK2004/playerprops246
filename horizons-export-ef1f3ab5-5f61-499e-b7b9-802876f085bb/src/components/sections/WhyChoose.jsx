
import React from 'react';
import { motion } from 'framer-motion';
import { Brain, LineChart, Clock, Users, BarChart3, Sparkles } from 'lucide-react';

const WhyChoose = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning algorithms identify profitable opportunities.",
      color: "text-cyan-400",
      border: "border-cyan-500/40"
    },
    {
      icon: LineChart,
      title: "Real-Time Predictions",
      description: "Instant stock predictions updated every minute based on live market data.",
      color: "text-green-400",
      border: "border-green-500/40"
    },
    {
      icon: Clock,
      title: "Time-Saving Automation",
      description: "Stop researching. Our platform delivers actionable insights in seconds.",
      color: "text-fuchsia-400",
      border: "border-fuchsia-500/40"
    },
    {
      icon: Users,
      title: "Expert-Backed Insights",
      description: "Predictions validated by experienced traders and financial analysts.",
      color: "text-green-400",
      border: "border-green-500/40"
    },
    {
      icon: BarChart3,
      title: "Proven Track Record",
      description: "94% historical accuracy rate with transparent performance metrics.",
      color: "text-cyan-400",
      border: "border-cyan-500/40"
    },
    {
      icon: Sparkles,
      title: "Customizable Alerts",
      description: "Set personalized alerts for your watchlist.",
      color: "text-fuchsia-400",
      border: "border-fuchsia-500/40"
    }
  ];

  return (
    <section id="why-choose" className="py-20 px-4 bg-black relative overflow-hidden">
       <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-40 right-20 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-[100px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 12,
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
            Why Choose <span className="text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]">PlayerProps?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Unfair advantage in the market.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`group bg-neutral-900 border ${feature.border} rounded-2xl p-8 shadow-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg bg-black border ${feature.border} group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className={`text-2xl font-bold mb-3 text-white`}>{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
