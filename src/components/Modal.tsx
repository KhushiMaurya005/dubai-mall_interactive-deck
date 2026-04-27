"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export default function Modal({ isOpen, onClose, title = "Inquire Now" }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100]"
          />
          <div className="fixed inset-0 flex items-center justify-center z-[101] pointer-events-none px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-black border border-white/10 p-8 md:p-12 max-w-lg w-full pointer-events-auto relative shadow-2xl"
            >
              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors text-2xl font-light"
              >
                &times;
              </button>
              
              <h3 className="font-serif text-3xl text-gold-light mb-2">{title}</h3>
              <p className="text-white/60 text-sm tracking-widest uppercase mb-8">Leave your details below.</p>
              
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Name</label>
                  <input type="text" className="w-full bg-white/5 border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-gold transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Email</label>
                  <input type="email" className="w-full bg-white/5 border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-gold transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Company</label>
                  <input type="text" className="w-full bg-white/5 border-b border-white/20 px-0 py-2 text-white focus:outline-none focus:border-gold transition-colors" />
                </div>
                <button 
                  type="submit" 
                  onClick={onClose}
                  className="mt-4 px-8 py-4 bg-gold text-black font-bold tracking-widest uppercase transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Submit Inquiry
                </button>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
