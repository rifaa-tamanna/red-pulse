"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  LoaderCircle,
  MessageSquareHeart,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const STARTER_QUESTIONS = [
  "Who is eligible to donate blood?",
  "How should I prepare before donating?",
  "What happens during blood donation?",
  "What aftercare should I follow?",
];

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm RedPulse AI. Ask me anything about blood donation eligibility, preparation, the donation process, or aftercare. Always consult a healthcare professional for personal medical advice.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendQuestion = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    const history = messages
      .filter((m) => m.id !== "welcome")
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", content: trimmed },
    ]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/chatbot/ask`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: trimmed, history }),
        },
      );
      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Unable to reach AI assistant.");
      }

      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, role: "assistant", content: result.data.reply },
      ]);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "AI assistant unavailable.",
      );
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content:
            "I couldn't answer that right now. Please try again soon, or consult a qualified healthcare professional for personal medical advice.",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 flex h-[470px] w-[92vw] max-w-[375px] flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#493747] via-[#76566E] to-[#A87579] px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                  <Bot size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">
                    RedPulse AI Guide
                  </p>
                  <p className="text-[11px] text-white/80">
                    Blood Donation Assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI chatbot"
                className="rounded-lg p-1.5 hover:bg-white/15"
              >
                <X size={17} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto p-4 text-sm"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={
                    m.role === "user"
                      ? "flex justify-end"
                      : "flex justify-start"
                  }
                >
                  <div
                    className={
                      m.role === "user"
                        ? "max-w-[82%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2.5 text-primary-foreground"
                        : "max-w-[86%] whitespace-pre-line rounded-2xl rounded-bl-sm border border-border bg-muted/60 px-3.5 py-2.5 text-foreground"
                    }
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {sending && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <LoaderCircle size={14} className="animate-spin text-primary" />
                  <span>Thinking...</span>
                </div>
              )}

              {messages.length === 1 && (
                <div className="space-y-1.5 pt-2">
                  <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    <Sparkles size={12} className="text-primary" />
                    Quick Questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {STARTER_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => void sendQuestion(q)}
                        className="rounded-full border border-border bg-background px-2.5 py-1 text-left text-xs text-foreground transition hover:border-primary hover:text-primary"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendQuestion(input);
              }}
              className="border-t border-border bg-background p-3"
            >
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about eligibility, aftercare..."
                  disabled={sending}
                  className="h-9 flex-1 rounded-xl border border-border bg-card px-3 text-sm outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  disabled={sending || !input.trim()}
                  aria-label="Send message"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
                >
                  <Send size={15} />
                </button>
              </div>
              <p className="mt-1.5 text-[10px] text-muted-foreground">
                Educational info only. Consult a healthcare professional for personal medical advice.
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open RedPulse AI assistant"
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-4 py-3 text-sm font-bold text-white shadow-xl transition hover:-translate-y-0.5 hover:brightness-110 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
      >
        <MessageSquareHeart size={19} />
        <span className="hidden sm:inline">Blood AI</span>
      </button>
    </div>
  );
}