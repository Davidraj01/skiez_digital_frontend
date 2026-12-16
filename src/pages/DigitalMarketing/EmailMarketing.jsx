// src/pages/services/EmailMarketing.jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SiMailchimp, SiSendgrid, SiHubspot } from "react-icons/si";
import {
  CalendarClock,
  Workflow,
  PenTool,
  ShieldCheck,
  TrendingUp,
  BarChart3,
  Sparkles,
  PlugZap,
} from "lucide-react";
import CreativeFeatureGrid from "@/components/ui/CreativeFeatureGrid";
import ToolingPartnersShowcase from "@/components/ui/ToolingPartnersShowcase";

export default function EmailMarketing() {
  const services = [
    {
      title: "Strategy & Calendar",
      text: "Audience segmentation, campaign calendar and funnel mapping to drive engagement and revenue.",
      icon: CalendarClock,
    },
    {
      title: "Lifecycle Automation",
      text: "Welcome flows, cart abandonment, re-engagement and win-back automations that convert.",
      icon: Workflow,
    },
    {
      title: "Creative & Copy",
      text: "High-performing subject lines, mobile-first templates and A/B testing for measurable lifts.",
      icon: PenTool,
    },
    {
      title: "Deliverability & Data",
      text: "Warm-up, DKIM/SPF configuration, inbox placement monitoring and list hygiene best practices.",
      icon: ShieldCheck,
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: "Increased ROI",
      text: "Drive higher lifetime value from your customers with segmented campaigns and automation.",
    },
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      text: "Track open rates, click-throughs and revenue attribution with detailed dashboards.",
    },
    {
      icon: Sparkles,
      title: "Smarter Automation",
      text: "AI-based send-time optimization and predictive segmentation to enhance engagement.",
    },
    {
      icon: PlugZap,
      title: "Seamless Integration",
      text: "Connect with your CRM, CMS and e-commerce platforms for unified marketing workflows.",
    },
  ];

  const tools = [
    { key: "mailchimp", name: "Mailchimp", icon: SiMailchimp },
    { key: "sendgrid", name: "SendGrid", icon: SiSendgrid },
    { key: "hubspot", name: "HubSpot", icon: SiHubspot },
    {
      key: "klaviyo",
      name: "Klaviyo",
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/98/KlaviyoLogo.jpg",
    },
    {
      key: "postmark",
      name: "Postmark",
      logo: "https://www.vectorlogo.zone/logos/postmarkapp/postmarkapp-icon.svg",
    },
  ];

  return (
    <main className="bg-white text-gray-900">
      {/* HERO */}
      <section
        className="relative flex items-center justify-center text-center h-[420px] md:h-[520px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1800&q=80')",
        }}
        aria-label="Email marketing hero"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/70" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-6 max-w-4xl"
        >
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight text-white">
            <span className="bg-gradient-to-r from-teal-400 via-cyan-300 to-gray-200 bg-clip-text text-transparent">
              Email Marketing & Automation
            </span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl mb-6">
            Build revenue-driving email experiences automated, personalised
            and measurable.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-block bg-gradient-to-r from-teal-500 to-gray-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition"
            >
              Request an Audit
            </Link>
            <a
              href="tel:+919876543210"
              className="text-gray-200 hover:text-white"
            >
              Or call: +91 82200 43041
            </a>
          </div>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-8"
        >
          What we do
        </motion.h2>

        <CreativeFeatureGrid items={services} columns={2} />
      </section>

      {/* BENEFITS SECTION */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 bg-gradient-to-b from-teal-50/80 to-white">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-10"
        >
          Why Email Marketing Works
        </motion.h2>
        <CreativeFeatureGrid items={benefits} columns={4} variant="tinted" />
      </section>

      {/* TOOLS SHOWCASE */}
      <ToolingPartnersShowcase
        eyebrow="Email & ESP Toolkit"
        heading="Platforms We Integrate & Scale With"
        tools={tools}
      />

      {/* PROCESS */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-extrabold mb-8 text-gray-900"
        >
          How we run email programs
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h4 className="font-semibold text-lg mb-2">Plan & Segment</h4>
            <p className="text-gray-600">
              Audience mapping, list hygiene and segmentation strategy to
              increase relevance.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h4 className="font-semibold text-lg mb-2">Build & Automate</h4>
            <p className="text-gray-600">
              Templates, dynamic content and lifecycle automations to scale
              communications.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h4 className="font-semibold text-lg mb-2">Measure & Iterate</h4>
            <p className="text-gray-600">
              Dashboarding, attribution and A/B testing to grow engagement and
              revenue.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Title */}
          <motion.h3
            className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-900"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Frequently Asked Questions
          </motion.h3>

          {/* FAQ List */}
          <div className="space-y-6">
            {/* FAQ 1 */}
            <details className="p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition">
              <summary className="font-semibold text-gray-600 cursor-pointer text-lg">
                What types of campaigns can I run with email marketing?
              </summary>
              <div className="mt-3 text-teal-600 leading-relaxed">
                You can run promotions, product launches, event invitations,
                feedback requests and more to engage your audience effectively.
              </div>
            </details>

            {/* FAQ 2 */}
            <details className="p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition">
              <summary className="font-semibold text-gray-600 cursor-pointer text-lg">
                How does segmentation and automation improve email marketing?
              </summary>
              <div className="mt-3 text-teal-600 leading-relaxed">
                Segmentation and automation deliver personalized, timely content
                to specific groups, increasing open rates and click-through
                rates.
              </div>
            </details>

            {/* FAQ 3 */}
            <details className="p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition">
              <summary className="font-semibold text-gray-600 cursor-pointer text-lg">
                What should be included in a winning email marketing strategy?
              </summary>
              <div className="mt-3 text-teal-600 leading-relaxed">
                A strong strategy involves audience analysis, content creation,
                automated workflows and performance tracking.
              </div>
            </details>
            
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-700 text-white overflow-hidden">
        <div className="relative max-w-4xl mx-auto text-center px-6 z-10">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl font-extrabold leading-tight mb-4"
          >
            Ready to turn emails into a revenue machine?
          </motion.h3>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Book a free audit and we'll show a roadmap with quick wins and a
            growth plan for the next 90 days.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-teal-700 px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            Start an Email Audit
          </Link>
        </div>
      </section>
    </main>
  );
}
