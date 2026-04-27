"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import CountUp from "react-countup";
import Image from "next/image";

export default function TheScale() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const stats = [
    { value: 105, suffix: "M+", label: "Annual Visitors" },
    { value: 1200, suffix: "+", label: "Retail Outlets" },
    { value: 200, suffix: "+", label: "Luxury Brands" },
  ];

  return (
    <section id="scale" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-24">
      {/* Abstract Particle Background */}
      <motion.div 
        animate={{ 
          scale: [1, 1.05, 1],
          x: [0, -20, 0],
          y: [0, 10, 0]
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="absolute inset-0 z-0 w-[110%] h-[110%] -left-[5%] -top-[5%]"
      >
        <Image 
          src="/images/particle_ai.png"
          alt="Abstract Background"
          fill
          className="object-cover object-center opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-black/80 mix-blend-multiply" />
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="font-serif text-5xl md:text-7xl font-light text-white mb-6">
            Scale <span className="italic text-gold">Beyond</span> Measure.
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg uppercase tracking-widest">
            A global platform for unprecedented reach.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center flex flex-col items-center"
            >
              <div className="font-serif text-6xl md:text-8xl text-gold-light font-light mb-4 flex items-baseline">
                {isInView ? (
                  <CountUp end={stat.value} duration={2.5} separator="," />
                ) : (
                  "0"
                )}
                <span className="text-4xl md:text-6xl">{stat.suffix}</span>
              </div>
              <p className="text-white/80 uppercase tracking-[0.2em] text-sm font-medium">
                {stat.label}
              </p>
              <div className="w-12 h-[1px] bg-gold/30 mt-6" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
