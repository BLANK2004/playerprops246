
import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Hero from '@/components/sections/Hero';
import LeadCapture from '@/components/sections/LeadCapture';
import Footer from '@/components/sections/Footer';

function App() {
  return (
    <>
      <Helmet>
        <title>PlayerProps - Advanced Stock Prediction Service | Data-Driven Investment Insights</title>
        <meta name="description" content="PlayerProps provides cutting-edge stock prediction analysis using advanced algorithms and data science. Make informed investment decisions with our AI-powered insights and proven track record." />
      </Helmet>
      {/* Global black background for the neon theme */}
      <div className="min-h-screen bg-black text-white selection:bg-green-500 selection:text-black">
        <Hero />
        <LeadCapture />
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;
