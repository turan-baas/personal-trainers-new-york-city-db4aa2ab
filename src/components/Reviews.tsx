"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    text: "I've worked with trainers all over the city, and nothing comes close to what I found here. The attention to detail in every session is unreal — they remember my injuries, my goals, everything. Six months in and I've never felt stronger.",
    name: "Michael Torres",
    label: "Google Review",
  },
  {
    text: "As a busy attorney, I needed training that was efficient and effective. My trainer builds sessions that push me hard in 50 minutes flat. I've dropped 30 pounds and my energy throughout the day is completely different. Worth every penny.",
    name: "Sarah Kim",
    label: "Google Review",
  },
  {
    text: "The nutrition coaching alone changed my life. I was stuck in a plateau for years — turns out my training was fine, but my diet was working against me. The holistic approach here separates them from every other gym I've tried.",
    name: "James O'Brien",
    label: "Google Review",
  },
];

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Reviews() {
  useScrollReveal();

  return (
    <section id="reviews" className="py-28 lg:py-36 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <p className="text-accent text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-4">
            Testimonials
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold text-text tracking-[-0.02em] leading-tight mb-6">
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} className="w-6 h-6 text-accent" />
            ))}
          </div>
          <p className="text-text-muted text-sm">
            Trusted by dozens of clients across New York City
          </p>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl shadow-sm p-8 relative`}
            >
              {/* Decorative quote */}
              <svg
                className="absolute top-6 right-6 w-10 h-10 text-accent/15"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <p className="text-text-muted italic leading-relaxed mb-6 text-base">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, j) => (
                  <StarIcon key={j} className="w-4 h-4 text-accent" />
                ))}
              </div>
              <p className="font-semibold text-text text-sm">{review.name}</p>
              <p className="text-text-muted text-xs">{review.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
