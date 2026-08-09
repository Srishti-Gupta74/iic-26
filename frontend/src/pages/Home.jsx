import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import LiveTicker from '../components/LiveTicker';
import ObjectivesSection from '../components/ObjectivesSection';
import TechStackSection from '../components/TechStackSection';
import ModelMetrics from '../components/ModelMetrics';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
    >
      <HeroSection />
      <LiveTicker />
      <ObjectivesSection />
      <TechStackSection />
      <ModelMetrics />
    </motion.div>
  );
}
