import type { User, Chat, Message } from '@/lib/types';
import placeholderData from './placeholder-images.json';

const placeholderImages = placeholderData.placeholderImages;

export const users: User[] = [
  { id: '1', name: 'You', email: 'you@chatwave.com', avatarUrl: placeholderImages[0].imageUrl, isOnline: true },
  { id: '2', name: 'Mia', email: 'mia@chatwave.com', avatarUrl: placeholderImages[1].imageUrl, isOnline: true },
  { id: '3', name: 'James', email: 'james@chatwave.com', avatarUrl: placeholderImages[2].imageUrl, isOnline: false },
  { id: '4', name: 'Sofia', email: 'sofia@chatwave.com', avatarUrl: placeholderImages[3].imageUrl, isOnline: true },
  { id: '5', name: 'Ben', email: 'ben@chatwave.com', avatarUrl: placeholderImages[4].imageUrl, isOnline: false },
  { id: '6', name: 'Chloe', email: 'chloe@chatwave.com', avatarUrl: placeholderImages[5].imageUrl, isOnline: true },
];

const messages: Message[] = [
  { id: 'msg1', chatId: 'chat1', senderId: '2', text: 'Hey! How is the project coming along?', timestamp: Date.now() - 1000 * 60 * 5 },
  { id: 'msg2', chatId: 'chat1', senderId: '1', text: 'Hey Mia! Going great. Should be done by EOD.', timestamp: Date.now() - 1000 * 60 * 4 },
  { id: 'msg3', chatId: 'chat1', senderId: '2', text: 'Awesome, can\'t wait to see it!', timestamp: Date.now() - 1000 * 60 * 3 },
  { id: 'msg4', chatId: 'chat2', senderId: '3', text: 'Lunch today?', timestamp: Date.now() - 1000 * 60 * 60 * 2 },
  { id: 'msg5', chatId: 'chat2', senderId: '1', text: 'Yeah, sounds good. 12:30 at the usual spot?', timestamp: Date.now() - 1000 * 60 * 60 * 1 },
  { id: 'msg6', chatId: 'chat3', senderId: '4', text: 'Hey team, just wanted to share the latest designs.', timestamp: Date.now() - 1000 * 60 * 30 },
  { id: 'msg7', chatId: 'chat3', senderId: '5', text: 'Looking good, Sofia!', timestamp: Date.now() - 1000 * 60 * 28 },
  { id: 'msg8', chatId: 'chat3', senderId: '1', text: 'These are great! I have one small suggestion for the color palette.', timestamp: Date.now() - 1000 * 60 * 25 },
  { id: 'msg9', chatId: 'chat3', senderId: '6', text: 'I agree with the feedback. Let\'s discuss in the morning.', timestamp: Date.now() - 1000 * 60 * 10},
  { id: 'msg10', chatId: 'chat4', senderId: '1', text: 'Hi Chloe, do you have a moment to review the Q3 report?', timestamp: Date.now() - 1000 * 60 * 60 * 24},
  { id: 'msg11', chatId: 'chat4', senderId: '6', text: 'Sure, I can take a look now.', timestamp: Date.now() - 1000 * 60 * 60 * 23},
];

export const chats: Chat[] = [
  { id: 'chat1', isGroup: false, participantIds: ['1', '2'], messages: messages.filter(m => m.chatId === 'chat1'), unreadCount: 1 },
  { id: 'chat2', isGroup: false, participantIds: ['1', '3'], messages: messages.filter(m => m.chatId === 'chat2') },
  { id: 'chat3', name: 'Project Wave', isGroup: true, participantIds: ['1', '4', '5', '6'], messages: messages.filter(m => m.chatId === 'chat3'), unreadCount: 2 },
  { id: 'chat4', isGroup: false, participantIds: ['1', '6'], messages: messages.filter(m => m.chatId === 'chat4') },
];

export const getChatsForUser = (userId: string): Chat[] => {
  return chats.filter(c => c.participantIds.includes(userId));
}

export const getChatById = (chatId: string): Chat | undefined => {
  return chats.find(c => c.id === chatId);
}

export const getUserById = (userId: string): User | undefined => {
  return users.find(u => u.id === userId);
}
