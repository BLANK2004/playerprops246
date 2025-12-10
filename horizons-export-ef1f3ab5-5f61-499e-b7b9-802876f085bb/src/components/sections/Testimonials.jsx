
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Professional Day Trader",
      content: "PlayerProps has completely transformed my trading strategy. The AI predictions are incredibly accurate, and I've seen a 40% increase in my portfolio since joining.",
      rating: 5,
      avatar: "Professional female trader in modern office"
    },
    {
      name: "Michael Chen",
      role: "Investment Manager",
      content: "As someone managing multiple portfolios, PlayerProps saves me countless hours of research. The real-time insights are invaluable for making quick, informed decisions.",
      rating: 5,
      avatar: "Asian investment manager reviewing charts"
    },
    {
      name: "Emily Rodriguez",
      role: "Beginner Investor",
      content: "I was nervous about investing, but PlayerProps made it so easy to understand. The platform guided me through every step, and I'm already seeing positive returns!",
      rating: 5,
      avatar: "Young woman learning about investing"
    },
    {
      name: "David Thompson",
      role: "Retired Financial Analyst",
      content: "With 30 years in finance, I'm impressed by PlayerProps' accuracy. It combines everything I know about markets with cutting-edge AI. Absolutely brilliant.",
      rating: 5,
      avatar: "Senior financial professional at desk"
    },
    {
      name: "Lisa Park",
      role: "Tech Entrepreneur",
      content: "The technology behind PlayerProps is next-level. It's like having a team of analysts working 24/7. My tech stock picks have never been more profitable.",
      rating: 5,
      avatar: "Tech entrepreneur in startup office"
    },
    {
      name: "James Wilson",
      role: "Swing Trader",
      content: "I've tried many prediction services, but none come close to PlayerProps. The confidence scores and risk assessments help me make smarter trades every single day.",
      rating: 5,
      avatar: "Male trader analyzing stock charts"
    }
  ];

  return (
    <section id="testimonials" className="py-20 px-4 bg-gradient-to-b from-blue-900/10 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our <span className="text-green-400">Clients Say</span>
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Join thousands of satisfied investors who trust PlayerProps for their investment decisions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                z: 40
              }}
              className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-8 shadow-2xl hover:shadow-green-500/20 transition-all duration-300 relative"
              style={{
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-green-500/10" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white font-bold text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{testimonial.name}</h3>
                  <p className="text-blue-300 text-sm">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-green-400 text-green-400" />
                ))}
              </div>

              <p className="text-blue-100 leading-relaxed italic">"{testimonial.content}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
