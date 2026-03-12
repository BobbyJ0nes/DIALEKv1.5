import React from "react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  isAnalyzing: boolean;
  onAnalyze: () => void;
  hasAnalysis: boolean;
  conversationTitle: string;
}

export function Header({ isAnalyzing, onAnalyze, hasAnalysis, conversationTitle }: HeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-border bg-card px-8 py-4">
      <div>
        <h1 className="font-mono text-lg font-bold tracking-tight text-foreground uppercase">
          {conversationTitle}
        </h1>
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-wide">
          Conversation Transcript & Breakdown
        </p>
      </div>

      <Button
        onClick={onAnalyze}
        disabled={isAnalyzing}
        variant="outline"
        className="font-mono text-xs uppercase tracking-wide"
      >
        {isAnalyzing ? (
          <>
            <span className="mr-2 h-3 w-3 animate-spin rounded-full border border-current border-t-transparent" />
            Analyzing...
          </>
        ) : hasAnalysis ? (
          "Re-analyze"
        ) : (
          "Analyze"
        )}
      </Button>
    </header>
  );
}
