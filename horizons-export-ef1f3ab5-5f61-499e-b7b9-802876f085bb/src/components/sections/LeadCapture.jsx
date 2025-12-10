
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, User, Send, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const LeadCapture = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields (Name, Email, Phone).",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const formattedPhone = formData.phone.startsWith('+91') ? formData.phone : `+91 ${formData.phone}`;

      const mailtoLink = `mailto:playerprops246@gmail.com?subject=PlayerProps Inquiry from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formattedPhone}\n\nMessage:\n${formData.message || 'No message provided'}`
      )}`;

      window.location.href = mailtoLink;

      toast({
        title: "Success!",
        description: "Your email client will open shortly. Thank you for your interest!",
      });

      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="lead-capture" className="py-20 px-4 bg-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
            Start Your <span className="text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]">Free Trial</span> Today
          </h2>
          <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
            Join thousands of investors already using PlayerProps to make smarter, more profitable trades.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-neutral-900 border-2 border-green-500/30 rounded-3xl p-8 md:p-12 shadow-[0_0_50px_rgba(34,197,94,0.1)] relative overflow-hidden"
        >
          {/* Decorative border glow */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50" />

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative group">
                <label htmlFor="name" className="block text-sm font-bold mb-2 text-green-400 uppercase tracking-wider">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-500/70 group-focus-within:text-green-400 transition-colors" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-neutral-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-neutral-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all duration-300 shadow-inner"
                    placeholder="JOHN DOE"
                  />
                </div>
              </div>

              <div className="relative group">
                <label htmlFor="email" className="block text-sm font-bold mb-2 text-green-400 uppercase tracking-wider">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-500/70 group-focus-within:text-green-400 transition-colors" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-neutral-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-neutral-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all duration-300 shadow-inner"
                    placeholder="JOHN@EXAMPLE.COM"
                  />
                </div>
              </div>
            </div>

            <div className="relative group">
              <label htmlFor="phone" className="block text-sm font-bold mb-2 text-green-400 uppercase tracking-wider">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-500/70 group-focus-within:text-green-400 transition-colors" />
                <div className="absolute left-12 top-1/2 transform -translate-y-1/2 text-green-500 font-bold border-r border-neutral-700 pr-2 mr-2 select-none">
                  +91
                </div>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border border-neutral-700 rounded-xl py-4 pl-24 pr-4 text-white placeholder-neutral-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all duration-300 shadow-inner"
                  placeholder="98765 43210"
                />
              </div>
            </div>

            <div className="relative group">
              <label htmlFor="message" className="block text-sm font-bold mb-2 text-green-400 uppercase tracking-wider">
                Message (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full bg-black border border-neutral-700 rounded-xl py-4 px-4 text-white placeholder-neutral-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all duration-300 resize-none shadow-inner"
                placeholder="TELL US ABOUT YOUR GOALS..."
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 hover:bg-green-500 text-black py-7 rounded-xl text-xl font-extrabold shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all duration-300 transform hover:-translate-y-1 uppercase tracking-widest border border-green-400 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Send className="w-5 h-5" />
                  </motion.div>
                  TRANSMITTING...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send className="w-5 h-5" />
                  START FREE TRIAL
                </span>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default LeadCapture;
