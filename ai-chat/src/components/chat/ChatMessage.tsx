import ReactMarkdown from "react-markdown";
import type { Message } from "../../types/message";

interface Props {
  message: Message;
}

const ChatMessage = ({ message }: Props) => {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex mb-4 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[80%] rounded-xl px-4 py-3 shadow-sm ${
          isUser
            ? "bg-blue-500 text-white"
            : "bg-gray-200 text-gray-900"
        }`}
      >
        <ReactMarkdown
          components={{
            p: ({ children }) => (
              <p className="mb-2 last:mb-0">{children}</p>
            ),
            ul: ({ children }) => (
              <ul className="list-disc ml-5">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal ml-5">{children}</ol>
            ),
            code: ({ children }) => (
              <code
                className={`rounded px-1 py-0.5 ${
                  isUser
                    ? "bg-blue-600"
                    : "bg-gray-300"
                }`}
              >
                {children}
              </code>
            ),
          }}
        >
          {message.content}
        </ReactMarkdown>

        <p
          className={`mt-2 text-xs ${
            isUser ? "text-blue-100" : "text-gray-500"
          }`}
        >
          {message.createdAt.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
};

export default ChatMessage;