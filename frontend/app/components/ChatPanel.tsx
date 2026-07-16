"use client";

import { useState } from "react";
import axios from "axios";
import { Send, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatPanel() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);

  const askQuestion = async () => {
    if (!question.trim()) return;

    const userQuestion = question;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userQuestion,
      },
    ]);

    setQuestion("");

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8000/api/chat",
        {
          question: userQuestion,
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.data.answer,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Failed to get response from server.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleEnter = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askQuestion();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-slate-950">

      <div className="px-8 py-6 border-b border-slate-800">
        <h1 className="text-3xl font-bold text-white">
          RAG Chat
        </h1>

        <p className="text-slate-400 mt-1">
          Ask questions from uploaded documents
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-6">

        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">

              <Bot
                size={60}
                className="mx-auto text-blue-500"
              />

              <h2 className="text-white text-xl mt-4">
                Start chatting with your documents
              </h2>

              <p className="text-slate-400 mt-2">
                Ask anything about the uploaded PDFs
              </p>

            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-3xl p-4 rounded-2xl ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-900 border border-slate-800 text-white"
              }`}
            >
              <div className="flex items-start gap-3">

                {message.role === "assistant" ? (
                  <Bot size={20} />
                ) : (
                  <User size={20} />
                )}

                <p className="whitespace-pre-wrap">
                  {message.content}
                </p>

              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-slate-400">
              Thinking...
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-slate-800 p-6">

        <div className="flex gap-4">

          <textarea
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
            onKeyDown={handleEnter}
            placeholder="Ask a question..."
            className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-4 text-white resize-none outline-none"
            rows={2}
          />

          <button
            onClick={askQuestion}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 px-6 rounded-2xl flex items-center justify-center"
          >
            <Send
              size={20}
              className="text-white"
            />
          </button>

        </div>

      </div>
    </div>
  );
}