export interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    createdAt: Date;
}

export interface ChatRoom {
    id: string;
    title: string;
    messages: Message[];
}