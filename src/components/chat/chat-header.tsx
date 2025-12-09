import { SidebarTrigger } from "@/components/ui/sidebar";
import type { User } from "@/lib/types";
import UserAvatar from "./user-avatar";

interface ChatHeaderProps {
  chatName: string;
  avatarUsers: User[];
  onlineStatus: string;
  typingUsers: User[];
}

export default function ChatHeader({
  chatName,
  avatarUsers,
  onlineStatus,
  typingUsers,
}: ChatHeaderProps) {

  const getTypingText = () => {
    if (typingUsers.length === 0) return onlineStatus;
    if (typingUsers.length === 1) return `${typingUsers[0].name} is typing...`;
    if (typingUsers.length === 2) return `${typingUsers[0].name} and ${typingUsers[1].name} are typing...`;
    return 'Several people are typing...';
  };
  
  return (
    <div className="flex h-16 items-center gap-4 border-b bg-card px-4 shrink-0">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <div className="flex items-center gap-3">
        <div className="relative flex">
            {avatarUsers.map((user, index) => (
                <UserAvatar 
                    key={user.id} 
                    user={user} 
                    className={`w-10 h-10 border-2 border-background rounded-full ${index > 0 ? '-ml-4' : ''}`}
                />
            ))}
        </div>
        <div>
          <div className="font-semibold">{chatName}</div>
          <div className="text-sm text-muted-foreground animate-pulse-fast">
            {getTypingText()}
          </div>
        </div>
      </div>
    </div>
  );
}
