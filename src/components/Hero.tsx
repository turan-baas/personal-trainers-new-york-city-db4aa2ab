export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary"
    >
      {/* Gradient mesh background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] via-[#2D2D2D] to-[#3A3A3A]" />
        <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-[radial-gradient(circle,rgba(232,168,56,0.15)_0%,transparent_70%)]" />
        <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-[radial-gradient(circle,rgba(232,168,56,0.08)_0%,transparent_70%)]" />
      </div>

      {/* Geometric shapes */}
      <div className="absolute top-[15%] right-[10%] w-72 h-72 border border-accent/20 rounded-full animate-float" />
      <div className="absolute top-[20%] right-[15%] w-48 h-48 border border-accent/10 rounded-full animate-float-slow" />
      <div className="absolute bottom-[20%] left-[8%] w-56 h-56 border border-white/5 rotate-45 animate-float-slow" />
      <div className="absolute top-[40%] left-[5%] w-3 h-3 bg-accent/40 rounded-full animate-float" />
      <div className="absolute top-[25%] left-[25%] w-2 h-2 bg-accent/30 rounded-full animate-float-slow" />
      <div className="absolute bottom-[30%] right-[20%] w-4 h-4 bg-accent/20 rounded-full animate-float" />

      {/* Dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Diagonal accent line */}
      <div className="absolute top-0 right-[30%] w-[1px] h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent rotate-[15deg] origin-top" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <p className="text-accent text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-6">
          Elite Personal Training
        </p>
        <h1 className="font-[family-name:var(--font-playfair)] text-[2.75rem] md:text-[4rem] lg:text-[5rem] font-bold text-white tracking-[-0.03em] leading-[1.05] mb-8">
          Personal Trainers
          <br />
          <span className="text-accent">New York City</span>
        </h1>
        <p className="text-white/60 text-lg md:text-xl font-[family-name:var(--font-inter)] font-normal max-w-xl mx-auto mb-12 leading-relaxed">
          Transform your body and elevate your life with Manhattan&apos;s most
          dedicated fitness professionals.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="#contact"
            className="bg-accent text-primary text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.03] hover:shadow-2xl hover:brightness-110 transition-all duration-300"
          >
            Start Your Transformation
          </a>
          <a
            href="#about"
            className="text-white/70 text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full border border-white/20 hover:border-white/40 hover:text-white transition-all duration-300"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent" />
    </section>
  );
}
