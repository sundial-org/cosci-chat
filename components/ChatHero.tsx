'use client';

import { useState, useEffect } from 'react';
import { Send, Paperclip } from 'lucide-react';

export default function ChatHero() {
  const [message, setMessage] = useState('');
  const [placeholderText, setPlaceholderText] = useState('');
  const [currentExampleIndex, setCurrentExampleIndex] = useState(0);

  const examples = [
    "What are the latest advances in protein folding?",
    "Help me design an experiment for RNA sequencing...",
    "Summarize recent papers on climate modeling...",
    "What statistical methods work best for small sample sizes?",
    "Explain the mechanism behind CRISPR-Cas9 editing...",
    "Compare deep learning architectures for image segmentation...",
  ];

  useEffect(() => {
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const type = () => {
      const currentExample = examples[currentExampleIndex];

      if (!isDeleting && charIndex <= currentExample.length) {
        setPlaceholderText(currentExample.substring(0, charIndex));
        charIndex++;
        timeoutId = setTimeout(type, 45);
      } else if (!isDeleting && charIndex > currentExample.length) {
        timeoutId = setTimeout(() => {
          isDeleting = true;
          type();
        }, 2200);
      } else if (isDeleting && charIndex >= 0) {
        setPlaceholderText(currentExample.substring(0, charIndex));
        charIndex--;
        timeoutId = setTimeout(type, 25);
      } else if (isDeleting && charIndex < 0) {
        isDeleting = false;
        charIndex = 0;
        setCurrentExampleIndex((prev) => (prev + 1) % examples.length);
      }
    };

    type();
    return () => clearTimeout(timeoutId);
  }, [currentExampleIndex]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    // Placeholder - would integrate with actual chat backend
    setMessage('');
  };

  return (
    <section className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center px-4 sm:px-6 lg:px-8 pt-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center mt-16 sm:mt-24 w-full">
          {/* Heading */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-light tracking-tight text-gray-900 mb-6 px-2 animate-fade-in-up"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            Research with <span className="font-bold italic">AI</span>
          </h1>
          <p
            className="text-lg sm:text-xl text-gray-600 mb-12 max-w-2xl mx-auto animate-fade-in-up-delay-1"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            Ask questions, explore ideas, and accelerate your research
          </p>

          {/* Chat Input */}
          <div className="max-w-3xl mx-auto animate-fade-in-up-delay-2">
            <form onSubmit={handleSubmit}>
              <div
                className="bg-white/25 backdrop-blur-2xl border border-white/40 rounded-2xl p-3 sm:p-4 shadow-lg transition-all hover:shadow-xl hover:border-white/50"
                style={{ boxShadow: '0 8px 32px -8px rgba(0, 0, 0, 0.1)' }}
              >
                <div className="flex flex-col gap-3">
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={placeholderText || "Ask a research question..."}
                    className="w-full px-5 py-4 bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-sm sm:text-base placeholder-gray-500/60 font-normal text-gray-900 resize-none min-h-[80px]"
                    style={{ outline: 'none', boxShadow: 'none', fontFamily: "'Inter', sans-serif" }}
                    rows={3}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit(e);
                      }
                    }}
                  />

                  {/* Bottom Row */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <span style={{ fontFamily: 'Georgia, serif' }}>Shift + Enter for new line</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        className="flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-200 hover:bg-white/40 text-gray-600"
                        aria-label="Attach files"
                        title="Attach files"
                      >
                        <Paperclip className="w-4 h-4" />
                      </button>
                      <button
                        type="submit"
                        disabled={!message.trim()}
                        className="px-5 py-2.5 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-black flex items-center gap-2"
                        style={{ fontFamily: 'Georgia, serif' }}
                      >
                        Send
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Subtle feature pills */}
          <div className="mt-10 flex flex-wrap justify-center gap-3 animate-fade-in-up-delay-3">
            {['Literature Review', 'Data Analysis', 'Hypothesis Generation', 'Paper Writing'].map((feature) => (
              <span
                key={feature}
                className="px-4 py-2 text-xs font-medium text-gray-600 bg-white/30 border border-gray-300/50 rounded-full backdrop-blur-sm"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
