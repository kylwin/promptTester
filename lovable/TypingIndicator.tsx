import { Sparkles } from "lucide-react";

export const TypingIndicator = () => {
  return (
    <div className="flex gap-3 animate-fade-in">
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-primary-foreground" />
        </div>
      </div>

      {/* Typing animation */}
      <div className="max-w-[75%] md:max-w-[60%]">
        <div
          className="px-6 py-4 rounded-2xl rounded-tl-sm bg-card border border-border/50 shadow-sm"
          style={{
            background: "var(--gradient-message-ai)",
          }}
        >
          <div className="flex gap-1.5">
            <div
              className="w-2 h-2 rounded-full bg-muted-foreground animate-typing"
              style={{ animationDelay: "0s" }}
            />
            <div
              className="w-2 h-2 rounded-full bg-muted-foreground animate-typing"
              style={{ animationDelay: "0.2s" }}
            />
            <div
              className="w-2 h-2 rounded-full bg-muted-foreground animate-typing"
              style={{ animationDelay: "0.4s" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
