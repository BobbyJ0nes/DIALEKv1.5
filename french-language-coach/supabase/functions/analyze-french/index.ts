import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface Message {
  role: "user" | "tutor";
  content: string;
}

interface AnalysisRequest {
  messages: Message[];
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = (await req.json()) as AnalysisRequest;
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are an expert French language tutor analyzing a conversation between a French learner and their tutor.

Your task is to analyze the USER's French text and identify:
1. GRAMMAR errors - mistakes in verb conjugation, gender agreement, tense usage, sentence structure
2. VOCAB errors - incorrect word usage, wrong vocabulary, spelling mistakes, anglicisms

For TUTOR messages, identify key educational phrases that could help the learner.

For each message, return a JSON object with this structure:
{
  "analysis": [
    {
      "messageIndex": 0,
      "role": "user",
      "highlights": [
        {
          "id": "unique-id",
          "text": "the exact problematic text",
          "type": "grammar" | "vocab",
          "startIndex": 0,
          "endIndex": 10,
          "correction": "correct version in French",
          "explanation": {
            "title": "Error Type Name",
            "grammarRule": "Explanation of the grammar rule in English",
            "vocabRoots": [
              {"word": "French word", "definition": "English definition", "etymology": "word origin if relevant"}
            ],
            "examples": ["example sentence 1", "example sentence 2"],
            "tip": "helpful tip for remembering"
          }
        }
      ]
    },
    {
      "messageIndex": 1,
      "role": "tutor",
      "highlights": [
        {
          "id": "unique-id",
          "text": "key phrase from tutor",
          "type": "tutor",
          "startIndex": 0,
          "endIndex": 20,
          "explanation": {
            "title": "Phrase Breakdown",
            "grammarRule": "Grammatical structure explanation",
            "vocabRoots": [
              {"word": "word", "definition": "meaning", "etymology": "origin"}
            ],
            "examples": ["usage example"],
            "tip": "helpful context"
          }
        }
      ]
    }
  ]
}

Be thorough but focused. Only highlight genuine errors for users, and key learning moments for tutors.
Return ONLY valid JSON, no markdown or other formatting.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { 
            role: "user", 
            content: `Analyze this French conversation. The user is learning French and speaks English natively.\n\nConversation:\n${messages.map((m, i) => `${m.role.toUpperCase()}: ${m.content}`).join("\n\n")}` 
          },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required, please add credits to your workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";
    
    // Parse the JSON response
    let analysis;
    try {
      // Remove any markdown code blocks if present
      const cleanContent = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      analysis = JSON.parse(cleanContent);
    } catch (parseError) {
      console.error("Failed to parse AI response:", content);
      return new Response(JSON.stringify({ error: "Failed to parse analysis", raw: content }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify(analysis), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("analyze-french error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), 
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
