import React, { useState, useCallback } from "react";
import { Header } from "@/components/conversation/Header";
import { Legend } from "@/components/conversation/Legend";
import { ConversationList } from "@/components/conversation/ConversationList";
import { BreakdownPanel } from "@/components/conversation/BreakdownPanel";
import { ConversationSidebar } from "@/components/conversation/ConversationSidebar";
import { useConversationAnalysis } from "@/hooks/useConversationAnalysis";
import { conversations } from "@/data/sampleConversation";
import type { Highlight } from "@/types/analysis";
import { cn } from "@/lib/utils";

const Index = () => {
  const { analyzeConversation, analysisMap, isLoading } = useConversationAnalysis();
  const [selectedHighlight, setSelectedHighlight] = useState<Highlight | null>(null);
  const [hoveredHighlightId, setHoveredHighlightId] = useState<string | null>(null);
  const [selectedConversationId, setSelectedConversationId] = useState(1);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const selectedConversation = conversations.find((c) => c.id === selectedConversationId) || conversations[0];

  const handleAnalyze = useCallback(() => {
    analyzeConversation(selectedConversation.messages);
  }, [analyzeConversation, selectedConversation]);

  const handleHighlightClick = useCallback((highlight: Highlight) => {
    setSelectedHighlight(highlight);
  }, []);

  const handleClosePanel = useCallback(() => {
    setSelectedHighlight(null);
  }, []);

  const handleConversationSelect = useCallback((id: number) => {
    setSelectedConversationId(id);
    setSelectedHighlight(null);
    // Clear analysis when switching conversations
  }, []);

  const hasAnalysis = analysisMap.size > 0;

  return (
    <div className="flex h-screen flex-col bg-background font-sans">
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <ConversationSidebar
          conversations={conversations}
          selectedId={selectedConversationId}
          onSelect={handleConversationSelect}
          isCollapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        {/* Main content area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header
            isAnalyzing={isLoading}
            onAnalyze={handleAnalyze}
            hasAnalysis={hasAnalysis}
            conversationTitle={selectedConversation.title}
          />

          <Legend className="border-b border-border bg-muted/20 px-8 py-3" />

          <div className="flex flex-1 overflow-hidden">
            {/* Conversation area */}
            <main
              className={cn(
                "flex-1 transition-all duration-200 overflow-hidden",
                selectedHighlight ? "w-[60%]" : "w-full"
              )}
            >
              <ConversationList
                messages={selectedConversation.messages}
                analysisMap={analysisMap}
                onHighlightClick={handleHighlightClick}
                hoveredHighlightId={hoveredHighlightId}
                onHighlightHover={setHoveredHighlightId}
              />
            </main>

            {/* Breakdown panel */}
            <aside
              className={cn(
                "transition-all duration-200 overflow-hidden",
                selectedHighlight ? "w-[380px]" : "w-0"
              )}
            >
              <BreakdownPanel
                highlight={selectedHighlight}
                onClose={handleClosePanel}
              />
            </aside>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between border-t border-border bg-card px-8 py-3">
            <div className="font-mono text-xs text-muted-foreground uppercase tracking-wide">
              Session Context: [{selectedConversationId}]
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              {hasAnalysis ? (
                <span>
                  {Array.from(analysisMap.values()).reduce(
                    (acc, analysis) => acc + (analysis.highlights?.length || 0),
                    0
                  )}{" "}
                  highlights
                </span>
              ) : (
                <span>Click "Analyze" to begin</span>
              )}
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Index;
