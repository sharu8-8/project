"use client";

import { useAuth } from "@/hooks/use-auth";
import { getChatsForUser, getUserById } from "@/lib/data";
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import Link from "next/link";
import UserAvatar from "./user-avatar";
import { Badge } from "@/components/ui/badge";
import type { User } from "@/lib/types";
import { useParams } from "next/navigation";
import { formatDistanceToNow } from 'date-fns';

export default function ChatList() {
  const { user: currentUser } = useAuth();
  const params = useParams();
  const activeChatId = params.id;

  if (!currentUser) {
    return null;
  }

  const chats = getChatsForUser(currentUser.id);

  return (
    <SidebarMenu>
      {chats.map((chat) => {
        const otherParticipants = chat.participantIds
          .filter((id) => id !== currentUser.id)
          .map((id) => getUserById(id))
          .filter((u): u is User => u !== undefined);

        const chatName = chat.isGroup ? chat.name : otherParticipants[0]?.name;
        const lastMessage = chat.messages[chat.messages.length - 1];
        const lastMessageSender = lastMessage ? getUserById(lastMessage.senderId) : null;

        let avatar;
        if (chat.isGroup) {
            avatar = (
                <div className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full items-center justify-center bg-muted">
                    {otherParticipants[0] && <UserAvatar user={otherParticipants[0]} className="w-5 h-5 absolute top-1 left-1" />}
                    {otherParticipants[1] && <UserAvatar user={otherParticipants[1]} className="w-5 h-5 absolute top-1 right-1" />}
                    {otherParticipants[2] && <UserAvatar user={otherParticipants[2]} className="w-5 h-5 absolute bottom-1 left-1" />}
                    {otherParticipants[3] && <UserAvatar user={otherParticipants[3]} className="w-5 h-5 absolute bottom-1 right-1" />}
                </div>
            );
        } else if (otherParticipants[0]) {
            avatar = <UserAvatar user={otherParticipants[0]} className="w-10 h-10" />;
        }
        

        return (
          <SidebarMenuItem key={chat.id}>
            <Link href={`/chat/${chat.id}`} className="w-full">
              <SidebarMenuButton
                isActive={activeChatId === chat.id}
                className="h-auto p-2"
              >
                <div className="flex items-center gap-3 w-full">
                  {avatar}
                  <div className="flex-1 overflow-hidden">
                    <div className="font-semibold truncate">{chatName}</div>
                    {lastMessage && (
                       <p className="text-xs text-muted-foreground truncate">
                        {lastMessageSender?.id === currentUser.id ? 'You: ' : ''}
                        {lastMessage.text}
                       </p>
                    )}
                  </div>
                  <div className="flex flex-col items-end text-xs text-muted-foreground space-y-1">
                    {lastMessage && <p>{formatDistanceToNow(lastMessage.timestamp, { addSuffix: true })}</p>}
                    {chat.unreadCount && chat.unreadCount > 0 ? (
                      <Badge className="bg-accent text-accent-foreground">{chat.unreadCount}</Badge>
                    ) : null}
                  </div>
                </div>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}
