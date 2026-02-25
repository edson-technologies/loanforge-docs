// File: components/AIChatWidget.tsx
// Version: 2026.2.001 | Path: C:\Code\loanforge-docs\components\AIChatWidget.tsx
// AI-powered documentation assistant using Azure OpenAI
// Powered by skipLogic™ · Edson Technologies

"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  MessageCircle,
  X,
  Send,
  Zap,
  Loader2,
  RotateCcw,
  Minimize2,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Chat API returned ${response.status}`);
      }

      const data = await response.json();
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.content ?? "I couldn't generate a response. Please try again.",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Sorry, I'm having trouble connecting right now. Please try again or browse the documentation directly.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleReset = () => {
    setMessages([]);
    setInput("");
  };

  return (
    <>
      {/* ─── Chat Panel ──────────────────────────────────── */}
      {isOpen && (
        <div className="lf-chat-panel flex flex-col bg-slate-900 border border-slate-800 lf-animate-in">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-950/50">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                <Zap
                  className="w-3.5 h-3.5 text-slate-950"
                  strokeWidth={2.5}
                />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white font-[family-name:var(--font-outfit)]">
                  LoanForge Assistant
                </h3>
                <p className="text-[10px] text-slate-500 leading-none mt-0.5">
                  Powered by Azure AI
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                className="p-1.5 rounded-md text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors"
                title="Reset conversation"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-md text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors"
                title="Minimize"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 min-h-[300px] max-h-[400px]">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center py-8">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-amber-500" />
                </div>
                <h4 className="text-sm font-semibold text-white font-[family-name:var(--font-outfit)] mb-1">
                  Ask me anything
                </h4>
                <p className="text-xs text-slate-500 max-w-[260px] leading-relaxed">
                  I can help you navigate the LoanForge platform, explain
                  workflows, or find specific documentation.
                </p>
                {/* Suggested prompts */}
                <div className="mt-4 flex flex-wrap gap-2 justify-center">
                  {[
                    "How does skipLogic™ work?",
                    "DSCR calculation explained",
                    "Set up a new loan program",
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => {
                        setInput(prompt);
                        inputRef.current?.focus();
                      }}
                      className="text-[11px] px-3 py-1.5 rounded-full border border-slate-700 bg-slate-800/50 text-slate-400 hover:text-white hover:border-slate-600 hover:bg-slate-800 transition-all"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "bg-amber-500 text-slate-950 rounded-br-sm"
                      : "bg-slate-800 text-slate-200 border border-slate-700/50 rounded-bl-sm"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 border border-slate-700/50 rounded-xl rounded-bl-sm px-4 py-3">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span className="text-xs">Thinking…</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-slate-800 bg-slate-950/30">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about LoanForge…"
                rows={1}
                className="flex-1 resize-none rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none transition-colors"
                style={{ maxHeight: "120px" }}
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = "auto";
                  target.style.height =
                    Math.min(target.scrollHeight, 120) + "px";
                }}
              />
              <button
                onClick={handleSubmit}
                disabled={!input.trim() || isLoading}
                className="p-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-700 disabled:cursor-not-allowed text-slate-950 disabled:text-slate-500 transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-2 text-[10px] text-slate-600 text-center">
              AI responses may not be fully accurate. Verify with official docs.
            </p>
          </div>
        </div>
      )}

      {/* ─── Floating trigger button ─────────────────────── */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`lf-chat-bubble group w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg ${
          isOpen
            ? "bg-slate-800 border border-slate-700 shadow-black/30 hover:bg-slate-700"
            : "bg-gradient-to-br from-amber-500 to-amber-600 shadow-amber-500/30 hover:shadow-amber-500/40 hover:scale-105"
        }`}
        title={isOpen ? "Close assistant" : "Open LoanForge Assistant"}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-slate-300" />
        ) : (
          <MessageCircle
            className="w-5 h-5 text-slate-950"
            strokeWidth={2.5}
          />
        )}
      </button>
    </>
  );
}
