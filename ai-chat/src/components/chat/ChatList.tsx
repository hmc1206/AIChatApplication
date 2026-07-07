import { useEffect, useRef } from "react";
import type { Message } from "../../types/message";
import ChatMessage from "./ChatMessage";

interface Props {
  messages: Message[];
}

const ChatList = ({ messages }: Props) => {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="flex flex-col gap-3">
      {messages.map((message) => (
        <ChatMessage
          key={message.id}
          message={message}
        />
      ))}

      <div ref={bottomRef} />
    </div>
  );
};

export default ChatList;