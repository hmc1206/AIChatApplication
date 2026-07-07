import { useChat } from "../../context/ChatContext";

/*
    Sidebar

    채팅방 목록을 보여주는 컴포넌트

    현재는 목록만 출력하고,
    다음 단계에서 ChatRoomItem으로 분리한다.
*/
const Sidebar = () => {
  // Context에서 필요한 데이터 가져오기
  // rooms: 전체 채팅방
  // createRoom: 새 채팅방 생성 함수
  // selectedRoomId: 현재 선택된 채팅방 ID
  const { rooms, createRoom, selectedRoomId } = useChat();

  return (
    <aside className="w-72 border-r border-gray-300 flex flex-col">
      {/* 상단 */}
      <div className="p-4 border-b">
        <button
          onClick={createRoom}
          className="w-full rounded bg-blue-500 py-2 text-white hover:bg-blue-600"
        >
          + 새 채팅
        </button>
      </div>

      {/* 채팅방 목록 */}
      <div className="flex-1 overflow-y-auto">
        {rooms.map((room) => (
          <div
            key={room.id}
            className={`cursor-pointer border-b p-4 transition
                ${
                  room.id === selectedRoomId
                    ? "bg-blue-100 font-bold"
                    : "hover:bg-gray-100"
                }`}
          >
            {room.title}
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;