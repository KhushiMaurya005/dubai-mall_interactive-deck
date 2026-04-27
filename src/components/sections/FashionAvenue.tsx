"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Modal from "@/components/Modal";

export default function FashionAvenue() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <section id="fashion" className="relative min-h-screen w-full flex flex-col lg:flex-row items-center overflow-hidden bg-[#050505]">
      {/* Text Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-12 lg:pl-32 py-24 z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <p className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4">03 // Flagship Retail</p>
          <h2 className="font-serif text-5xl md:text-7xl font-light text-white mb-8 leading-tight">
            The Pinnacle <br />
            <span className="italic text-white/50">of Luxury.</span>
          </h2>
          <p className="text-white/70 max-w-md text-lg font-light leading-relaxed mb-12">
            Fashion Avenue is home to over 150 luxury brands. It is not just retail; it is a curated experience of haute couture, bespoke services, and unparalleled exclusivity.
          </p>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold tracking-widest text-white uppercase border-[0.5px] border-gold/50 shadow-[inset_0_0_0_0.5px_rgba(212,175,55,0.2)] overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-gold hover:text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            <span className="relative z-10">Inquire Leasing</span>
          </button>
        </motion.div>
      </div>

      {/* Image Gallery / Parallax Right Side */}
      <div className="w-full lg:w-1/2 h-[60vh] lg:h-screen relative overflow-hidden group">
        <motion.div 
          className="w-full h-full relative"
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 20, ease: "easeOut" }}
          viewport={{ once: false, margin: "0px" }}
        >
          <Image 
            src="/images/fashion_ai.png"
            alt="Fashion Avenue"
            priority
            fill
            className="object-cover object-center"
          />
          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_50%,_rgba(0,0,0,0.8)_100%)] z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent lg:block hidden z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent lg:hidden block z-10 pointer-events-none" />
        </motion.div>
        {/* Watermark */}
        <p className="absolute bottom-4 right-6 text-[10px] text-white/30 uppercase tracking-widest z-20">Visualized via OmniAI</p>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Inquire Leasing" />
    </section>
  );
}
