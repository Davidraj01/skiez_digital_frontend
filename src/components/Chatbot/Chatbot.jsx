
import React, { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  ChevronLeft,
} from "lucide-react";
import "./Chatbot.css";
import { api } from "../../lib/api";

const topics = {
  "Web Development": {
    answer:
      "We build modern, responsive and user-friendly websites for businesses. Our services include business websites, custom web applications and e-commerce websites.",
    questions: [
      "What services do you offer?",
      "How long does development take?",
      "Can I get a custom website?",
    ],
    responses: {
      "What services do you offer?":
        "We offer business websites, e-commerce websites, custom web applications and website maintenance.",
      "How long does development take?":
        "The timeline depends on the project requirements and features. Our team can discuss the estimated timeline after understanding your needs.",
      "Can I get a custom website?":
        "Yes! We can develop a website based on your business requirements, design preferences and functionality needs.",
    },
  },

  "UI/UX Design": {
    answer:
      "We create attractive, simple and user-friendly designs that improve the experience of your website or application.",
    questions: [
      "What is included in UI/UX design?",
      "Do you redesign existing websites?",
    ],
    responses: {
      "What is included in UI/UX design?":
        "Our UI/UX services include user research, wireframes, interface design, prototypes and user experience improvements.",
      "Do you redesign existing websites?":
        "Yes! We can review your existing website and suggest or create an improved design.",
    },
  },

  "Mobile App Development": {
    answer:
      "We help businesses build mobile applications with useful features and user-friendly interfaces.",
    questions: [
      "Do you develop Android apps?",
      "Can you develop custom apps?",
    ],
    responses: {
      "Do you develop Android apps?":
        "We can discuss your Android application requirements and recommend a suitable development approach.",
      "Can you develop custom apps?":
        "Yes! We can discuss your business idea, required features and application requirements.",
    },
  },

  "Digital Marketing": {
    answer:
      "We help businesses improve their online presence through digital marketing services.",
    questions: [
      "What marketing services do you provide?",
      "Can you improve website visibility?",
    ],
    responses: {
      "What marketing services do you provide?":
        "Our digital marketing services include SEO and online marketing solutions based on your business goals.",
      "Can you improve website visibility?":
        "Yes! We can discuss SEO strategies and other suitable ways to improve your online visibility.",
    },
  },

  "Other Enquiries": {
    answer:
      "Sure! We would be happy to understand your requirements. Please contact our team so we can assist you.",
    questions: [
      "How can I contact your team?",
      "Main menu",
    ],
    responses: {
      "How can I contact your team?":
        "You can reach our team through the Contact page on our website.",
    },
  },
};

const mainOptions = [
  "Web Development",
  "UI/UX Design",
  "Mobile App Development",
  "Digital Marketing",
  "Other Enquiries",
];

const Chatbot = () => {
  
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! Welcome to Skiez Digital. 👋 How can we help you today?",
    },
  ]);
  const [options, setOptions] = useState(mainOptions);
  const [currentTopic, setCurrentTopic] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const messagesEndRef = useRef(null);
  useEffect(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [messages]);

  const addBotMessage = (text) => {
    setMessages((previous) => [
      ...previous,
      { sender: "bot", text },
    ]);
  };

  const handleOptionClick = (option) => {
    setMessages((previous) => [
      ...previous,
      { sender: "user", text: option },
    ]);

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

    if (topics[option]) {
      const selectedTopic = topics[option];

      setCurrentTopic(option);
      addBotMessage(selectedTopic.answer);
      setOptions([
        ...selectedTopic.questions,
        "Talk to our team",
        "Main menu",
      ]);
      return;
    }

    if (currentTopic && topics[currentTopic].responses[option]) {
      addBotMessage(topics[currentTopic].responses[option]);
      setOptions([
        ...topics[currentTopic].questions,
        "Talk to our team",
        "Main menu",
      ]);
      return;
    }

    addBotMessage(
      "Please select one of the options below so I can help you."
    );
    setOptions(mainOptions);
  };

  const handleRestart = () => {
    setCurrentTopic(null);
    setMessages([
      {
        sender: "bot",
        text: "Hello! Welcome to Skiez Digital. 👋 How can we help you today?",
      },
    ]);
    setOptions(mainOptions);
  };
  const handleLeadChange = (e) => {
    const { name, value } = e.target;

    setLead((previous) => ({
        ...previous,
        [name]: value,
    }));
  };


const handleLeadSubmit = async (e) => {
  e.preventDefault();

  try {
    // Send customer details to the backend
    await api.post("/chatbot/leads", {
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      message: lead.message,
    });

    // Show messages only after successful database submission
    setMessages((previous) => [
      ...previous,
      {
        sender: "user",
        text: `Name: ${lead.name}\nEmail: ${lead.email}\nPhone: ${lead.phone}\nRequirement: ${lead.message}`,
      },
      {
        sender: "bot",
        text: "Thank you for sharing your details! Our team will be happy to assist you.",
      },
    ]);

    setShowLeadForm(false);
    setOptions(["Main menu"]);

    // Clear the form
    setLead({
      name: "",
      email: "",
      phone: "",
      message: "",
    });

  } catch (error) {
    console.error("Lead submission failed:", error);

    setMessages((previous) => [
      ...previous,
      {
        sender: "bot",
        text: "Sorry, we couldn't submit your enquiry. Please try again.",
      },
    ]);
  }
};




  return (
    <>
      {isOpen && (
        <div className="skiez-chat-window">
          <div className="skiez-chat-header">
            <div className="skiez-chat-brand">
              <div className="skiez-chat-avatar">
                <Bot size={23} />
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
              className="skiez-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <X size={21} />
            </button>
          </div>

          <div className="skiez-chat-messages">
            <div className="skiez-chat-date">
              Welcome to Skiez Digital
            </div>

            {messages.map((message, index) => (
              <div
                key={index}
                className={`skiez-message-row ${
                  message.sender === "user"
                    ? "skiez-user-row"
                    : "skiez-bot-row"
                }`}
              >
                {message.sender === "bot" && (
                  <div className="skiez-message-avatar">
                    <Bot size={16} />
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
                </div>
                <div ref={messagesEndRef} />
              </div>
            ))}

            {isTyping && (
              <div className="skiez-typing">Typing...</div>
            )}
          </div>

          {showLeadForm ? (
  <form
    className="skiez-lead-form"
    onSubmit={handleLeadSubmit}
  >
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

    <button type="submit" className="skiez-lead-submit">
      Submit Details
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

          <div className="skiez-chat-footer">
            <button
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
