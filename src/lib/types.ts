export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  isOnline: boolean;
};

export type Message = {
  id: string;
  text: string;
  timestamp: number;
  senderId: string;
  chatId: string;
};

export type Chat = {
  id: string;
  name?: string; // For group chats
  isGroup: boolean;
  participantIds: string[]; // array of user IDs
  messages: Message[];
  unreadCount?: number;
};
