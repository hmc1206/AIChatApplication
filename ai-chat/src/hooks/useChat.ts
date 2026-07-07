import { useState } from "react";
import type { Message } from "../types/message";
import { getMockAIResponse } from "../utils/mockAI";

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = (text: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    setIsTyping(true);

    setTimeout(() => {
      const aiMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: getMockAIResponse(),
        createdAt: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);

      setIsTyping(false);
    }, 1000);
  };

  return {
    messages,
    isTyping,
    sendMessage,
  };
};