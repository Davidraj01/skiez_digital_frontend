import React, { useEffect, useRef, useState } from "react";
import companyLogo from "../../assets/Skiez digital.jpeg";
import botAvatar from "../../assets/Skiez technology.webp";
import { useInRouterContext, useNavigate } from "react-router-dom";
import {
  MessageCircle,
  X,
  Send,
  ChevronLeft,
  ArrowUpRight,
} from "lucide-react";
import "./Chatbot.css";
import { api } from "../../lib/api";

/* ------------------------------------------------------------------
   ALL WEBSITE PAGES THE CHATBOT CAN REDIRECT TO
   - label:       page / service name
   - path:        route (or full URL when external: true)
   - description: what the bot says about the page
------------------------------------------------------------------- */
const PAGES = {
  home: {
    label: "Home",
    path: "/",
    description:
      "Our Home page gives you an overview of Skiez Digital and what we do.",
  },
  about: {
    label: "About Us",
    path: "/about",
    description:
      "Our About page tells you more about Skiez Digital, who we are and why clients trust us.",
  },
  services: {
    label: "All Services",
    path: "/services",
    description: "Our Services page lists everything we offer.",
  },
  webDev: {
    label: "Web Development",
    path: "/services/web-development",
    description:
      "We build custom websites, web applications and e-commerce platforms that drive business growth.",
  },
  uiux: {
    label: "UI/UX Design",
    path: "/services/ui-ux",
    description:
      "We design user-friendly, conversion-driven digital experiences that elevate your brand.",
  },
  mobile: {
    label: "Mobile App Development",
    path: "/services/mobile-apps",
    description:
      "We build native and cross-platform mobile apps for iOS and Android.",
  },
  marketing: {
    label: "Digital Marketing",
    path: "/services/seo-marketing",
    description:
      "We help your brand stand out with SEO, social media, content, email and paid ads.",
  },
  seo: {
    label: "SEO",
    path: "/services/digital-marketing/seo",
    description:
      "Our SEO service covers website SEO audits, web-page optimization, content strategy, link building and keyword analysis.",
  },
  emailMarketing: {
    label: "Email Marketing",
    path: "/services/digital-marketing/email-marketing",
    description:
      "Our Email Marketing service includes strategy and calendars, lifecycle automation, creative and copy, and deliverability.",
  },
  contentMarketing: {
    label: "Content Marketing",
    path: "/services/digital-marketing/content-marketing",
    description:
      "Our Content Marketing service covers content strategy, SEO content, production and distribution.",
  },
  socialMedia: {
    label: "Social Media Marketing",
    path: "/services/digital-marketing/social-media",
    description:
      "Our Social Media Marketing service covers strategy, creative production like reels and carousels, community management and paid social.",
  },
  metaAds: {
    label: "Meta Ads",
    path: "/services/digital-marketing/meta-ads",
    description:
      "Our Meta Ads service runs Facebook and Instagram campaigns with precise targeting, creative testing and optimisation.",
  },
  googleCampaigns: {
    label: "Google Campaigns",
    path: "/services/digital-marketing/google-campaigns",
    description:
      "Our Google Campaigns service covers Search, Display and YouTube campaigns with keyword strategy, bidding and conversion tracking.",
  },
  careers: {
    label: "Careers",
    path: "/careers",
    description:
      "Our Careers page lists jobs, internships and trainee programs at Skiez Digital.",
  },
  work: {
    label: "Our Work",
    path: "/#showcase",
    description:
      "You can see projects we have worked on in the Our Work section of our Home page.",
  },
  blog: {
    label: "Blog",
    path: "https://blog.skiezdigital.com/",
    external: true,
    description: "You can read our latest articles and updates on our blog.",
  },
  contact: {
    label: "Contact Us",
    path: "/contact",
    description: "Our Contact page has all the ways to reach our team.",
  },
  privacy: {
    label: "Privacy Policy",
    path: "/privacy",
    description: "Our Privacy Policy explains how we handle your information.",
  },
  terms: {
    label: "Terms & Conditions",
    path: "/terms-and-conditions",
    description:
      "Our Terms & Conditions page explains the terms of using our services and website.",
  },
};

const SERVICE_KEYS = ["webDev", "uiux", "mobile", "marketing"];
const MARKETING_SUB_KEYS = [
  "seo",
  "emailMarketing",
  "contentMarketing",
  "socialMedia",
  "metaAds",
  "googleCampaigns",
];

const go = (key, label) => ({
  label: label || `Open ${PAGES[key].label}`,
  path: PAGES[key].path,
  external: !!PAGES[key].external,
});

/* Button that redirects to a page, e.g. "Go to SEO page" */
const pageBtn = (key) => go(key, `Go to ${PAGES[key].label} page`);

const CONTACT_LINK = go("contact", "Go to Contact page");
const WHATSAPP_LINK = {
  label: "Chat on WhatsApp",
  path: "https://wa.me/918220043041",
  external: true,
};
const SOCIAL_LINKS = [
  {
    label: "Facebook",
    path: "https://www.facebook.com/profile.php?id=61574152816624",
    external: true,
  },
  {
    label: "Instagram",
    path: "https://www.instagram.com/skiezdigital2025/",
    external: true,
  },
  {
    label: "LinkedIn",
    path: "https://www.linkedin.com/company/skiezdigital-marketing/posts/?feedView=all",
    external: true,
  },
];

const SERVICES_QUESTION = "What services do you provide?";
const OTHER_SERVICES = "Other services";

/* ------------------------------------------------------------------
   TOPICS
   - label:     the option text that opens the topic
   - answer:    the bot's reply when the topic opens
   - links:     redirect buttons shown with the answer
   - questions: options shown after the answer
   - responses: bot reply (text + links) for each question
   - isService: adds an "Other services" option
   - parent:    sub-topic that shares its parent's option list
------------------------------------------------------------------- */
const topics = {
  /* ------------------------ SERVICES ------------------------ */
  webDev: {
    label: PAGES.webDev.label,
    isService: true,
    answer:
      "Yes, we can help you with Web Development! We build custom websites, web applications and e-commerce platforms that combine design, technology and strategy. Tap the button below to open the page.",
    links: [pageBtn("webDev")],
    questions: [
      "What web services do you offer?",
      "How long does it take to build a website?",
      "Are your websites mobile-responsive?",
      "Do you provide maintenance after launch?",
      "Can I get a free consultation?",
    ],
    responses: {
      "What web services do you offer?": {
        text: "Our web development services cover custom web applications, e-commerce platforms, CMS integration, performance optimization and ongoing maintenance.",
        links: [pageBtn("webDev")],
      },
      "How long does it take to build a website?": {
        text: "It can take anywhere from a few weeks to several months, depending on the design complexity and your specific requirements.",
        links: [CONTACT_LINK],
      },
      "Are your websites mobile-responsive?": {
        text: "Yes, all the websites we develop are fully responsive and work smoothly on mobile, tablet and desktop.",
        links: [pageBtn("webDev")],
      },
      "Do you provide maintenance after launch?": {
        text: "Yes, we provide ongoing maintenance including regular updates, security patches, backups and performance optimization after launch.",
        links: [pageBtn("webDev")],
      },
      "Can I get a free consultation?": {
        text: "Yes! You can get a free consultation. Reach out through our Contact page or call +91 82200 43041.",
        links: [CONTACT_LINK, WHATSAPP_LINK],
      },
    },
  },

  uiux: {
    label: PAGES.uiux.label,
    isService: true,
    answer:
      "Yes, we can help you with UI/UX Design! We combine research, strategy and aesthetics to design interfaces that engage, convert and inspire. Tap the button below to open the page.",
    links: [pageBtn("uiux")],
    questions: [
      "What does your UI/UX service include?",
      "What is your design process?",
      "Are your designs original?",
      "Can I get a UX audit?",
    ],
    responses: {
      "What does your UI/UX service include?": {
        text: "We offer web design and development, brand identity and strategy, mobile app design and prototyping, UI/UX research and testing, SEO and digital marketing, and content and social media management.",
        links: [pageBtn("uiux")],
      },
      "What is your design process?": {
        text: "Our process has four stages: Discover (research and audits), Define (personas, journey maps and requirements), Design (wireframes, prototypes and visual design) and Validate (usability testing, iteration and engineering handoff).",
        links: [pageBtn("uiux")],
      },
      "Are your designs original?": {
        text: "Yes. Every design we create is 100% custom for your brand. We never copy from others, and we combine ethical design practices with proven frameworks.",
        links: [pageBtn("uiux")],
      },
      "Can I get a UX audit?": {
        text: "Yes! We offer a free 30-minute UX audit with a prioritized roadmap of improvements. You can book it on the UI/UX page or contact us directly.",
        links: [pageBtn("uiux"), CONTACT_LINK],
      },
    },
  },

  mobile: {
    label: PAGES.mobile.label,
    isService: true,
    answer:
      "Yes, we can help you with Mobile App Development! We build native and cross-platform apps for startups and enterprises, from planning and design to development, testing and launch. Tap the button below to open the page.",
    links: [pageBtn("mobile")],
    questions: [
      "Which platforms do you build apps for?",
      "How long does app development take?",
      "What affects the cost of an app?",
      "Do you support apps after launch?",
      "How can I discuss my app idea?",
    ],
    responses: {
      "Which platforms do you build apps for?": {
        text: "We develop native apps for iOS and Android, plus cross-platform apps using frameworks like React Native and Flutter.",
        links: [pageBtn("mobile")],
      },
      "How long does app development take?": {
        text: "It varies from a few weeks to several months, depending on the app's complexity and feature requirements.",
        links: [CONTACT_LINK],
      },
      "What affects the cost of an app?": {
        text: "The cost depends on app complexity, design, features, platform choice and ongoing maintenance needs. Our team can guide you after understanding your requirements.",
        links: [CONTACT_LINK],
      },
      "Do you support apps after launch?": {
        text: "Yes, we offer ongoing maintenance and updates to keep your app compatible, secure and feature-rich after launch.",
        links: [pageBtn("mobile")],
      },
      "How can I discuss my app idea?": {
        text: "You can book a free discovery call. We will review your idea and suggest a roadmap. Use the Contact page or call +91 82200 43041.",
        links: [CONTACT_LINK, WHATSAPP_LINK],
      },
    },
  },

  marketing: {
    label: PAGES.marketing.label,
    isService: true,
    answer:
      "Yes, we can help you grow with Digital Marketing! Please choose the marketing service you need from the options below, or open the Digital Marketing page.",
    links: [pageBtn("marketing")],
    questions: [
      ...MARKETING_SUB_KEYS.map((key) => PAGES[key].label),
      "How soon will I see results?",
    ],
    responses: {
      "How soon will I see results?": {
        text: "You can usually expect measurable improvements in 4–8 weeks for paid campaigns and 3–6 months for organic SEO work.",
        links: [pageBtn("marketing")],
      },
    },
  },

  /* Digital marketing sub-services */
  ...Object.fromEntries(
    MARKETING_SUB_KEYS.map((key) => [
      key,
      {
        label: PAGES[key].label,
        parent: "marketing",
        answer: `Yes, we can do ${PAGES[key].label} for you! ${PAGES[key].description} Tap the button below to open the page.`,
        links: [pageBtn(key)],
        questions: [],
        responses: {},
      },
    ])
  ),

  /* ------------------------ ABOUT ------------------------ */
  about: {
    label: "About Skiez Digital",
    answer:
      "Skiez Digital is a digital marketing agency from Chengalpattu / Chennai. Since 2013 we have helped brands strengthen their online presence with creativity, strategy and measurable results. Choose a question below to know more.",
    links: [pageBtn("about")],
    questions: [
      "Who is Skiez Digital?",
      "Since when are you in business?",
      "What makes Skiez Digital different?",
      "What is your mission?",
      "Do you use ethical marketing methods?",
      "Will I get project reports?",
      "How can I work with you?",
      "Where can I read your blog?",
      "Where are your Privacy Policy and Terms?",
    ],
    responses: {
      "Who is Skiez Digital?": {
        text: "Skiez Digital is a digital agency that blends digital marketing, social media, content marketing, Meta Ads and web development expertise to drive long-term online growth for modern businesses.",
        links: [pageBtn("about")],
      },
      "Since when are you in business?": {
        text: "Skiez Digital has been helping brands strengthen their online presence since 2013.",
        links: [pageBtn("about")],
      },
      "What makes Skiez Digital different?": {
        text: "We focus on proven results, transparency with detailed reports, a client-first approach, an experienced team that keeps up with the latest trends, and ethical white-hat methods.",
        links: [pageBtn("about")],
      },
      "What is your mission?": {
        text: "Our mission is to empower your brand through creativity, strategy and measurable outcomes that make a difference.",
        links: [pageBtn("about")],
      },
      "Do you use ethical marketing methods?": {
        text: "Yes. We follow white-hat methods and genuine marketing practices that protect your brand's credibility and ensure sustainable success.",
        links: [pageBtn("about")],
      },
      "Will I get project reports?": {
        text: "Yes. You will always know what is happening. We provide detailed reports, honest insights and clear communication throughout every project.",
        links: [pageBtn("about")],
      },
      "How can I work with you?": {
        text: "Just tell us about your project. You can contact our team through the Contact page, on WhatsApp, or choose 'Talk to our team' below.",
        links: [CONTACT_LINK, WHATSAPP_LINK],
      },
      "Where can I read your blog?": {
        text: "Our latest articles and updates are on our blog.",
        links: [go("blog", "Visit our Blog")],
      },
      "Where are your Privacy Policy and Terms?": {
        text: "You can read both on their pages.",
        links: [pageBtn("privacy"), pageBtn("terms")],
      },
    },
  },

  /* ------------------------ CONTACT ------------------------ */
  contact: {
    label: "Contact Us",
    answer:
      "You can reach our team on +91 82200 43041 (call or WhatsApp) or at info@skiezdigital.com. Choose a question below for more details, or tap a button.",
    links: [CONTACT_LINK, WHATSAPP_LINK],
    questions: [
      "What is your phone number?",
      "What is your email address?",
      "Where is your office?",
      "How soon will you reply?",
      "Can I send a message from the website?",
      "Can I chat on WhatsApp?",
      "Can I get a free consultation?",
      "Where can I follow you on social media?",
    ],
    responses: {
      "What is your phone number?": {
        text: "You can call or WhatsApp us on +91 82200 43041.",
        links: [WHATSAPP_LINK, CONTACT_LINK],
      },
      "What is your email address?": {
        text: "You can email us at info@skiezdigital.com.",
        links: [CONTACT_LINK],
      },
      "Where is your office?": {
        text: "Our office is at No: 81/5, 6th Street, Shanthi Nagar, Chengalpattu District, Tamil Nadu 603 003, India.",
        links: [CONTACT_LINK],
      },
      "How soon will you reply?": {
        text: "We typically reply within 24–48 hours.",
        links: [CONTACT_LINK],
      },
      "Can I send a message from the website?": {
        text: "Yes! Use the contact form on our Contact page, or choose 'Talk to our team' below to share your details right here.",
        links: [CONTACT_LINK],
      },
      "Can I chat on WhatsApp?": {
        text: "Yes! You can chat with us on WhatsApp at +91 82200 43041.",
        links: [WHATSAPP_LINK],
      },
      "Can I get a free consultation?": {
        text: "Yes! We offer a free consultation for websites, a free strategy call for digital marketing, a free discovery call for mobile apps and a free 30-minute UX audit. Contact us to book.",
        links: [CONTACT_LINK, WHATSAPP_LINK],
      },
      "Where can I follow you on social media?": {
        text: "You can find us on Facebook, Instagram and LinkedIn.",
        links: SOCIAL_LINKS,
      },
    },
  },

  /* ------------------------ CAREERS ------------------------ */
  careers: {
    label: "Careers",
    answer:
      "Skiez Digital offers jobs, internships and trainee programs. You can see the details and apply on our Careers page.",
    links: [pageBtn("careers")],
    questions: [
      "What job openings are available?",
      "Do you offer internships?",
      "Do you offer trainee programs?",
      "How can I apply?",
    ],
    responses: {
      "What job openings are available?": {
        text: "Current job openings include Direct Marketing Executive and Telemarketing Executive. The Careers page always shows the latest list.",
        links: [pageBtn("careers")],
      },
      "Do you offer internships?": {
        text: "Yes! Internships are available in UI/UX Design, MERN Stack Development, Digital Marketing and Flutter Development.",
        links: [pageBtn("careers")],
      },
      "Do you offer trainee programs?": {
        text: "Yes! We have 6-month trainee programs in Full Stack Web Development, UI/UX Design, Digital Marketing and Mobile App Development (Flutter).",
        links: [pageBtn("careers")],
      },
      "How can I apply?": {
        text: "Open the Careers page, choose a job, internship or trainee program and use the Apply button.",
        links: [pageBtn("careers")],
      },
    },
  },

  /* ------------------------ OUR WORK ------------------------ */
  work: {
    label: "Our Work",
    answer:
      "You can see the projects we have worked on in the Our Work section of our Home page.",
    links: [go("work", "See Our Work")],
    questions: ["Can you build something similar for me?"],
    responses: {
      "Can you build something similar for me?": {
        text: "Yes! Share your requirements with our team and we will discuss the best approach for your project.",
        links: [CONTACT_LINK],
      },
    },
  },

  /* ------------------------ ALL PAGES ------------------------ */
  pages: {
    label: "Website Pages",
    answer:
      "Here are all the pages of our website. Tap a button to open the page you need.",
    links: Object.values(PAGES).map((page) => ({
      label: page.label,
      path: page.path,
      external: !!page.external,
    })),
    questions: [SERVICES_QUESTION, "About Skiez Digital", "Contact Us", "Careers"],
    responses: {},
  },
};

const labelToTopic = Object.fromEntries(
  Object.entries(topics).map(([key, topic]) => [topic.label, key])
);

const serviceLabels = SERVICE_KEYS.map((key) => topics[key].label);

const mainOptions = [
  SERVICES_QUESTION,
  "About Skiez Digital",
  "Contact Us",
  "Careers",
  "Our Work",
  "Website Pages",
];

const baseTopic = (key) =>
  topics[key].parent ? topics[topics[key].parent] : topics[key];

const topicOptions = (key) => {
  const base = baseTopic(key);
  return [
    ...new Set([
      ...base.questions,
      ...(base.isService ? [OTHER_SERVICES] : []),
      "Talk to our team",
      "Main menu",
    ]),
  ];
};

const WELCOME_TEXT =
  "Hello! Welcome to Skiez Digital. 👋 How can we help you today?";

/* Redirect buttons:
   - external links open in a new tab
   - internal links use the router (supports "/#section" jumps)
   - plain link fallback if the chatbot is ever rendered outside a Router */
const ExternalNavButton = ({ item, onNavigate }) => (
  <a
    className="skiez-link-button"
    href={item.path}
    target="_blank"
    rel="noopener noreferrer"
    onClick={onNavigate}
  >
    {item.label}
    <ArrowUpRight size={13} />
  </a>
);

const RouterNavButton = ({ item, onNavigate }) => {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      className="skiez-link-button"
      onClick={() => {
        const [pathname, hash] = item.path.split("#");
        navigate(pathname || "/");

        if (hash) {
          setTimeout(() => {
            document
              .getElementById(hash)
              ?.scrollIntoView({ behavior: "smooth" });
          }, 700);
        }

        onNavigate();
      }}
    >
      {item.label}
      <ArrowUpRight size={13} />
    </button>
  );
};

const PlainNavButton = ({ item, onNavigate }) => (
  <a className="skiez-link-button" href={item.path} onClick={onNavigate}>
    {item.label}
    <ArrowUpRight size={13} />
  </a>
);

const NavButton = (props) => {
  const inRouter = useInRouterContext();

  if (props.item.external) {
    return <ExternalNavButton {...props} />;
  }

  return inRouter ? (
    <RouterNavButton {...props} />
  ) : (
    <PlainNavButton {...props} />
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const idRef = useRef(1);
  const [messages, setMessages] = useState([
    { id: 0, sender: "bot", text: WELCOME_TEXT },
  ]);
  const [options, setOptions] = useState(mainOptions);
  const [currentTopic, setCurrentTopic] = useState(null);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const messagesRef = useRef(null);

  /* Keep the wheel / touch scrolling inside the chat.
     Smooth-scroll scripts on the page (like Lenis) listen on the window
     and would otherwise block the chat from scrolling. */
  useEffect(() => {
    const el = messagesRef.current;
    if (!isOpen || !el) return undefined;

    const stop = (e) => e.stopPropagation();
    el.addEventListener("wheel", stop, { passive: true });
    el.addEventListener("touchmove", stop, { passive: true });

    return () => {
      el.removeEventListener("wheel", stop);
      el.removeEventListener("touchmove", stop);
    };
  }, [isOpen]);

  /* Bring the latest bot reply into view after an option is selected.
     Keeping the reply near the top leaves its full text visible above the
     updated option list, even when that list is long on mobile. */
  useEffect(() => {
    if (!isOpen) return undefined;

    const id = requestAnimationFrame(() => {
      const el = messagesRef.current;
      if (!el) return;

      const replies = el.querySelectorAll(".skiez-bot-row");
      const latestReply = replies[replies.length - 1];
      if (!latestReply) return;

      const containerTop = el.getBoundingClientRect().top;
      const replyTop = latestReply.getBoundingClientRect().top;
      el.scrollTo({
        top: el.scrollTop + replyTop - containerTop - 10,
        behavior: "smooth",
      });
    });

    return () => cancelAnimationFrame(id);
  }, [messages, options, showLeadForm, isOpen]);

  const nextId = () => {
    idRef.current += 1;
    return idRef.current;
  };

  const addBotMessage = (text, links = []) => {
    setMessages((previous) => [
      ...previous,
      { id: nextId(), sender: "bot", text, links },
    ]);
  };

  const addUserMessage = (text) => {
    setMessages((previous) => [
      ...previous,
      { id: nextId(), sender: "user", text },
    ]);
  };

  const handleNavigate = () => {
    if (window.innerWidth <= 480) {
      setIsOpen(false);
    }
  };

  const showTopic = (topicKey) => {
    const selectedTopic = topics[topicKey];

    setCurrentTopic(topicKey);
    addBotMessage(selectedTopic.answer, selectedTopic.links);
    setOptions(topicOptions(topicKey));
  };

  /* "What services do you provide?" -> services appear as options */
  const showServicesMenu = () => {
    setCurrentTopic(null);
    addBotMessage(
      "We provide the services below. Please choose the service you are interested in.",
      [go("services", "View all services")]
    );
    setOptions([...serviceLabels, "Talk to our team", "Main menu"]);
  };

  const handleOptionClick = (option) => {
    addUserMessage(option);

    if (option === "Main menu") {
      setCurrentTopic(null);
      setOptions(mainOptions);
      addBotMessage("What would you like to know about?");
      return;
    }

    if (option === "Talk to our team") {
      addBotMessage(
        "Please share your contact details and requirements. Our team can follow up with you."
      );
      setShowLeadForm(true);
      setOptions([]);
      return;
    }

    if (option === SERVICES_QUESTION || option === OTHER_SERVICES) {
      showServicesMenu();
      return;
    }

    if (currentTopic && topics[currentTopic]) {
      const reply = baseTopic(currentTopic).responses[option];

      if (reply) {
        addBotMessage(reply.text, reply.links);
        setOptions(topicOptions(currentTopic));
        return;
      }
    }

    if (labelToTopic[option]) {
      showTopic(labelToTopic[option]);
      return;
    }

    addBotMessage("Please select one of the options below so I can help you.");
    setOptions(mainOptions);
  };

  const handleRestart = () => {
    setCurrentTopic(null);
    setShowLeadForm(false);
    setIsSubmitting(false);
    idRef.current = 0;
    setMessages([{ id: 0, sender: "bot", text: WELCOME_TEXT }]);
    setOptions(mainOptions);
  };

  const handleLeadChange = (e) => {
    const { name, value } = e.target;
    setLead((previous) => ({ ...previous, [name]: value }));
  };

  const handleLeadCancel = () => {
    setShowLeadForm(false);
    addBotMessage("No problem! What would you like to know about?");
    setOptions(mainOptions);
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      await api.post("/chatbot/leads", {
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        message: lead.message,
      });

      setMessages((previous) => [
        ...previous,
        {
          id: nextId(),
          sender: "user",
          text: `Name: ${lead.name}\nEmail: ${lead.email}\nPhone: ${lead.phone}\nRequirement: ${lead.message}`,
        },
        {
          id: nextId(),
          sender: "bot",
          text: "Thank you for sharing your details! Our team will be happy to assist you.",
          links: [],
        },
      ]);

      setShowLeadForm(false);
      setOptions(["Main menu"]);
      setLead({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Lead submission failed:", error);
      addBotMessage("Sorry, we couldn't submit your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {isOpen && (
        <div className="skiez-chat-window">
          <div className="skiez-chat-header">
            <div className="skiez-chat-brand">
              <div className="skiez-chat-avatar">
                <img
                  src="/skiez-logo.png"
                  alt="Skiez Digital"
                  className="skiez-logo-img"
                />
              </div>

              <div>
                <h3>Skiez Digital</h3>
                <span>
                  <span className="skiez-online-dot" />
                  Online Assistant
                </span>
              </div>
            </div>

            <button
              type="button"
              className="skiez-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <X size={21} />
            </button>
          </div>

          {/* ONE scroll area: messages + options (or the lead form) */}
          <div
            className="skiez-chat-messages"
            ref={messagesRef}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
          >
            <div className="skiez-chat-date">Welcome to Skiez Digital</div>

            {messages.map((message) => (
              <div
                key={message.id}
                className={`skiez-message-row ${
                  message.sender === "user" ? "skiez-user-row" : "skiez-bot-row"
                }`}
              >
                {message.sender === "bot" && (
                  <div className="skiez-message-avatar">
                    <img
                      src={botAvatar}
                      alt="Skiez Bot"
                      className="skiez-logo-img"
                    />
                  </div>
                )}

                <div
                  className={`skiez-message ${
                    message.sender === "user"
                      ? "skiez-user-message"
                      : "skiez-bot-message"
                  }`}
                >
                  {message.text}

                  {message.sender === "bot" &&
                    message.links &&
                    message.links.length > 0 && (
                      <div className="skiez-message-links">
                        {message.links.map((item) => (
                          <NavButton
                            key={item.path + item.label}
                            item={item}
                            onNavigate={handleNavigate}
                          />
                        ))}
                      </div>
                    )}
                </div>
              </div>
            ))}

            {showLeadForm ? (
              <form className="skiez-lead-form" onSubmit={handleLeadSubmit}>
                <button
                  type="button"
                  className="skiez-lead-back"
                  onClick={handleLeadCancel}
                >
                  <ChevronLeft size={14} />
                  Back
                </button>

                <h4>Let's Talk About Your Project</h4>

                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={lead.name}
                  onChange={handleLeadChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={lead.email}
                  onChange={handleLeadChange}
                  required
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Mobile Number"
                  value={lead.phone}
                  onChange={handleLeadChange}
                  pattern="[0-9+\-\s()]{7,20}"
                  title="Please enter a valid phone number"
                  required
                />

                <textarea
                  name="message"
                  placeholder="Tell us about your requirement"
                  value={lead.message}
                  onChange={handleLeadChange}
                  rows="3"
                  required
                />

                <button
                  type="submit"
                  className="skiez-lead-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Details"}
                  <Send size={14} />
                </button>
              </form>
            ) : (
              <div className="skiez-chat-options">
                <p>Choose an option to continue</p>

                <div className="skiez-option-list">
                  {options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className="skiez-option-button"
                      onClick={() => handleOptionClick(option)}
                    >
                      {option}
                      <Send size={13} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Fixed footer: always visible */}
          <div className="skiez-chat-footer">
            <button
              type="button"
              onClick={handleRestart}
              className="skiez-restart-button"
            >
              <ChevronLeft size={14} />
              Start again
            </button>

            <span>Powered by Skiez Digital</span>
          </div>
        </div>
      )}

      <button
        type="button"
        className={`skiez-chat-toggle ${
          isOpen ? "skiez-chat-toggle-open" : ""
        }`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        title="Chat with us"
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={26} />}
      </button>
    </>
  );
};

export default Chatbot;
