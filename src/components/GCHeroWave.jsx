import React from "react";
import { motion } from "framer-motion";
import vector1Img from "@/assets/vector1.webp";
import { InteractiveHoverButton } from "./ui/interactive-hover-button";

const CHENNAI_LETTERS = "Chennai".split("");

const slideFromLeft = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeSlideRight = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function HeroCowork() {
  return (
    <section className="relative overflow-hidden bg-white pt-5 sm:pt-8 lg:pt-8 pb-12 sm:pb-16 lg:pb-16">
      <style>{`
        @keyframes chennai-kinetic-shake {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          18% {
            transform: translate3d(-2px, -5px, 0) rotate(-4deg) scale(1.08);
          }
          36% {
            transform: translate3d(2px, 2px, 0) rotate(3.5deg) scale(1.04);
          }
          54% {
            transform: translate3d(-2px, -3px, 0) rotate(-2.5deg) scale(1.06);
          }
          72% {
            transform: translate3d(1.5px, 1px, 0) rotate(1.5deg) scale(1.02);
          }
          100% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
        }

        .chennai-hover-target .chennai-letter {
          display: inline-block;
          transition: color 0.25s ease, text-shadow 0.25s ease;
          will-change: transform;
        }

        .chennai-hover-target:hover .chennai-letter {
          animation: chennai-kinetic-shake 0.72s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
          text-shadow: 0 6px 18px rgba(13, 148, 136, 0.26);
        }

        .chennai-hover-target:hover .chennai-letter:nth-child(1) { animation-delay: 0ms; }
        .chennai-hover-target:hover .chennai-letter:nth-child(2) { animation-delay: 45ms; }
        .chennai-hover-target:hover .chennai-letter:nth-child(3) { animation-delay: 90ms; }
        .chennai-hover-target:hover .chennai-letter:nth-child(4) { animation-delay: 135ms; }
        .chennai-hover-target:hover .chennai-letter:nth-child(5) { animation-delay: 180ms; }
        .chennai-hover-target:hover .chennai-letter:nth-child(6) { animation-delay: 225ms; }
        .chennai-hover-target:hover .chennai-letter:nth-child(7) { animation-delay: 270ms; }
      `}</style>

      {/* Right-aligned decorative waves confined cleanly to lg+ so tablet/mobile text never overlaps */}
      <div className="hidden lg:block">
        <WaveRightBig />
        <WaveRightMid />
      </div>

      {/* Hanging Pendant Lights */}
      <div className="md:hidden pointer-events-none absolute top-2 right-2 z-20 opacity-80">
        <Lamp className="scale-75" />
      </div>
      <div className="pointer-events-none absolute top-2 right-32 hidden md:block z-20">
        <Lamp />
      </div>
      <div className="pointer-events-none absolute top-0 right-64 hidden lg:block z-20">
        <Lamp />
      </div>
      <div className="pointer-events-none absolute top-4 right-8 hidden lg:block z-20">
        <Lamp />
      </div>

      {/* Main Responsive Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-10 items-center">
          {/* Left Editorial Column (centered on mobile/tablet, optically centered above bottom-left tree on desktop) */}
          <motion.div
            variants={slideFromLeft}
            initial="hidden"
            animate="show"
            className="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left space-y-4 sm:space-y-5 lg:pb-10"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              <span>Skiez Digital · Chennai &amp; Global</span>
            </div>

            <h1 className="text-[1.9rem] sm:text-[2.45rem] md:text-[2.7rem] lg:text-[2.85rem] xl:text-[3.2rem] font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-950">
              Best Digital Marketing Agency in{" "}
              <span className="chennai-hover-target group relative inline-block align-baseline cursor-default select-none text-teal-600">
                <span className="relative z-10 inline-flex">
                  {CHENNAI_LETTERS.map((ch, idx) => (
                    <span key={idx} className="chennai-letter">
                      {ch}
                    </span>
                  ))}
                </span>
                <span
                  aria-hidden="true"
                  className="block h-[3.5px] w-full rounded-full bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left mt-0.5"
                />
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-[16.5px] text-slate-800 font-medium max-w-xl leading-relaxed">
              Grow your business with Skiez Digital Chennai’s top digital
              marketing agency for SEO, social media marketing, website
              development, and app solutions.
            </p>

            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <InteractiveHoverButton
                to="/services"
                className="bg-teal-600 border-teal-700 text-white shadow-md shadow-teal-600/20"
              >
                Our Services
              </InteractiveHoverButton>
            </div>
          </motion.div>

          {/* Right Column: Original Isometric Studio Illustration */}
          <motion.div
            variants={fadeSlideRight}
            initial="hidden"
            animate="show"
            className="lg:col-span-6 relative"
          >
            <div className="flex justify-center lg:justify-end">
              <img
                src={vector1Img}
                alt="Coworking illustration"
                width="760"
                height="500"
                className="w-full max-w-[330px] sm:max-w-[440px] md:max-w-[500px] lg:max-w-[540px] xl:max-w-[590px] h-auto object-contain select-none drop-shadow-xl"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Hanging Lamps ------------------------------- */
function Lamp({ className = "" }) {
  return (
    <svg
      width="40"
      height="120"
      viewBox="0 0 40 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect x="19" y="0" width="2" height="62" fill="#0B122D" />
      <path
        d="M10 62h20c3 0 5 2.5 5 5.5V76H5v-8.5C5 64.5 7 62 10 62Z"
        fill="#0B122D"
      />
      <rect x="7" y="76" width="26" height="6" rx="3" fill="#ffd666" />
    </svg>
  );
}

/* ------------------------------- Right Waves (lg+ safe) ------------------------------- */
function WaveRightBig() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute z-0 right-[-4%] top-14 w-[48vw] max-w-[780px] h-[440px] xl:h-[500px] opacity-80"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      <path
        className="fill-teal-700"
        d="M0,256L60,245.3C120,235,240,213,360,192C480,171,600,149,720,144C840,139,960,149,1080,165.3C1200,181,1320,203,1380,213.3L1440,224L1440,0L0,0Z"
      />
    </svg>
  );
}

function WaveRightMid() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute z-0 right-[-6%] top-28 w-[45vw] max-w-[720px] h-[400px] xl:h-[450px] opacity-70"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      <path
        className="fill-teal-100"
        d="M0,224L48,208C96,192,192,160,288,165.3C384,171,480,213,576,229.3C672,245,768,235,864,213.3C960,192,1056,160,1152,160C1248,160,1344,192,1392,208L1440,224L1440,0L0,0Z"
      />
    </svg>
  );
}
