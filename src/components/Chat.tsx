import { useState, useRef, useEffect } from "react";
import { Send, User, Bot, Loader2, Sparkles, RefreshCcw } from "lucide-react";
import { ChatMessage, AIResponse, Service } from "../types";
import { sendMessageToAI } from "../services/geminiService";
import { BookingCard } from "./BookingCard";
import { motion, AnimatePresence } from "motion/react";

export function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        role: 'assistant',
        content: "Вітаю! Я ваш BookTime Smart Консьєрж. Чим я можу вам допомогти сьогодні? Я можу знайти салони краси, ресторани або клініки та допомогти вам записатися на прийом."
      }]);
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await sendMessageToAI(newMessages);
      const assistantMessage: ChatMessage = { 
        role: 'assistant', 
        content: response.message,
        data: response
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([]);
    setInput("");
  };

  const handleBook = (service: Service) => {
    setInput(`Я хотів би забронювати ${service.name} за адресою ${service.address}.`);
    // Automated triggers could go here
  };

  return (
    <div className="flex flex-col md:flex-row h-full">
      {/* Sidebar: Chat History & Input */}
      <section className="w-full md:w-1/3 flex flex-col border-r border-natural-border bg-natural-sidebar">
        <div className="flex-grow overflow-y-auto p-6 space-y-6 scroll-smooth" ref={scrollRef}>
          <AnimatePresence>
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-2"
              >
                <span className={`text-[10px] uppercase font-bold tracking-widest ${
                  msg.role === 'assistant' ? 'text-natural-olive' : 'text-natural-earth'
                }`}>
                  {msg.role === 'assistant' ? 'ШІ Асистент' : 'Запит Користувача'}
                </span>
                <div className={`p-4 text-sm leading-relaxed shadow-sm border border-natural-border shadow-black/5 ${
                  msg.role === 'assistant' 
                    ? 'bg-natural-olive text-white rounded-2xl rounded-tr-none' 
                    : 'bg-white text-natural-text rounded-2xl rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <div className="flex flex-col gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-natural-olive animate-pulse">
                AI Assistant
              </span>
              <div className="bg-white/50 p-4 rounded-2xl rounded-tr-none flex items-center gap-2 border border-natural-border border-dashed">
                <Loader2 size={14} className="animate-spin text-natural-olive" />
                <span className="text-[10px] font-mono text-natural-muted uppercase tracking-widest">Обробка...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="p-6 border-t border-natural-border bg-white">
          <div className="relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Шукайте або запитуйте про що завгодно..."
              className="w-full pl-4 pr-12 py-4 bg-natural-bg border border-natural-border rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-natural-earth transition-all shadow-inner"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className={`absolute right-3 top-3 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                input.trim() && !isLoading 
                  ? 'bg-natural-earth text-white shadow-md hover:bg-natural-olive' 
                  : 'bg-natural-sidebar text-natural-muted cursor-not-allowed'
              }`}
            >
              <Send size={18} />
            </button>
          </div>
          <div className="flex justify-between items-center mt-4">
            <button 
              onClick={resetChat}
              className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-natural-muted hover:text-natural-text transition-colors"
            >
              <RefreshCcw size={10} /> Очистити чат
            </button>
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-natural-muted">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
              Gemini 1.5 Flash
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area: Search Results */}
      <section className="flex-1 flex flex-col p-8 gap-8 overflow-y-auto bg-natural-bg">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
          <div className="space-y-1">
            <h2 className="text-3xl font-serif italic text-natural-text">Рекомендовані заклади</h2>
            <p className="text-natural-muted text-sm max-w-md">
              На основі ваших уподобань та даних місцевого пошуку Google.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="px-4 py-1.5 bg-white border border-natural-border rounded-full text-[10px] font-bold tracking-widest uppercase text-natural-muted">
              Ціна: $ - $$$
            </span>
            <span className="px-4 py-1.5 bg-white border border-natural-border rounded-full text-[10px] font-bold tracking-widest uppercase text-natural-muted">
              Рейтинг: 4.5+
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {messages.flatMap(m => m.data?.params?.services || []).map((service: Service, i) => (
            <BookingCard 
              key={`${service.id}-${i}`} 
              service={service} 
              onBook={handleBook} 
            />
          ))}
          {messages.flatMap(m => m.data?.params?.services || []).length === 0 && (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-center text-natural-muted animate-pulse">
              <Sparkles size={48} className="mb-4 opacity-20" />
              <p className="text-lg font-serif italic">Ваші рекомендації з'являться тут...</p>
            </div>
          )}
        </div>

        {/* Sync Status Info Block */}
        <div className="mt-auto p-6 bg-natural-earth/5 rounded-[32px] border border-natural-earth/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-natural-earth flex items-center justify-center text-white shadow-lg shadow-natural-earth/20">
              <RefreshCcw size={24} />
            </div>
            <div>
              <h4 className="font-bold text-natural-text">Розумне бронювання активовано</h4>
              <p className="text-xs text-natural-muted">Ми автоматично синхронізуємо дані пошуку з вашим календарем.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
