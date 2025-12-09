"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import type { Chat, Message, User } from "@/lib/types";
import { getChatById, getUserById, users } from "@/lib/data";
import ChatHeader from "@/components/chat/chat-header";
import MessageList from "@/components/chat/message-list";
import MessageForm from "@/components/chat/message-form";
import { filterProfanity } from "@/ai/flows/profanity-filtering";
import { Skeleton } from "@/components/ui/skeleton";

export default function ChatIdPage() {
  const { id: chatId } = useParams();
  const { user: currentUser } = useAuth();
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingUsers, setTypingUsers] = useState<User[]>([]);

  useEffect(() => {
    if (chatId) {
      const chatData = getChatById(chatId as string);
      setChat(chatData || null);
      setMessages(chatData?.messages || []);
    }
  }, [chatId]);

  // Simulate other users typing
  useEffect(() => {
    if (!chat || !currentUser) return;

    const otherParticipants = chat.participantIds
      .filter(pid => pid !== currentUser.id)
      .map(pid => getUserById(pid))
      .filter((u): u is User => !!u);
    
    if (otherParticipants.length === 0) return;

    const typingInterval = setInterval(() => {
      const isTyping = Math.random() > 0.5;
      const randomUser = otherParticipants[Math.floor(Math.random() * otherParticipants.length)];
      
      setTypingUsers(prev => {
        const alreadyTyping = prev.some(u => u.id === randomUser.id);
        if (isTyping && !alreadyTyping) {
          return [...prev, randomUser];
        } else if (!isTyping && alreadyTyping) {
          return prev.filter(u => u.id !== randomUser.id);
        }
        return prev;
      });
    }, 2000 + Math.random() * 3000);

    const clearTypingTimeout = setTimeout(() => {
       setTypingUsers(typingUsers => typingUsers.filter(u => u.id === currentUser?.id));
    }, 5000);

    return () => {
      clearInterval(typingInterval);
      clearTimeout(clearTypingTimeout);
    };
  }, [chat, currentUser]);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!currentUser || !chat) return;

    // Simulate calling the AI profanity filter
    const { filteredText } = await filterProfanity({ text });

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      chatId: chat.id,
      senderId: currentUser.id,
      text: filteredText,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, newMessage]);
  }, [currentUser, chat]);
  
  const handleTyping = useCallback((isTyping: boolean) => {
    if (!currentUser) return;
    setTypingUsers(prev => {
      const isAlreadyTyping = prev.some(u => u.id === currentUser.id);
      if(isTyping && !isAlreadyTyping) {
        return [...prev, currentUser];
      } else if (!isTyping && isAlreadyTyping) {
        return prev.filter(u => u.id !== currentUser.id);
      }
      return prev;
    });
  }, [currentUser]);


  if (!chat || !currentUser) {
    return (
      <div className="flex flex-col h-full">
         <div className="flex items-center p-4 border-b">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="ml-4 space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-3 w-[200px]" />
            </div>
        </div>
        <div className="flex-1 p-4 space-y-4">
            <Skeleton className="h-16 w-3/4 rounded-lg" />
            <Skeleton className="h-16 w-3/4 rounded-lg ml-auto" />
            <Skeleton className="h-16 w-3/4 rounded-lg" />
        </div>
      </div>
    );
  }

  const otherParticipants = chat.participantIds
    .filter((id) => id !== currentUser.id)
    .map((id) => getUserById(id))
    .filter((u): u is User => !!u);
  
  const chatName = chat.isGroup ? chat.name : otherParticipants[0]?.name;
  const chatAvatarUsers = chat.isGroup ? otherParticipants : otherParticipants.slice(0, 1);
  const onlineStatus = chat.isGroup
    ? `${chat.participantIds.length} members`
    : otherParticipants[0]?.isOnline
    ? "Online"
    : "Offline";

  return (
    <div className="flex h-full flex-col">
      <ChatHeader
        chatName={chatName || "Chat"}
        avatarUsers={chatAvatarUsers}
        onlineStatus={onlineStatus}
        typingUsers={typingUsers.filter(u => u.id !== currentUser.id)}
      />
      <MessageList messages={messages} currentUser={currentUser} />
      <MessageForm onSendMessage={handleSendMessage} onTyping={handleTyping} />
    </div>
  );
}
