import { useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { ConversationMessage, AnalysisResponse, MessageAnalysis } from "@/types/analysis";
import { useToast } from "@/hooks/use-toast";

export function useConversationAnalysis() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisMap, setAnalysisMap] = useState<Map<number, MessageAnalysis>>(new Map());
  const { toast } = useToast();

  const analyzeConversation = useCallback(async (messages: ConversationMessage[]) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke<AnalysisResponse>("analyze-french", {
        body: { messages },
      });

      if (error) {
        throw error;
      }

      if (data?.analysis) {
        const newMap = new Map<number, MessageAnalysis>();
        data.analysis.forEach((analysis) => {
          newMap.set(analysis.messageIndex, analysis);
        });
        setAnalysisMap(newMap);
      }
    } catch (err) {
      console.error("Analysis error:", err);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: err instanceof Error ? err.message : "Failed to analyze conversation",
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  return { analyzeConversation, analysisMap, isLoading };
}
