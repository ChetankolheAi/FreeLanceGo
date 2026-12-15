
import { useState } from "react";
import robo from "./image.png";

import {
  X,
  Send,
  Bot,
  Sparkles,
} from "lucide-react";

function RobotAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hey there! 👋 Welcome to FreelanceGo. I'm your virtual assistant. How can I help you today?",
    },
  ]);

  const getBotResponse = (text) => {
    const query = text.toLowerCase();

    if (query.includes("project") || query.includes("work")) {
      return "You can explore available freelance projects, submit proposals and track your work from your Freelancer Dashboard. 🚀";
    }

    if (
      query.includes("payment") ||
      query.includes("money") ||
      query.includes("escrow")
    ) {
      return "FreelanceGo uses an escrow-based payment workflow. Funds are held and released according to the contract and milestone approval process.";
    }

    if (query.includes("client") || query.includes("hire")) {
      return "Clients can post projects, browse freelancer profiles, review proposals and hire freelancers through contracts.";
    }

    if (query.includes("proposal") || query.includes("bid")) {
      return "You can submit proposals to open projects with your bid amount, delivery time and cover letter. Track their status in My Proposals.";
    }

    if (query.includes("contract") || query.includes("milestone")) {
      return "Once a client accepts your proposal, a contract can be created. You can track milestones, submit deliverables and monitor payments.";
    }

    if (
      query.includes("hello") ||
      query.includes("hi") ||
      query.includes("hey")
    ) {
      return "Hey! Great to see you here. 😊 What would you like to know about FreelanceGo?";
    }

    return "That's a great question! I'm the FreelanceGo virtual assistant. Ask me about projects, proposals, contracts, milestones, clients or payments. 😊";
  };

  const handleSend = (e) => {
    e.preventDefault();

    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    const userMessage = {
      sender: "user",
      text: trimmedMessage,
    };

    const botMessage = {
      sender: "bot",
      text: getBotResponse(trimmedMessage),
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      botMessage,
    ]);

    setMessage("");
  };

  const quickQuestions = [
    "How do I find projects?",
    "How do payments work?",
    "How do proposals work?",
  ];

  return (
    <>
      {/* CHAT WINDOW */}
      {isOpen && (
        <div className="fixed bottom-5 right-[215px] z-[100000] flex h-[430px] w-[calc(100vw-230px)] max-w-[360px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#080808] font-outfit shadow-[0_0_45px_rgba(0,0,0,0.9),0_0_15px_rgba(255,255,255,0.08)] animate-in fade-in slide-in-from-right-4 duration-300 sm:right-[220px] sm:w-[360px]">

          {/* HEADER */}
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#292929] via-[#171717] to-[#090909] px-4 py-4">

            <div className="flex items-center gap-3">

              <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-white to-gray-400 p-1 shadow-[0_0_18px_rgba(255,255,255,0.15)]">
                <img
                  src={robo}
                  alt="FreelanceGo Robot"
                  className="h-full w-full rounded-lg object-cover"
                />

                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-black bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
              </div>

              <div>
                <h3 className="text-sm font-bold tracking-wide text-white">
                  FreelanceGo Assistant
                </h3>

                <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-gray-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                  Online · Virtual Assistant
                </p>
              </div>

            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-gray-400 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              aria-label="Close chatbot"
            >
              <X size={18} />
            </button>

          </div>

          {/* CHAT MESSAGES */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.045),transparent_65%)] p-4">

            <div className="mb-3 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[3px] text-gray-600">
              <Sparkles size={12} />
              FreelanceGo Support
            </div>

            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${
                  item.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                {item.sender === "bot" && (
                  <div className="mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br from-[#333] to-[#111] text-white shadow-md">
                    <Bot size={15} />
                  </div>
                )}

                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-3 text-xs leading-5 shadow-lg ${
                    item.sender === "user"
                      ? "rounded-br-sm border border-white/40 bg-gradient-to-br from-white to-gray-300 font-medium text-black shadow-[0_4px_15px_rgba(255,255,255,0.12)]"
                      : "rounded-bl-sm border border-white/10 bg-gradient-to-br from-[#292929] to-[#151515] text-gray-200 shadow-[0_4px_15px_rgba(0,0,0,0.5)]"
                  }`}
                >
                  {item.text}
                </div>

              </div>
            ))}

          </div>

          {/* QUICK QUESTIONS */}
          {messages.length === 1 && (
            <div className="border-t border-white/5 bg-[#101010] px-4 pb-3 pt-3">

              <p className="mb-2 text-[10px] font-semibold tracking-widest text-gray-500">
                QUICK QUESTIONS
              </p>

              <div className="flex flex-wrap gap-2">

                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => setMessage(question)}
                    className="rounded-full border border-white/15 bg-gradient-to-b from-[#292929] to-[#171717] px-3 py-2 text-[10px] text-gray-300 shadow-md transition hover:border-white/40 hover:text-white"
                  >
                    {question}
                  </button>
                ))}

              </div>
            </div>
          )}

          {/* INPUT */}
          <form
            onSubmit={handleSend}
            className="border-t border-white/10 bg-[#090909] p-3"
          >

            <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-gradient-to-b from-[#202020] to-[#111] px-3 py-2 shadow-inner transition focus-within:border-white/40">

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask me anything..."
                className="min-w-0 flex-1 bg-transparent text-xs text-white outline-none placeholder:text-gray-600"
              />

              <button
                type="submit"
                disabled={!message.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-gradient-to-br from-white to-gray-400 text-black shadow-[0_0_12px_rgba(255,255,255,0.12)] transition hover:scale-105 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-30"
                aria-label="Send message"
              >
                <Send size={14} />
              </button>

            </div>

            <p className="mt-2 text-center text-[9px] tracking-wide text-gray-600">
              POWERED BY FREELANCEGO ASSISTANT
            </p>

          </form>

        </div>
      )}

      {/* ROBOT LAUNCHER */}
      <div className="fixed bottom-2 right-2 z-[99999] h-[260px] w-[260px] sm:h-[200px] sm:w-[200px]">

        <iframe
          src="https://my.spline.design/genkubgreetingrobot-G4R4TQc3L9cJdLBSy5ix0KJv/"
          frameBorder="0"
          width="100%"
          height="100%"
          title="FreelanceGo Robot Assistant"
          className="pointer-events-none"
        />

        {/* CLICKABLE ROBOT */}
        <button
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
          className="absolute inset-0 z-10 cursor-pointer rounded-full"
        />

        {/* ROBOT LABEL */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 flex h-8 w-[75%] -translate-x-1/2 -translate-y-6 items-center justify-center rounded-lg border border-white/20 bg-gradient-to-b from-[#242424]/95 to-[#080808]/95 text-[10px] font-bold tracking-[1.5px] text-white  backdrop-blur-xl">

          <span className="mr-2 h-1.5 w-1.5 animate-pulse rounded-full bg-red-500 shadow-[0_0_12px_3px_rgba(239,68,68,0.8)]" />

          {isOpen ? "CHAT OPEN" : "24×7 CHATBOT"}

        </div>

      </div>
    </>
  );
}

export default RobotAssistant;
