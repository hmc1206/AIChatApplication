import ChatInput from "../components/chat/ChatInput";
import ChatList from "../components/chat/ChatList";
import EmptyChat from "../components/chat/EmptyChat";
import TypingIndicator from "../components/chat/TypingIndicator";
import { useChat } from "../hooks/useChat";

const ChatPage = () => {
  const { messages, sendMessage, isTyping } = useChat();

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] p-4">
      <div className="flex-1 overflow-auto">
        {messages.length === 0 ? (
          <EmptyChat />
        ) : (
          <ChatList messages={messages} />
        )}

        {isTyping && <TypingIndicator />}
      </div>

      <ChatInput onSend={sendMessage} />
    </div>
  );
};

export default ChatPage;