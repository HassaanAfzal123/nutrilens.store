"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function VideoDemo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isPlaying, setIsPlaying] = useState(false);

  const videoId = "rgENBW6TAMc";

  return (
    <section id="demo" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface to-background" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-green/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-green bg-green/5 rounded-full mb-6">
            Live Demo
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            See NutriLens{" "}
            <span className="text-gradient">in action</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            Watch how NutriLens transforms a simple food label scan into
            comprehensive, personalized nutrition insights in real-time.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 bg-black">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-accent/20 to-green/20 rounded-3xl blur-sm -z-10" />
            
            {!isPlaying ? (
              <div className="relative aspect-[9/16] max-h-[700px] mx-auto w-full max-w-[394px] cursor-pointer group" onClick={() => setIsPlaying(true)}>
                <img
                  src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                  alt="NutriLens Demo Video"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-primary ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass rounded-2xl px-5 py-3 flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-sm font-medium text-foreground">Full App Walkthrough</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="aspect-[9/16] max-h-[700px] mx-auto w-full max-w-[394px]">
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                  title="NutriLens Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
