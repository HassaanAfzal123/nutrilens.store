"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Smart OCR Scanning",
    description:
      "Point your camera at any nutrition label or ingredient list. Azure Computer Vision API extracts data with precision, handling 100+ ingredient formats.",
    color: "from-primary to-secondary",
    bgColor: "bg-primary/5",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Personalized NutriScore",
    description:
      "A hybrid algorithm combining EU regulatory scoring (70%) with ML-driven health risk models for hypertension and diabetes, personalized to your health profile.",
    color: "from-green to-green-light",
    bgColor: "bg-green/5",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    title: "Allergen & Halal Detection",
    description:
      "Automatically identifies allergens and checks Halal/Haram status of ingredients using a comprehensive knowledge base and NLP analysis.",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-500/5",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: "AI Nutrition Coach",
    description:
      "Get personalized dietary advice from an AI coach powered by Groq LLM with RAG-based context retrieval from a ChromaDB knowledge base.",
    color: "from-accent to-secondary",
    bgColor: "bg-accent/5",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    title: "Detailed Nutrition Breakdown",
    description:
      "View comprehensive nutrient analysis including calories, fats, sodium, sugars, protein, and daily value percentages with health risk indicators.",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/5",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Scan History & Dashboard",
    description:
      "Track your nutrition journey with a comprehensive dashboard. View past scans, monitor trends, and get insights into your dietary habits over time.",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/5",
  },
];

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-mesh" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-primary bg-primary/5 rounded-full mb-6">
            Core Features
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Everything you need to{" "}
            <span className="text-gradient">understand your food</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            From instant OCR scanning to personalized health risk analysis,
            NutriLens combines cutting-edge AI with nutrition science.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative p-8 rounded-3xl bg-card border border-card-border hover:border-card-hover-border hover:shadow-xl hover:shadow-card-hover-shadow transition-all duration-500 hover:-translate-y-1"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <div className={`bg-gradient-to-br ${feature.color} bg-clip-text`}>
                  <div className="text-primary">{feature.icon}</div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted leading-relaxed text-[15px]">
                {feature.description}
              </p>
              <div className={`absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r ${feature.color} rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
