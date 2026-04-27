"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const attractions = [
  { id: "aquarium", name: "Dubai Aquarium", img: "/images/dubai_aquarium_1776750066619.png" },
  { id: "icerink", name: "Dubai Ice Rink", img: "/images/particle_abstract_1776749784450.png" }, // using abstract as placeholder
  { id: "cinemas", name: "Reel Cinemas", img: "/images/dubai_mall_drone_1776749622294.png" }, // using drone as placeholder
  { id: "vrpark", name: "VR Park", img: "/images/burj_fountain_1776750029708.png" }, // using fountain as placeholder
];

export default function Entertainment() {
  const [activeImg, setActiveImg] = useState(attractions[0].img);

  return (
    <section id="entertainment" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Dynamic Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeImg}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <Image 
            src={activeImg} 
            alt="Entertainment" 
            fill 
            className="object-cover object-center" 
            priority
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Grid Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4">04 // Beyond Retail</p>
          <h2 className="font-serif text-5xl md:text-7xl font-light text-white mb-6">
            World-Class <span className="italic">Entertainment.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
          {attractions.map((item) => (
            <div 
              key={item.id}
              onMouseEnter={() => setActiveImg(item.img)}
              className="group relative h-[250px] border border-white/5 flex items-center justify-center overflow-hidden cursor-pointer bg-black/20 backdrop-blur-sm transition-colors duration-500 hover:bg-black/60 hover:border-gold"
            >
              <h3 className="font-serif text-3xl text-white tracking-wide transition-transform duration-500 group-hover:scale-110 group-hover:text-gold-light">
                {item.name}
              </h3>
            </div>
          ))}
          {/* Watermark */}
          <p className="absolute -bottom-8 right-0 text-[10px] text-white/30 uppercase tracking-widest z-20">Visualized via OmniAI</p>
        </div>
      </div>
    </section>
  );
}
