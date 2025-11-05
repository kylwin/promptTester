import type { Message } from "@/types";

interface MessageBubbleProps {
  message: Message;
  isLast: boolean;
}

export const MessageBubble = ({ message, isLast }: MessageBubbleProps) => {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} animate-fade-in`}
    >
      <div
        className={`max-w-[80%] md:max-w-[70%] rounded-2xl px-4 py-3 ${
          isUser
            ? "bg-gradient-to-br from-primary to-accent shadow-md"
            : "bg-gradient-to-br from-card to-muted/50 text-card-foreground shadow-sm border border-border/50"
        } ${isLast ? "animate-slide-up" : ""}`}
      >
        <p className="text-sm md:text-base whitespace-pre-wrap break-words" style={isUser ? { color: '#ffffff' } : {}}>
          {message.content}
        </p>
        <span className={`text-xs mt-1 block ${
          isUser ? "" : "opacity-70"
        }`} style={isUser ? { color: '#ffffff' } : {}}>
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
};
