# DIALEK v1.5

**Conversational French Learning Through Transcript Analysis**

DIALEK is an adaptive language learning system that uses LLM-powered analysis to help learners improve their French through structured review of real conversation transcripts. Rather than traditional exercises or flashcards, DIALEK centres the learning process around authentic conversational practice — capturing how a learner actually speaks, then surfacing patterns, errors, and growth opportunities from that data.

## Concept

The system operates on a feedback loop:

1. **Converse** — The learner has spoken French conversations with a tutor (human or AI). These sessions are natural, topic-driven, and reflect the learner's actual communicative ability — hesitations, code-switching, and all.

2. **Transcribe** — Conversations are captured as structured transcripts, preserving the back-and-forth between learner and tutor.

3. **Analyse** — An LLM examines the learner's French output and classifies notable segments into three categories:
   - **Grammar** — verb conjugation errors, gender agreement mistakes, incorrect tense usage, structural issues
   - **Vocabulary** — wrong word choices, anglicisms, spelling errors, missing vocabulary
   - **Tutor Phrases** — key educational moments from the tutor's speech that model correct usage or introduce useful expressions

4. **Review** — The learner returns to their transcripts in a visual interface where errors are highlighted inline, clickable, and explained with corrections, grammar rules, etymology, usage examples, and learning tips.

5. **Adapt** — Over time, recurring error patterns across sessions inform what the learner should focus on, enabling the system (and any connected tutoring agents) to personalise future practice.

## Architecture

DIALEK v1.5 consists of:

| Component | Directory | Purpose |
|-----------|-----------|---------|
| **Transcript Viewer** | `DIALEK_LVBL/` | Web application for viewing and analysing conversation transcripts |
| **Analysis Function** | `DIALEK_LVBL/supabase/functions/analyze-french/` | Edge function that sends transcripts to an LLM for structured analysis |

### Analysis Pipeline

The analysis function accepts a conversation (array of `{role, content}` messages), sends it to an LLM with a structured prompt, and returns a JSON response containing per-message highlights with:

- Exact text spans and positions within each message
- Error classification (grammar / vocab / tutor)
- Corrections (for errors)
- Detailed explanations including grammar rules, vocabulary roots with etymology, usage examples, and practical tips

The response format is defined in `src/types/analysis.ts` and consumed directly by the frontend highlighting engine.

### Conversation Data

v1.5 ships with four sample conversations that document the learner's progression across sessions:

| # | Title | Theme |
|---|-------|-------|
| 1 | The "Animus" Project | Learner introduces their psychology + LLM project, discusses OCEAN framework and conversational data collection |
| 2 | The "Dialect" Project | Shift in focus from Animus to DIALEK itself — language learning through adaptive LLM agents and vocal modalities |
| 3 | Feedback Loops and "Zone Out" | Discussion of error feedback mechanisms, the need for an explicit review interface (this app), and attention management |
| 4 | The Overthinker | Reflection on overthinking vs. action, learning methodology, and the balance between planning and practice |

These conversations are real transcripts that double as both test data and a narrative record of the project's conceptual development.

## Project Context

DIALEK sits within the **BASAIRA** ecosystem alongside related projects:

- **Animus** — Psychological profiling through LLM-driven conversational assessments (OCEAN framework alternative using open-ended dialogue rather than multiple-choice questionnaires)
- **DIALEK** — Language learning through conversational analysis and adaptive feedback (this project)

Both projects share the philosophy that conversational data — messy, authentic, unstructured — is richer than traditional structured inputs, and that LLMs can extract meaningful patterns from that data to personalise learning and self-understanding.

## Getting Started

```sh
cd DIALEK_LVBL
npm install
npm run dev
```

The development server starts at `http://localhost:8080`.

See [`DIALEK_LVBL/README.md`](./DIALEK_LVBL/README.md) for detailed application documentation.
