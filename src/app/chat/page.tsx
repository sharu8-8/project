import { MessageSquareText } from "lucide-react";

export default function ChatPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-card text-card-foreground">
      <div className="text-center p-8">
        <MessageSquareText className="mx-auto h-24 w-24 text-muted-foreground/50" />
        <h2 className="mt-6 text-2xl font-semibold">Welcome to ChatWave</h2>
        <p className="mt-2 text-muted-foreground">
          Select a conversation from the sidebar to start chatting.
        </p>
      </div>
    </div>
  );
}
