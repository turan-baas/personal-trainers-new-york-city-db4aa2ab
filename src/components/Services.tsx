"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    title: "One-on-One Personal Training",
    description:
      "Fully customized sessions tailored to your unique goals, limitations, and timeline. Your trainer designs every rep, every set, and every progression to maximize your results in minimum time.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    title: "Strength & Conditioning",
    description:
      "Build functional strength that translates to everyday life. Our evidence-based programs blend compound movements, progressive overload, and periodization for sustainable, lasting results.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: "Nutrition & Lifestyle Coaching",
    description:
      "Training is only half the equation. Our coaches work with you on nutrition strategies, sleep optimization, and habit-building to ensure your results extend far beyond the gym floor.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

export default function Services() {
  useScrollReveal();

  return (
    <section id="services" className="py-28 lg:py-36 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <p className="text-accent text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-4">
            Our Services
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold text-text tracking-[-0.02em] leading-tight">
            What We Offer
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} group bg-white border border-neutral-200 rounded-2xl p-8 lg:p-10 hover:-translate-y-1.5 hover:shadow-xl hover:border-accent/40 transition-all duration-300`}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="font-semibold text-lg text-text mb-3">
                {service.title}
              </h3>
              <p className="text-text-muted leading-relaxed text-base">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 reveal">
          <p className="text-text-muted mb-6">
            Ready to find the right program for you?
          </p>
          <a
            href="#contact"
            className="inline-block bg-accent text-primary text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.03] hover:shadow-2xl hover:brightness-110 transition-all duration-300"
          >
            Book a Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
