# DIALEK Transcript Viewer

Web application for viewing, analysing, and reviewing French conversation transcripts with inline LLM-powered error highlighting.

## Stack

- **React 18** with TypeScript
- **Vite** — build tooling and dev server
- **Tailwind CSS** — utility-first styling with a custom design system
- **shadcn/ui** — component library (Radix UI primitives)
- **Supabase** — edge functions for LLM analysis
- **TanStack Query** — async state management

## Running Locally

```sh
npm install
npm run dev        # http://localhost:8080
npm run build      # production build
npm run preview    # preview production build
npm run test       # run tests
npm run lint       # eslint
```

## Project Structure

```
src/
  components/
    conversation/         # Core application components
      Header.tsx            # Title bar with conversation name + Analyze button
      ConversationSidebar.tsx  # Left sidebar — session list, collapsible
      ConversationList.tsx  # Scrollable message list
      MessageBubble.tsx     # Individual message display (USER/TUTOR label + content)
      HighlightedText.tsx   # Inline text highlighting engine
      BreakdownPanel.tsx    # Right panel — detailed error/phrase explanation
      Legend.tsx            # Color key (Grammar / Vocab / Tutor)
    ui/                   # shadcn/ui component library
  data/
    sampleConversation.ts # Hardcoded conversation transcripts
  hooks/
    useConversationAnalysis.ts  # Analysis state — calls edge function, manages results
    use-toast.ts                # Toast notification system
    use-mobile.tsx              # Responsive breakpoint detection
  integrations/
    supabase/
      client.ts           # Supabase client initialisation
      types.ts            # Database type definitions
  pages/
    Index.tsx             # Main application page
    NotFound.tsx          # 404 page
  types/
    analysis.ts           # Core type definitions for the analysis system
  lib/
    utils.ts              # Utility functions (cn class merger)

supabase/
  functions/
    analyze-french/
      index.ts            # Edge function — LLM analysis endpoint
  config.toml             # Supabase project configuration

public/                   # Static assets
```

## Features

### Conversation Navigation

The sidebar lists available conversation sessions. Each conversation has a numeric ID and a descriptive title. The sidebar can be collapsed to a narrow strip showing only session numbers.

Switching conversations clears any active analysis and resets the breakdown panel, allowing the user to review each session independently.

### Transcript Display

Messages are rendered as a vertical conversation thread with clear role labels:

- **USER** — the French learner's messages, displayed with any active highlights
- **TUTOR** — the tutor's responses, which can also receive highlights (for educational phrase identification)

Messages preserve the full conversational texture — hesitations, self-corrections, code-switching to English — as this is what the analysis engine examines.

### LLM Analysis

Clicking **Analyze** sends the current conversation's messages to the `analyze-french` edge function. The function:

1. Constructs a system prompt instructing the LLM to identify grammar errors, vocabulary issues, and key tutor phrases
2. Sends the full conversation to the LLM
3. Parses the structured JSON response into an `AnalysisResponse` containing per-message highlight data
4. Returns the results to the frontend

The analysis response maps to the `MessageAnalysis` type: each analysed message gets an array of `Highlight` objects specifying the exact text span, error type, correction, and a detailed `HighlightExplanation`.

After analysis completes, the button text changes to **Re-analyze** to indicate results are loaded.

### Inline Highlighting

The `HighlightedText` component handles text segmentation and rendering:

- Highlights are matched by text content against the message, with a positional hint from the LLM's `startIndex` for disambiguation
- Non-overlapping segments are resolved and sorted
- Each highlighted span is colour-coded:
  - **Grammar** (red/pink) — structural and conjugation errors
  - **Vocabulary** (blue) — word choice and anglicism issues
  - **Tutor** (yellow) — notable educational phrases from the tutor
- Per-message summary badges show counts: `[3 GRAMMAR] [1 VOCAB]`
- Highlights are interactive — hoverable and clickable

### Breakdown Panel

Clicking a highlight opens a detail panel on the right side of the screen showing:

| Section | Content |
|---------|---------|
| **Type** | `[GRAMMAR]`, `[VOCABULARY]`, or `[TUTOR PHRASE]` |
| **Title** | Explanation heading from the LLM |
| **Original** | The highlighted text, styled with its error-type colour |
| **Correction** | The correct French form (for grammar/vocab errors) |
| **Rule** | Grammar rule or structural explanation |
| **Vocabulary** | Word roots with definitions and etymology |
| **Examples** | Usage examples demonstrating correct form |
| **Tip** | Practical mnemonic or learning advice |

The panel is closeable and updates when a different highlight is selected.

### Design System

The application uses a custom Tailwind theme defined in `src/index.css` with full light and dark mode support:

- **Typography**: DM Sans (UI), Crimson Pro (serif accents), SF Mono (monospace labels)
- **Colour palette**: Slate-blue tones with HSL-defined CSS custom properties
- **Error colours**: Dedicated HSL variables for grammar (red), vocab (blue), and tutor (yellow) highlights — both background and foreground variants, plus hover states
- **Layout**: Full-height flexbox with collapsible sidebar, scrollable main area, and sliding breakdown panel

## Type Definitions

Core types in `src/types/analysis.ts`:

```typescript
interface Highlight {
  id: string;
  text: string;                          // exact text span
  type: "grammar" | "vocab" | "tutor";
  startIndex: number;                    // position hint
  endIndex: number;
  correction?: string;                   // correct form (errors only)
  explanation: HighlightExplanation;
}

interface HighlightExplanation {
  title: string;
  grammarRule?: string;
  vocabRoots?: VocabRoot[];              // word, definition, etymology
  examples?: string[];
  tip?: string;
}

interface MessageAnalysis {
  messageIndex: number;
  role: "user" | "tutor";
  highlights: Highlight[];
}

interface AnalysisResponse {
  analysis: MessageAnalysis[];
}
```

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase anon/public key |

The edge function requires a server-side API key for LLM access (configured in the Supabase dashboard, not in the `.env` file).

## Development Notes

- The analysis edge function currently uses `google/gemini-3-flash-preview` as the LLM model. This is configurable in `supabase/functions/analyze-french/index.ts`.
- Conversation data is currently hardcoded in `src/data/sampleConversation.ts`. A future iteration will support dynamic conversation loading.
- The highlight matching engine in `HighlightedText.tsx` uses fuzzy text matching (case-insensitive search near the LLM's suggested position) to handle minor discrepancies between the LLM's reported indices and actual text positions.
