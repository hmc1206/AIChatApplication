import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

import type { ChatRoom, Message } from "../types/message";

//Context에서 사용할 데이터와 함수들의 타입 정의
interface ChatContextType {
    //전체 채팅방 목록
    rooms: ChatRoom[];

    //현재 선택된 채팅방 id
    selectedRoomId: string;

    //새로운 채팅방 생성
    createRoom: () => void;

    //채팅방 선택
    selectRoom: (id:string) => void;

    //채팅방 삭제
    deleteRoom: (id:string) => void;

    //현재 채팅방에 메시지 추가
    sendMessage: (message: Message) => void;
}

//Context 생성, 초기값 : null
const ChatContext = createContext<ChatContextType | null>(null);

//Provider의 Props 타입
interface ChatProviderProps {
    children: ReactNode;
}

//Provider 컴포넌트
export const ChatProvider = ({ children }: ChatProviderProps) => {
    //기본 채팅방 하나 생성
    const [rooms, setRooms] = useState<ChatRoom[]>([
        {
            id: crypto.randomUUID(),
            title: "New Chat",
            messages: [],
        },
    ]);

    //현재 선택된 채팅방
    const [selectedRoomId, setSelectedRoomId] = useState(rooms[0].id);

    //새로운 채팅방 생성
    const createRoom = () => {
        const newRoom: ChatRoom = {
            id: crypto.randomUUID(),
            title: `채팅 ${rooms.length + 1}`,
            messages: [],
        };

        //기존 채팅방 + 새 채팅방
        setRooms((prev) => [...prev, newRoom]);

        //생성 후 자동 선택
        setSelectedRoomId(newRoom.id);
    };

    //채팅방 선택
    const selectRoom = (id: string) => {
        setSelectedRoomId(id);
    };

    //채팅방 삭제
    const deleteRoom = (id:string) => {
        //채팅방이 하나밖에 없으면 삭제하지 않는다.
        if(rooms.length === 1) return;

        //삭제
        const updatedRooms = rooms.filter((room) => room.id !== id);
        setRooms(updatedRooms);

        //삭제한 방이 현재 선택된 방이라면 첫 번째 방 선택
        if(selectedRoomId === id) {
            setSelectedRoomId(updatedRooms[0].id);
        }
    };

    //현재 선택된 채팅방에 메시지 추가
    const sendMessage = (message: Message) => {
        setRooms((prev) => 
            prev.map((room) => {
                //현재 선택된 방이 아니면 그대로 반환
                if(room.id !== selectedRoomId) return room;

                //현재 선택된 방이면 메시지 추가
                return {
                    ...room,
                    messages: [...room.messages, message],
                };
            })
        );
    };

    return (
        <ChatContext.Provider
            value={{
                rooms,
                selectedRoomId,
                createRoom,
                selectRoom,
                deleteRoom,
                sendMessage,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
};

//Context를 쉽게 사용할 수 있는 Custom Hook
export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error("useChat must be used within a ChatProvider");
    }
    return context;
}