import type { ChatRoom } from "../../types/message";
import { useChat } from "../../context/ChatContext";

interface ChatRoomItemProps {
  room: ChatRoom;
}

/*
    채팅방 하나를 출력하는 컴포넌트

    Sidebar에서는 목록만 관리하고
    실제 UI는 ChatRoomItem이 담당한다.
*/
const ChatRoomItem = ({ room }: ChatRoomItemProps) => {
  const {
    selectedRoomId,
    selectRoom,
    deleteRoom,
  } = useChat();

  // 현재 선택된 채팅방인지 확인
  const isSelected = room.id === selectedRoomId;

  return (
    <div
      // 클릭하면 현재 채팅방 선택
      onClick={() => selectRoom(room.id)}
      className={`
        flex
        items-center
        justify-between
        p-4
        cursor-pointer
        border-b
        transition

        ${
          isSelected
            ? "bg-blue-100 font-semibold"
            : "hover:bg-gray-100"
        }
      `}
    >
      {/* 채팅방 제목 */}
      <span className="truncate">
        {room.title}
      </span>

      {/* 삭제 버튼 */}
      <button
        onClick={(e) => {
          /*
              삭제 버튼을 눌러도
              부모 클릭 이벤트가 실행되지 않도록 막는다.
          */
          e.stopPropagation();

          deleteRoom(room.id);
        }}
        className="text-red-500 hover:text-red-700"
      >
        ✕
      </button>
    </div>
  );
};

export default ChatRoomItem;