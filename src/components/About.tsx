"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  useScrollReveal();

  return (
    <section id="about" className="py-28 lg:py-36 bg-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text Column */}
          <div className="lg:col-span-3 reveal">
            <p className="text-accent text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-4">
              About Us
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold text-text tracking-[-0.02em] leading-tight mb-8">
              Built Different,{" "}
              <span className="text-accent">Right Here in Chelsea</span>
            </h2>
            <div className="space-y-6 text-text-muted">
              <p>
                Nestled on West 23rd Street in the heart of Chelsea, we&apos;ve
                spent over a decade helping New Yorkers redefine what their
                bodies are capable of. This isn&apos;t a cookie-cutter gym
                experience — it&apos;s a partnership built on accountability,
                science-backed programming, and an unrelenting commitment to
                your goals.
              </p>
              <p>
                Our trainers bring decades of combined experience across
                strength and conditioning, corrective exercise, sports
                performance, and body transformation. Every session is
                meticulously crafted — no two workouts are the same because no
                two clients are the same.
              </p>
              <p>
                Whether you&apos;re training for your first marathon, recovering
                from an injury, or simply demanding more from your daily life,
                we meet you exactly where you are and take you further than
                you thought possible.
              </p>
            </div>
          </div>

          {/* Decorative Column */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="relative flex items-center justify-center min-h-[360px]">
              {/* Abstract shapes composition */}
              <div className="absolute w-64 h-64 rounded-full bg-accent/10 -top-4 -right-4" />
              <div className="absolute w-48 h-48 rounded-full bg-surface border border-accent/20 top-8 right-8" />
              <div className="absolute w-32 h-32 bg-primary/5 rotate-45 bottom-8 left-8" />

              {/* Stats card */}
              <div className="relative bg-white rounded-2xl shadow-lg p-10 text-center z-10">
                <div className="font-[family-name:var(--font-playfair)] text-[4.5rem] font-bold text-accent leading-none mb-2">
                  10+
                </div>
                <p className="text-text-muted text-sm uppercase tracking-[0.15em] font-medium">
                  Years of Excellence
                </p>
                <div className="mt-6 flex items-center justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-accent"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-text-muted text-xs mt-2">
                  Trusted by hundreds of clients
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
