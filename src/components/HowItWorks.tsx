"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const steps = [
  {
    number: "01",
    title: "Scan the Label",
    description:
      "Point your camera at any nutrition facts table or ingredient list. Our Azure-powered OCR pipeline handles diverse label formats with high accuracy.",
    image: "/screenshots/screen_4_crop.png",
  },
  {
    number: "02",
    title: "AI Processes & Scores",
    description:
      "NutriLens parses the extracted data through NLP pipelines, calculates EU NutriScore, and applies ML health-risk models personalized to your profile.",
    image: "/screenshots/screen_5_crop.png",
  },
  {
    number: "03",
    title: "Get Personalized Results",
    description:
      "Receive a detailed breakdown with a personalized nutrition score (A-E), allergen alerts, nutrient analysis, and AI-powered dietary recommendations.",
    image: "/screenshots/screen_3_crop.png",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="relative py-32 bg-surface">
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(#0D4A3E 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-secondary bg-secondary/5 rounded-full mb-6">
            How It Works
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Three steps to{" "}
            <span className="text-gradient">smarter nutrition</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            From scanning to scoring in seconds — powered by a sophisticated
            multi-layer AI pipeline.
          </p>
        </motion.div>

        <div className="space-y-32">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              className="grid lg:grid-cols-2 gap-16 items-center"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="text-6xl font-black text-primary/10">
                    {step.number}
                  </span>
                  <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-accent" />
                </div>
                <h3 className="text-3xl font-bold mb-4">{step.title}</h3>
                <p className="text-muted text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className={`flex justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-[3rem] blur-xl" />
                  <div className="relative phone-mockup w-[240px] bg-black p-1.5">
                    <div className="rounded-[2rem] overflow-hidden bg-white">
                      <Image
                        src={step.image}
                        alt={step.title}
                        width={480}
                        height={960}
                        className="w-full h-auto object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
