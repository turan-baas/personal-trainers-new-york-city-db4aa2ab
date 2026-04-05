"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  useScrollReveal();

  return (
    <section id="contact" className="py-28 lg:py-36 bg-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left: Contact Info & Form */}
          <div className="reveal">
            <p className="text-accent text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-4">
              Get in Touch
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold text-text tracking-[-0.02em] leading-tight mb-8">
              Start Your Journey
            </h2>

            {/* Contact Details */}
            <div className="space-y-5 mb-10">
              <a
                href="tel:+16466443832"
                className="flex items-center gap-4 text-text-muted hover:text-accent transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <span>(646) 644-3832</span>
              </a>

              <div className="flex items-center gap-4 text-text-muted">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <span>146 W 23rd St, New York, NY 10011</span>
              </div>

              <a
                href="https://maps.google.com/?q=146+W+23rd+St+New+York+NY+10011"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent text-sm font-medium hover:underline ml-14"
              >
                Open in Google Maps
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            </div>

            {/* Contact Form */}
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 rounded-xl text-text text-base placeholder:text-text-muted/60 transition-all duration-300"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 rounded-xl text-text text-base placeholder:text-text-muted/60 transition-all duration-300"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Tell us about your fitness goals..."
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 rounded-xl text-text text-base placeholder:text-text-muted/60 transition-all duration-300 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-accent text-primary text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.02] hover:shadow-xl hover:brightness-110 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right: Motivational Visual */}
          <div className="reveal reveal-delay-1">
            <div className="relative rounded-2xl overflow-hidden h-full min-h-[480px] border-2 border-accent/20">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80"
                alt="Personal trainer working with a client in a New York City gym"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">
                <p className="text-accent text-[0.75rem] uppercase tracking-[0.25em] font-medium mb-3">
                  Chelsea, Manhattan
                </p>
                <h3 className="font-[family-name:var(--font-playfair)] text-white text-[1.5rem] lg:text-[1.75rem] font-semibold leading-tight mb-4">
                  Your Goals. Our Expertise.<br />Real Results.
                </h3>
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-accent text-2xl font-semibold">500+</p>
                    <p className="text-white/70 text-xs uppercase tracking-wider">Clients Trained</p>
                  </div>
                  <div className="w-px h-10 bg-white/20" />
                  <div>
                    <p className="text-accent text-2xl font-semibold">10+</p>
                    <p className="text-white/70 text-xs uppercase tracking-wider">Years Experience</p>
                  </div>
                  <div className="w-px h-10 bg-white/20" />
                  <div>
                    <p className="text-accent text-2xl font-semibold">5★</p>
                    <p className="text-white/70 text-xs uppercase tracking-wider">Avg Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
