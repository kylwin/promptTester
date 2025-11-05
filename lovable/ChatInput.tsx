import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "./ui/button";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 md:p-6 border-t border-border/50 bg-card/80 backdrop-blur-sm"
    >
      <div className="max-w-4xl mx-auto relative">
        <div className="relative flex items-center gap-2 p-1 rounded-full bg-background border-2 border-border shadow-lg hover:shadow-xl transition-all duration-300 hover:border-primary/50">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={disabled}
            className="flex-1 px-4 py-3 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none text-sm md:text-base rounded-full"
          />
          <Button
            type="submit"
            disabled={!input.trim() || disabled}
            size="icon"
            className="rounded-full w-12 h-12 bg-gradient-to-br from-primary to-accent hover:from-primary/90 hover:to-accent/90 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all duration-300"
          >
            <Send className="w-5 h-5 text-primary-foreground" />
          </Button>
        </div>
      </div>
    </form>
  );
};
