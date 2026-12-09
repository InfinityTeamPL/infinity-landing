'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Send, Loader2 } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Cześć! Jestem asystentem AI Infinity Tech. Jak mogę Ci pomóc? Możesz zapytać mnie o nasze usługi AI, automatyzację procesów, ceny lub umówić się na konsultację.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input.trim() })
      });

      if (!response.ok) throw new Error('Failed to get response');

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Przepraszam, wystąpił błąd. Spróbuj ponownie później lub skontaktuj się bezpośrednio przez email: contact@infinityteam.io'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Paleta strony głównej: czerń, kość, pomarańcz; znak Infinity zamiast dymka */}
      <style dangerouslySetInnerHTML={{ __html: `
        .cw-fab {
          background: linear-gradient(180deg, #FD2601 0%, #F37E1C 100%);
          color: #140500;
          box-shadow: 0 10px 28px rgba(20, 5, 0, 0.35);
          transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1);
        }
        .cw-fab:hover { transform: translateY(-2px); }
        .cw-fab:active { transform: scale(0.96); }
        .cw-fab:focus-visible, .cw-send:focus-visible, .cw-input:focus-visible {
          outline: 2px solid #F37E1C; outline-offset: 3px;
        }
        .cw-znak {
          display: block;
          background: currentColor;
          -webkit-mask: url(/znak.png) center / contain no-repeat;
          mask: url(/znak.png) center / contain no-repeat;
        }
        .cw-window {
          background: #0d0b0a;
          color: #F7F1EA;
          border: 1px solid rgba(247, 241, 234, 0.12);
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.55);
          font-family: var(--font-sg-tekst), system-ui, sans-serif;
        }
        .cw-head { background: #140500; border-bottom: 2px solid #F37E1C; }
        .cw-avatar { background: linear-gradient(180deg, #FD2601 0%, #F37E1C 100%); color: #140500; }
        .cw-bubble-assistant { background: #1c1713; color: #F7F1EA; }
        .cw-bubble-user { background: #F37E1C; color: #140500; }
        .cw-input {
          background: #161210; color: #F7F1EA;
          border: 1px solid rgba(247, 241, 234, 0.16);
        }
        .cw-input::placeholder { color: #A8A29C; }
        .cw-send { background: #F37E1C; color: #140500; transition: transform 160ms ease-out; }
        .cw-send:active { transform: scale(0.95); }
        @media (prefers-reduced-motion: reduce) {
          .cw-fab, .cw-send { transition: none; }
          .cw-fab:hover { transform: none; }
        }
      ` }} />

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="cw-fab fixed bottom-6 right-6 z-50 w-14 h-14 flex items-center justify-center"
        aria-label={isOpen ? 'Zamknij czat' : 'Otwórz czat z asystentem AI'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X className="w-6 h-6" /> : <span className="cw-znak w-7 h-7" aria-hidden="true" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="cw-window fixed bottom-24 right-6 z-50 w-80 md:w-96 h-[500px] flex flex-col overflow-hidden" role="dialog" aria-label="Asystent AI Infinity">
          {/* Header */}
          <div className="cw-head p-4">
            <div className="flex items-center gap-3">
              <div className="cw-avatar w-10 h-10 flex items-center justify-center">
                <span className="cw-znak w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold" style={{ color: '#F7F1EA' }}>Asystent AI</h3>
                <p className="text-xs" style={{ color: '#A8A29C' }}>Infinity Tech</p>
              </div>
            </div>
            <p className="text-[11px] mt-2" style={{ color: '#D9D1C7' }}>Rozmawiasz z systemem AI, nie z człowiekiem. Odpowiedzi mogą zawierać nieścisłości.</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2 ${
                    message.role === 'user' ? 'cw-bubble-user' : 'cw-bubble-assistant'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="cw-bubble-assistant px-4 py-2">
                  <Loader2 className="w-5 h-5 animate-spin" style={{ color: '#F37E1C' }} aria-label="Asystent pisze" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4" style={{ borderTop: '1px solid rgba(247, 241, 234, 0.12)' }}>
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Napisz wiadomość..."
                aria-label="Wiadomość do asystenta"
                className="cw-input flex-1 px-4 py-2 text-sm"
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                aria-label="Wyślij"
                className="cw-send w-10 h-10 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
