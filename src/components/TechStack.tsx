"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const techCategories = [
  {
    category: "Mobile App",
    items: [
      { name: "React Native", detail: "Cross-platform mobile framework" },
      { name: "Expo SDK 54", detail: "Development & build toolchain" },
      { name: "React 19", detail: "UI component library" },
    ],
  },
  {
    category: "Backend API",
    items: [
      { name: "Node.js", detail: "Server runtime environment" },
      { name: "Express 4", detail: "RESTful API framework" },
      { name: "JWT Auth", detail: "Secure authentication" },
    ],
  },
  {
    category: "AI & ML",
    items: [
      { name: "Azure Vision", detail: "OCR text extraction" },
      { name: "Python Flask", detail: "ML scoring service" },
      { name: "scikit-learn", detail: "Health risk prediction" },
    ],
  },
  {
    category: "Data & AI Coach",
    items: [
      { name: "MongoDB Atlas", detail: "Cloud database" },
      { name: "ChromaDB", detail: "Vector knowledge base" },
      { name: "Groq LLM", detail: "AI coaching engine" },
    ],
  },
];

const architectureHighlights = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "3-Tier Architecture",
    description: "Scalable separation of mobile, API, and ML layers",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Smart Caching",
    description: "80%+ reduction in external API costs via deduplication",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Enterprise Security",
    description: "JWT authentication with bcrypt password hashing",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: "Comprehensive Testing",
    description: "Jest + pytest test suites with integration coverage",
  },
];

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tech" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface-alt/30 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-primary bg-primary/5 rounded-full mb-6">
            Technology
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Built with{" "}
            <span className="text-gradient">modern technology</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            A production-ready stack combining the best of mobile development,
            cloud AI, and machine learning.
          </p>
        </motion.div>

        {/* Tech grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {techCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="bg-card rounded-3xl p-6 border border-card-border hover:border-card-hover-border hover:shadow-lg hover:shadow-card-hover-shadow transition-all duration-300"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-5">
                {cat.category}
              </h3>
              <div className="space-y-4">
                {cat.items.map((item) => (
                  <div key={item.name} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Architecture highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-br from-primary to-primary-light rounded-3xl p-10 text-white"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">
            Architecture Highlights
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {architectureHighlights.map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
