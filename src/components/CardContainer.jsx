import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import uiUxImg from "../assets/UiUxHero.jpg";
import webDevImg from "../assets/web-development.jpg";
import mobileAppImg from "../assets/MobileAppHero.jpg";

const SERVICES = [
  {
    title: "UI / UX Design",
    desc: "Designing intuitive, engaging, and seamless user experiences and interfaces.",
    href: "/services/ui-ux",
    image: uiUxImg,
  },
  {
    title: "Web Development",
    desc: "Building fast, secure, and responsive websites with clean architecture and seamless UX.",
    href: "/services/web-development",
    image: webDevImg,
  },
  {
    title: "Mobile App Development",
    desc: "Creating high-performing iOS and Android apps with smooth cross-platform experiences.",
    href: "/services/mobile-apps",
    image: mobileAppImg,
  },
  {
    title: "Full Stack Development",
    desc: "Delivering end-to-end web solutions across resilient front-end and back-end systems.",
    href: "/services/web-development",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "SEO",
    desc: "Enhancing search visibility through technical optimization, keywords, and high-intent content.",
    href: "/services/digital-marketing/seo",
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Content Marketing",
    desc: "Building brand trust and engagement through consistent, audience-focused storytelling.",
    href: "/services/digital-marketing/content-marketing",
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "E-mail Marketing",
    desc: "Nurturing customer relationships through personalized automated journeys that convert.",
    href: "/services/digital-marketing/email-marketing",
    image:
      "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Social Media Marketing",
    desc: "Boosting brand visibility and authentic audience interaction across social platforms.",
    href: "/services/digital-marketing/social-media",
    image:
      "https://images.unsplash.com/photo-1643503640904-75c1a2093570?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Meta Ads",
    desc: "Driving targeted leads and sales with personalized campaigns across Facebook & Instagram.",
    href: "/services/digital-marketing/meta-ads",
    image:
      "https://images.unsplash.com/photo-1665799871677-f1fd17338b43?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Google Campaigns",
    desc: "Promoting brands at peak intent across Google Search, YouTube, and Display Networks.",
    href: "/services/digital-marketing/google-campaigns",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
  },
];

function ServiceCard({ item }) {
  return (
    <Link
      to={item.href}
      className="service-card group relative w-[248px] sm:w-[310px] md:w-[355px] h-[300px] sm:h-[365px] shrink-0 rounded-[20px] overflow-hidden bg-slate-900 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.28)] ring-1 ring-slate-900/10 hover:-translate-y-1.5 hover:ring-2 hover:ring-teal-400 hover:shadow-[0_24px_52px_-12px_rgba(20,184,166,0.45)] transition-all duration-300 select-none"
    >
      {/* Background Photography */}
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-105 group-hover:brightness-115 group-hover:saturate-110"
      />

      {/* Deep Navy Bottom Gradient Overlay (lightens slightly on hover for bright reveal) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#060e20] via-[#060e20]/70 to-slate-950/20 group-hover:from-[#060e20]/90 group-hover:via-[#060e20]/40 group-hover:to-transparent transition-all duration-300"
      />

      {/* Top-Right Centered Hover Arrow */}
      <span
        style={{
          display: "grid",
          placeItems: "center",
        }}
        className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-white/25 backdrop-blur-md border border-white/40 text-white opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-hover:bg-teal-400 group-hover:border-teal-300 group-hover:text-slate-950 shadow-lg transition-all duration-300"
      >
        <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} />
      </span>

      {/* Bottom Content Stack */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 md:p-7">
        <div className="w-8 h-[2px] bg-white/75 mb-3.5 transition-all duration-300 group-hover:w-14 group-hover:bg-teal-400" />

        <h3 className="text-[20px] sm:text-[22px] font-bold text-white leading-snug tracking-[-0.015em]">
          {item.title}
        </h3>

        <p className="text-[13.5px] text-white/95 mt-2 leading-relaxed line-clamp-2 font-normal">
          {item.desc}
        </p>
      </div>
    </Link>
  );
}

const CardContainer = () => {
  return (
    <section className="relative bg-white py-14 md:py-20 overflow-hidden">
      <style>{`
        @keyframes services-marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .services-marquee-track {
          display: flex;
          width: max-content;
          animation: services-marquee 42s linear infinite;
          will-change: transform;
        }
        .services-marquee-wrapper:hover .services-marquee-track {
          animation-play-state: paused;
        }
        .services-marquee-wrapper:hover .service-card:not(:hover) {
          opacity: 0.72;
          filter: brightness(0.84);
        }
        .services-marquee-wrapper .service-card:hover {
          opacity: 1;
          filter: brightness(1.06);
        }
      `}</style>

      {/* Centered Heading */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-10 md:mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-[-0.025em]">
          Our Services
        </h2>
      </div>

      {/* Continuous Horizontal Scrolling Cards */}
      <div className="services-marquee-wrapper relative w-full overflow-hidden">
        {/* Soft Side Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-16 md:w-20 bg-gradient-to-r from-white to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-16 md:w-20 bg-gradient-to-l from-white to-transparent z-20"
        />

        <div className="services-marquee-track py-5">
          {/* Original Row */}
          <div className="flex items-stretch gap-4 sm:gap-6 md:gap-7 pr-4 sm:pr-6 md:pr-7">
            {SERVICES.map((item) => (
              <ServiceCard key={item.title} item={item} />
            ))}
          </div>

          {/* Duplicate Row for Seamless Loop */}
          <div
            aria-hidden="true"
            className="flex items-stretch gap-4 sm:gap-6 md:gap-7 pr-4 sm:pr-6 md:pr-7"
          >
            {SERVICES.map((item) => (
              <ServiceCard key={`dup-${item.title}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardContainer;
