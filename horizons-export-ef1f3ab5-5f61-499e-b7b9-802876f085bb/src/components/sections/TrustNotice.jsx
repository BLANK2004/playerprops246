
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Award } from 'lucide-react';

const TrustNotice = () => {
  return (
    <section className="py-16 px-4 bg-neutral-900/50 border-y border-neutral-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-white">Trusted by Investors Worldwide</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our platform combines cutting-edge technology with proven financial analysis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: ShieldCheck,
              title: "SEC Compliant",
              description: "Fully compliant with financial regulations",
              color: "text-green-400",
              border: "border-green-500/30"
            },
            {
              icon: Lock,
              title: "Your Data is Safe",
              description: "Enterprise-grade encryption protects you",
              color: "text-cyan-400",
              border: "border-cyan-500/30"
            },
            {
              icon: Award,
              title: "Award-Winning",
              description: "Recognized by leading financial orgs",
              color: "text-fuchsia-400",
              border: "border-fuchsia-500/30"
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className={`bg-black border ${item.border} rounded-2xl p-8 text-center shadow-lg hover:shadow-green-500/10 transition-all duration-300`}
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border ${item.border} bg-neutral-900`}>
                <item.icon className={`w-8 h-8 ${item.color}`} />
              </div>
              <h3 className={`text-xl font-bold mb-2 ${item.color}`}>{item.title}</h3>
              <p className="text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustNotice;
