import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const AnimatedCounter = ({ value, isDecimal, suffix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseFloat(value);
      const duration = 2000;
      const incrementTime = 30;
      const steps = duration / incrementTime;
      const increment = end / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {isDecimal ? count.toFixed(3).replace(/\.?0+$/, '') : count.toFixed(1).replace(/\.0$/, '')}{suffix}
    </span>
  );
};

export default function ModelMetrics() {
  const metrics = [
    { label: "R² Score", value: 0.923, isDecimal: true, suffix: "" },
    { label: "RMSE", value: 12.45, isDecimal: true, suffix: "" },
    { label: "MAE", value: 8.76, isDecimal: true, suffix: "" },
    { label: "Accuracy", value: 94.2, isDecimal: true, suffix: "%" }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-500">
            Model Performance
          </h2>
          <p className="mt-4 text-slate-600">Cross-validated metrics for our CNN-LSTM architecture</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-8 text-center shadow-lg shadow-slate-200/40 border border-slate-100 border-t-4 border-t-violet-500 flex flex-col justify-center min-h-[160px]"
            >
              <div className={`text-4xl md:text-5xl font-black mb-2 ${metric.label === 'Accuracy' ? 'text-cyan-500' : 'text-slate-800'}`}>
                <AnimatedCounter 
                  value={metric.value} 
                  isDecimal={metric.isDecimal} 
                  suffix={metric.suffix} 
                />
              </div>
              <div className="text-sm font-bold text-slate-500 uppercase tracking-wide">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
