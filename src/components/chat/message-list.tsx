"use client";

import { useEffect, useRef } from "react";
import type { Message, User } from "@/lib/types";
import { getUserById } from "@/lib/data";
import { ScrollArea } from "@/components/ui/scroll-area";
import UserAvatar from "./user-avatar";
import { cn } from "@/lib/utils";
import { format } from 'date-fns';

interface MessageListProps {
  messages: Message[];
  currentUser: User;
}

export default function MessageList({ messages, currentUser }: MessageListProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <ScrollArea className="flex-1" ref={scrollAreaRef}>
      <div className="p-4 space-y-6">
        {messages.map((message, index) => {
          const sender = getUserById(message.senderId);
          if (!sender) return null;
          const isCurrentUser = sender.id === currentUser.id;
          const showAvatar = index === messages.length - 1 || messages[index + 1].senderId !== message.senderId;

          return (
            <div
              key={message.id}
              className={cn(
                "flex items-end gap-3",
                isCurrentUser ? "justify-end" : "justify-start"
              )}
            >
              {!isCurrentUser && (
                <div className="w-8 shrink-0">
                  {showAvatar && <UserAvatar user={sender} className="w-8 h-8"/>}
                </div>
              )}
              <div
                className={cn(
                  "max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2",
                  isCurrentUser
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                )}
              >
                {!isCurrentUser && showAvatar && (
                    <p className="text-xs font-semibold mb-1 text-primary">{sender.name}</p>
                )}
                <p className="whitespace-pre-wrap">{message.text}</p>
                <p className={cn("text-xs mt-1", isCurrentUser ? "text-primary-foreground/70" : "text-muted-foreground/70")}>
                  {format(message.timestamp, 'p')}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>
    </ScrollArea>
  );
}
