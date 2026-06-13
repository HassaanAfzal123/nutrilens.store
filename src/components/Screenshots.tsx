"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const screenshots = [
  {
    src: "/screenshots/screen_2_crop.png",
    title: "Scan Type Selection",
    description: "Choose between nutrition data or ingredient list scanning",
  },
  {
    src: "/screenshots/screen_4_crop.png",
    title: "Camera OCR Scanner",
    description: "Real-time camera scanning with Azure Computer Vision",
  },
  {
    src: "/screenshots/screen_5_crop.png",
    title: "NutriScore Results",
    description: "Instant personalized nutrition scoring and analysis",
  },
  {
    src: "/screenshots/screen_6_crop.png",
    title: "Nutrition Breakdown",
    description: "Detailed nutrient table with daily value percentages",
  },
  {
    src: "/screenshots/screen_3_crop.png",
    title: "Health Risk Scoring",
    description: "ML-driven risk-adjusted scoring based on health profile",
  },
];

export default function Screenshots() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="screenshots" className="relative py-32 bg-surface">
      <div className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(#0D4A3E 1px, transparent 1px), linear-gradient(90deg, #0D4A3E 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-accent bg-accent/5 rounded-full mb-6">
            App Preview
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Crafted with{" "}
            <span className="text-gradient">attention to detail</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            Every screen is designed for clarity and ease of use, making
            nutrition analysis intuitive and actionable.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col items-center gap-12"
        >
          {/* Featured phone display */}
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-br from-primary/10 via-accent/5 to-green/10 rounded-[4rem] blur-2xl" />
            <div className="relative phone-mockup w-[260px] sm:w-[280px] bg-gray-900 p-2 animate-pulse-glow">
              <div className="rounded-[2rem] overflow-hidden bg-white">
                <Image
                  src={screenshots[activeIndex].src}
                  alt={screenshots[activeIndex].title}
                  width={600}
                  height={1200}
                  className="w-full h-auto object-contain transition-all duration-500"
                />
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">
              {screenshots[activeIndex].title}
            </h3>
            <p className="text-muted">
              {screenshots[activeIndex].description}
            </p>
          </div>

          {/* Thumbnail strip */}
          <div className="flex gap-4 flex-wrap justify-center">
            {screenshots.map((ss, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`relative w-16 h-28 sm:w-20 sm:h-36 rounded-2xl overflow-hidden transition-all duration-300 ${
                  activeIndex === i
                    ? "ring-2 ring-primary ring-offset-2 scale-105 shadow-lg"
                    : "opacity-60 hover:opacity-90 hover:scale-105"
                }`}
              >
                <Image
                  src={ss.src}
                  alt={ss.title}
                  fill
                  className="object-cover object-top"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
