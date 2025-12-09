"use client";

import { useRef, useState } from "react";
import { SendHorizonal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface MessageFormProps {
  onSendMessage: (text: string) => void;
  onTyping: (isTyping: boolean) => void;
}

export default function MessageForm({ onSendMessage, onTyping }: MessageFormProps) {
  const [text, setText] = useState("");
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleTyping = () => {
    onTyping(true);
    if(typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
    }
    typingTimeoutRef.current = setTimeout(() => {
        onTyping(false);
    }, 2000);
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage(text);
      setText("");
       if(typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      onTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e as any);
    } else {
        handleTyping();
    }
  };

  return (
    <div className="border-t bg-card p-4 shrink-0">
      <form onSubmit={handleSubmit} className="flex items-start gap-4">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="flex-1 resize-none"
          rows={1}
        />
        <Button type="submit" size="icon" disabled={!text.trim()}>
          <SendHorizonal className="w-5 h-5" />
          <span className="sr-only">Send message</span>
        </Button>
      </form>
    </div>
  );
}
