
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How accurate are PlayerProps' stock predictions?",
      answer: "Our AI-powered platform maintains a 94% historical accuracy rate across all predictions. We continuously update our algorithms to adapt to changing market conditions."
    },
    {
      question: "Is PlayerProps suitable for beginners?",
      answer: "Absolutely! We provide clear, easy-to-understand predictions with confidence scores. Our platform includes educational resources to help beginners make informed decisions."
    },
    {
      question: "How much does PlayerProps cost?",
      answer: "Start with our 14-day free trial. After that, choose from our monthly or annual plans. Contact us for detailed pricing information tailored to your investment goals."
    },
    {
      question: "What markets does PlayerProps cover?",
      answer: "We cover major U.S. stock exchanges (NYSE, NASDAQ), ETFs, and major indices. We're continuously expanding to include international markets and cryptocurrencies."
    },
    {
      question: "How does PlayerProps differ from other services?",
      answer: "We combine advanced AI/ML algorithms with validation from experienced analysts. We provide real-time predictions, customizable alerts, and transparent performance metrics."
    },
    {
      question: "Is my financial information secure?",
      answer: "Security is our top priority. We use bank-level encryption (256-bit SSL). We never store trading credentials or access your brokerage accounts directly."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-4 bg-black border-y border-neutral-900">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-cyan-500 rounded-full mb-6">
            <HelpCircle className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400 font-bold uppercase">Help Center</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
            Frequently Asked <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">Questions</span>
          </h2>
          <p className="text-xl text-gray-400">
            Everything you need to know about PlayerProps
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`bg-neutral-900 border ${openIndex === index ? 'border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.15)]' : 'border-neutral-800'} rounded-2xl overflow-hidden transition-all duration-300`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-neutral-800 transition-colors duration-300"
              >
                <span className={`text-lg font-bold pr-8 ${openIndex === index ? 'text-cyan-400' : 'text-white'}`}>
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className={`w-6 h-6 ${openIndex === index ? 'text-cyan-400' : 'text-gray-500'}`} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6 text-gray-300 leading-relaxed border-t border-neutral-800 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <Button
            onClick={() => {
              const element = document.getElementById('lead-capture');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-8 py-3 rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all duration-300 transform hover:scale-105 border border-cyan-400"
          >
            CONTACT US
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
