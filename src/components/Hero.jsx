import React from "react";

// Splits text into letters that slide in from the right, one after another.
const SplitText = ({ text, delay = 0, className = "" }) => (
  <span className={className}>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">
      {Array.from(text).map((char, i) => (
        <span
          key={i}
          className="inline-block animate-letter-in motion-reduce:animate-none"
          style={{ animationDelay: `${delay + i * 70}ms` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  </span>
);

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 px-5 sm:px-8 lg:px-12 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="max-w-3xl">

          {/* Greeting */}
          <p className="mb-4 font-mono text-base uppercase tracking-[0.25em] text-accent">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="text-[45px] sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-tight">
            <SplitText text="Mohammed" />
            <br />
            <SplitText text="Asiq" delay={600} className="text-blue-500" />
          </h1>

          {/* Role */}
          <h2 className="mt-5 text-xl sm:text-2xl md:text-3xl text-slate-300 font-semibold">
            Full-Stack Developer
          </h2>

          {/* Description */}
          <p className="mt-5 text-sm sm:text-base md:text-lg text-slate-400 leading-7 max-w-xl">
            I turn ideas into responsive and reliable Full-Stack web applications using JavaScript.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="#projects"
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg text-center font-medium"
            >
              View Projects
            </a>

            <a
  href="https://drive.google.com/uc?export=download&id=1tAFgi0ndmaIszaKWM919FEoHg91No8Vo"
              className="border border-slate-600 hover:border-blue-500 hover:text-blue-400 transition text-slate-300 px-6 py-3 rounded-lg text-center font-medium"
            >
              Resume
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator (Hide on mobile) */}
      <div className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-400 text-2xl">
        ↓
      </div>
    </section>
  );
};

export default Hero;
