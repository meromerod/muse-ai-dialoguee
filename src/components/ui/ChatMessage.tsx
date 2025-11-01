import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

export const ChatMessage = ({ role, content }: ChatMessageProps) => {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex gap-3 p-4 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500",
        isUser ? "bg-primary/10 ml-auto max-w-[85%]" : "bg-secondary/10 mr-auto max-w-[85%]"
      )}
    >
      <div
        className={cn(
          "flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center",
          isUser ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
        )}
      >
        {isUser ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
      </div>
      <div className="flex-1 pt-1">
        <p className="text-base leading-relaxed whitespace-pre-wrap">{content}</p>
      </div>
    </div>
  );
};
