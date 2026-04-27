"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((e) => console.log("Video autoplay failed:", e));
    }
  }, []);

  return (
    <section id="intro" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Media */}
      <div 
        className="absolute inset-0"
        dangerouslySetInnerHTML={{
          __html: `
            <video 
              autoplay 
              loop 
              muted 
              playsinline 
              preload="auto"
              poster="/images/dubai_mall_drone_1776749622294.png"
              style="width: 100%; height: 100%; object-fit: cover;"
              src="/images/hero-video.mp4"
            ></video>
            <div style="position: absolute; inset: 0; background-color: rgba(0,0,0,0.4);"></div>
          `
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="font-serif text-5xl md:text-7xl lg:text-9xl text-white font-light tracking-[0.08em] mb-6"
        >
          The <span className="italic text-gold-light">Center</span> of Now.
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-2xl text-white/80 font-light tracking-wide max-w-2xl"
        >
          The world’s most visited retail and lifestyle destination.
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 cursor-pointer"
        onClick={() => document.getElementById("scale")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span className="text-xs uppercase tracking-[0.3em] text-white/60">Discover the Opportunity</span>
        <div className="w-[1px] h-16 bg-white/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 64] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-white absolute top-0 left-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
