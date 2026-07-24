import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Loader2 } from "lucide-react";
import { useAppContext } from "../context/AppContext";

interface Message {
  role: "user" | "model";
  parts: { text: string }[];
}

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { t, theme } = useAppContext();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");

    const newMessages: Message[] = [
      ...messages,
      { role: "user", parts: [{ text: userMessage }] },
    ];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat_custom", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch response");
      }

      if (!response.body) {
        throw new Error("No readable stream available");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let assistantMessage = "";
      let buffer = "";
      setMessages((prev) => [
        ...prev,
        { role: "model", parts: [{ text: "" }] },
      ]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          if (buffer) {
            const trimmedLine = buffer.trim();
            if (trimmedLine.startsWith("data: ")) {
              const dataStr = trimmedLine.slice(6);
              if (dataStr !== "[DONE]") {
                try {
                  const data = JSON.parse(dataStr);
                  if (data.text) {
                    assistantMessage += data.text;
                    setMessages((prev) => {
                      const newMsgs = [...prev];
                      newMsgs[newMsgs.length - 1] = {
                        role: "model",
                        parts: [{ text: assistantMessage }],
                      };
                      return newMsgs;
                    });
                  }
                } catch (err) {
                  // Ignore parse errors on the very last partial chunk
                }
              }
            }
          }
          break;
        }

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        // Keep the last possibly incomplete line in the buffer
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmedLine = line.trim();
          if (trimmedLine.startsWith("data: ")) {
            const dataStr = trimmedLine.slice(6);
            if (dataStr === "[DONE]") {
              continue;
            }
            try {
              const data = JSON.parse(dataStr);
              if (data.error) {
                console.error(data.error);
                assistantMessage += `Sorry, I encountered an error: ${data.error}. Please try again later.`;
                setMessages((prev) => {
                  const newMsgs = [...prev];
                  newMsgs[newMsgs.length - 1] = {
                    role: "model",
                    parts: [{ text: assistantMessage }],
                  };
                  return newMsgs;
                });
                continue;
              }
              if (data.text) {
                assistantMessage += data.text;
                setMessages((prev) => {
                  const newMsgs = [...prev];
                  newMsgs[newMsgs.length - 1] = {
                    role: "model",
                    parts: [{ text: assistantMessage }],
                  };
                  return newMsgs;
                });
              }
            } catch (err) {
              console.error("Error parsing SSE data:", err, dataStr);
            }
          }
        }
      }
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          parts: [{ text: "Sorry, I encountered an error. Please try again." }],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg transition-transform hover:scale-105 z-50 bg-rainbow text-white ${isOpen ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100"}`}
        title={t("chat.open" as any) || "Open AI Assistant"}
      >
        <MessageSquare size={24} />
      </button>

      <div
        className={`fixed bottom-6 right-6 w-[450px] h-[650px] max-h-[85vh] flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 transition-all duration-300 transform origin-bottom-right z-50 ${
          isOpen
            ? "scale-100 opacity-100"
            : "scale-0 opacity-0 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 rounded-t-2xl">
          <div className="flex items-center gap-2 text-gray-800 dark:text-gray-200">
            <div className="w-7 h-7 rounded-full bg-rainbow flex items-center justify-center text-white shadow-sm">
              <Bot size={16} />
            </div>
            <h3 className="font-semibold text-sm">AI Assistant</h3>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-gray-500 dark:text-gray-400 text-sm mt-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rainbow flex items-center justify-center text-white shadow-lg opacity-90">
                <Bot size={32} />
              </div>
              <p>
                {t("chat.welcome" as any) ||
                  "Hello! I am your AI assistant. How can I help you with Schema Builder today?"}
              </p>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-gradient-to-br from-pink-100 to-indigo-100 text-purple-600 dark:from-pink-900/50 dark:to-indigo-900/50 dark:text-purple-300" : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"}`}
              >
                {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div
                className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm ${
                  msg.role === "user"
                    ? "bg-rainbow text-white rounded-tr-sm shadow-sm"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-sm"
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.parts[0]?.text}</div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 flex-row">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                <Bot size={16} />
              </div>
              <div className="max-w-[75%] px-4 py-3 rounded-2xl text-sm bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-sm flex items-center">
                <Loader2 size={16} className="animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-b-2xl">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("chat.placeholder" as any) || "Ask a question..."}
              className="flex-1 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-600 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 bg-rainbow hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full transition-colors flex items-center justify-center shrink-0 shadow-sm"
            >
              <Send size={16} className="ml-0.5" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
