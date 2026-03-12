import React from "react";
import { cn } from "@/lib/utils";
import type { ConversationData } from "@/data/sampleConversation";

interface ConversationSidebarProps {
  conversations: ConversationData[];
  selectedId: number;
  onSelect: (id: number) => void;
  isCollapsed: boolean;
  onToggle: () => void;
}

export function ConversationSidebar({
  conversations,
  selectedId,
  onSelect,
  isCollapsed,
  onToggle,
}: ConversationSidebarProps) {
  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-card transition-all duration-200",
        isCollapsed ? "w-12" : "w-64"
      )}
    >
      {/* Toggle button */}
      <button
        onClick={onToggle}
        className="flex h-12 items-center justify-center border-b border-border text-xs font-mono text-muted-foreground hover:bg-muted/50 transition-colors"
      >
        {isCollapsed ? "»" : "« SESSIONS"}
      </button>

      {/* Conversation list */}
      <nav className="flex-1 overflow-y-auto">
        {conversations.map((conv) => (
          <button
            key={conv.id}
            onClick={() => onSelect(conv.id)}
            className={cn(
              "w-full text-left border-b border-border transition-colors",
              isCollapsed ? "px-0 py-3" : "px-4 py-3",
              selectedId === conv.id
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted/30 hover:text-foreground"
            )}
          >
            {isCollapsed ? (
              <span className="flex items-center justify-center font-mono text-sm">
                {conv.id}
              </span>
            ) : (
              <div className="space-y-1">
                <div className="font-mono text-xs text-muted-foreground">
                  CONVERSATION {conv.id}
                </div>
                <div className="text-sm font-medium truncate">
                  {conv.title}
                </div>
              </div>
            )}
          </button>
        ))}
      </nav>
    </aside>
  );
}
