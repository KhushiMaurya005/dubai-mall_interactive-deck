"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Modal from "@/components/Modal";

export default function ActivateBrand() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <section id="events" className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/burj_fountain_1776750029708.png"
          alt="Burj Khalifa Fountain View"
          fill
          priority
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-gold-light uppercase tracking-[0.4em] text-sm font-bold mb-6">05 // Sponsorships & Events</p>
          <h2 className="font-serif text-6xl md:text-8xl font-light text-white mb-8">
            Activate <span className="italic text-gold">Your Brand.</span>
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed mb-16">
            Command attention on a global stage. From the iconic Dubai Fountain backdrop to immersive pop-up lounges within the mall, the opportunities are boundless.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 z-10 relative">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-10 py-5 border-[0.5px] border-gold/50 shadow-[inset_0_0_0_0.5px_rgba(212,175,55,0.2)] bg-gold text-black font-bold tracking-widest uppercase transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-gold-light hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:-translate-y-1"
            >
              Start The Conversation
            </button>
            <button className="px-10 py-5 border border-white/50 text-white font-bold tracking-widest uppercase transition-all hover:bg-white/10 hover:border-white">
              Download Media Kit
            </button>
          </div>
        </motion.div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Activate Brand" />
    </section>
  );
}
