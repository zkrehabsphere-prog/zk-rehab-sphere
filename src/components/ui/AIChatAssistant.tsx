import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Bot, PhoneCall } from 'lucide-react';

interface ChatMessage {
  sender: 'bot' | 'user';
  text: string;
}

export const AIChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    { sender: 'bot', text: 'Hello! I am your ZK Rehab AI assistant. How can I help you recover today?' }
  ]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, isOpen]);

  const quickPrompts = [
    { label: 'Ask about pain', response: 'Our certified therapists specialize in relieving joint, spinal, and nerve pains. We conduct mechanical diagnosis and decompression exercises directly at home. Tell us, where does it hurt?' },
    { label: 'Book visit', response: 'You can book a Home Visit instantly! Click the "Book Visit" button in the menu or call us at +91 7340820883. We will assign a specialist to visit you today.' },
    { label: 'Check price', response: 'Our physiotherapy sessions start at highly affordable rates (₹500-₹800 per session). There are zero hidden travel costs. We also offer discounted monthly neuro-rehab packages.' }
  ];

  const handlePromptClick = (label: string, response: string) => {
    setChatHistory((prev) => [
      ...prev,
      { sender: 'user', text: label },
      { sender: 'bot', text: response }
    ]);
  };

  return (
    <>
      {/* Floating Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-[164px] right-4 left-4 sm:left-auto sm:right-6 sm:w-[360px] md:bottom-6 md:right-24 z-[10002] h-[min(400px,calc(100dvh-17rem))] md:h-[min(460px,calc(100dvh-9rem))] rounded-3xl border border-border-subtle bg-bg-surface shadow-2xl flex flex-col overflow-hidden pointer-events-auto"
          >
            {/* Header */}
            <div className="p-4 bg-brand-primary text-brand-primary-text flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center">
                  <Bot size={18} className="text-brand-primary-text" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-brand-primary-text">ZK Rehab Assistant</h4>
                  <span className="text-[10px] text-brand-primary-text/90 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-black/10 text-brand-primary-text transition-all cursor-pointer"
                aria-label="Close chat assistant"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 min-h-0 p-4 overflow-y-auto space-y-3 bg-bg-primary">
              {chatHistory.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed font-medium ${
                      msg.sender === 'user'
                        ? 'bg-brand-primary text-brand-primary-text rounded-tr-none'
                        : 'bg-bg-secondary border border-border-subtle text-text-primary rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts Options */}
            <div className="p-3 border-t border-border-subtle space-y-2 bg-bg-surface shrink-0">
              <span className="text-[10px] text-text-secondary font-black uppercase block px-1">Quick Actions</span>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => handlePromptClick(p.label, p.response)}
                    className="px-3 py-1.5 rounded-xl bg-brand-soft border border-brand-primary/20 text-[10px] sm:text-xs font-extrabold text-brand-primary hover:bg-brand-primary hover:text-brand-primary-text transition-all cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Footer Form */}
            <div className="p-3 border-t border-border-subtle flex gap-2 bg-bg-secondary shrink-0">
              <a
                href="tel:+917340820883"
                className="p-2.5 rounded-xl bg-accent-cta text-accent-cta-text hover:bg-accent-cta-hover transition-all flex items-center justify-center shrink-0"
                title="Call Hotline"
              >
                <PhoneCall size={16} />
              </a>
              <div className="flex-1 text-[11px] text-text-secondary font-bold flex items-center justify-center border border-border-subtle rounded-xl px-2.5 bg-bg-surface">
                Need help? Call +91 7340820883
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <div className="fixed bottom-24 md:bottom-40 right-4 md:right-6 z-[9998] pointer-events-auto">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Open ZK Rehab AI Assistant"
          className="w-14 h-14 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-brand-primary-text flex items-center justify-center shadow-lg hover:shadow-xl transition-all border border-white/25 cursor-pointer"
        >
          {isOpen ? <X size={22} className="stroke-[2.5]" /> : <MessageSquare size={22} className="stroke-[2.5]" />}
        </motion.button>
      </div>
    </>
  );
};
