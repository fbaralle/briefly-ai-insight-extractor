# 🧠 Briefly: AI Insight Extractor

A small Next.js app that turns long-form unstructured text (meetings, interviews, customer feedback) into structured, actionable insights for non-technical product teams.

---

## README Index

- [Getting started](#getting-started)
- [Environment Setup](#environment-setup)
- [Decisions, Assumptions, and Model Control](#decisions-assumptions-and-model-control)
  - [Goals](#goals)
  - [Key Product Decisions](#key-product-decisions)
  - [Insight Output Design](#insight-output-design)
  - [Model Control (How behavior is guided)](#model-control-how-behavior-is-guided)
  - [LLM Integration Choice](#llm-integration-choice)
  - [Assumptions](#assumptions)
  - [Tradeoffs and Limitations](#tradeoffs-and-limitations)
  - [Potential Next Improvements (if extended)](#potential-next-improvements-if-extended)

---

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- TailwindCSS
- OpenAI (openai-node) for LLM processing
- Zod for schema validation

---

## Getting Started

### 1) Install packages

```bash
npm install
```

### 2) Configure environment variables

First, check [Environment Setup](#environment-setup).\
Then create a `.env.local` file:

```bash
cp .env.example .env.local
```

### 3) Run the app

```bash
npm run dev
```

Then open: http://localhost:3000

## Environment Setup

## 🧪 Demo Mode (Mock LLM)

By default, the app can run in Demo Mode (mocked LLM response).
This is ideal for:

- local development
- Vercel preview deployments
- deterministic UI/testing

Enable Demo Mode explicitly:
`.env` file

```bash
MOCK_LLM=true
```

## 🤖 Enable Real LLM (OpenAI)

To use the real OpenAI API:

### 1) Add your OpenAI API key

In `.env.local`:

```bash
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4.1-mini
MOCK_LLM=false
```

### 2) Restart the dev server

```bash
npm run dev
```

### 3) Confirm it’s working

When calling the analyze endpoint, responses should come from the model (not the mock).

## Environment Behavior

- Local dev (`NODE_ENV=development`): Mock
- Vercel Preview: Mock
- Production (`NODE_ENV=production`): Real (if `OPENAI_API_KEY` set)

---

# Decisions, Assumptions, and Model Control

This sections explains the reasoning behind the implementation choices for the "Briefly AI Insight Extractor" take-home assignment.

## Goals

- Turn unstructured text into structured insights that a product team can act on
- Keep output readable for non-technical users
- Handle probabilistic model behavior safely (evidence + confidence + guardrails)
- Time-boxed scope: prioritize the core insight extraction loop

---

## Key Product Decisions

### UI / UX

**Decision:** A two-column layout: input on the left, structured insights on the right.\
**Why:** It mirrors a real internal tool workflow: paste text → get actionable output.\

### Usability features

- **Document type selector** (Auto / Meeting / Interview / Customer Feedback / Other)  
  Allows users to override auto-detection when the document context is already known.

- **Output mode toggle** (Flexible vs Strict)  
  _Flexible_ enables richer, content-adaptive sections, while _Strict_ biases toward a smaller, more conservative report.

- **Clear loading and error states**  
  Communicates progress during processing and prevents silent failures when interacting with the LLM.

- **Evidence quotes surfaced next to claims**  
  Improves trust and auditability by allowing users to verify where insights came from in the source text.

- **Save report button (JSON export)**  
  Exports a JSON file containing both the **input document and the generated output**, along with relevant metadata.
  - In this demo, saving is implemented as a **local JSON export**.
  - In a production setting, the same payload would also be persisted to a database.

- **History menu (saved reports)**  
  Provides quick access to previously saved insight reports.
  - Currently backed by **demo data only** and enabled when `MCL_LLM=true`.
  - A real backend persistence layer was not implemented due to time constraints.

- **Theme selector (Light / Dark)**  
  Improves readability in different environments and aligns with expectations for internal tooling.

- **Load sample button**  
  Loads a representative example document so users can immediately test the workflow without providing their own input.

---

## Insight Output Design

### Base schema + adaptive extension

**Decision:** Always return a stable base schema, plus `customSections[]` for content-tailored sections.
\
**Why:** Ensures the UI can always render, while still allowing meetings and interviews to produce different “extra” sections.\
**Core sections (always present):**

- `executiveSummary`
- `keyThemes`
- `actionItems`
- `risks`
- `openQuestions`
- `modelNotes`

**Adaptive extension:**

- `customSections[]` enables document-specific structures (e.g., “Decisions”, “Customer Pain Points”, “Feature Requests”).

---

## Model Control (How behavior is guided)

### Grounding with evidence

**Rule:** Important claims must include supporting quotes in `evidence[]`.\
**Reason:** Reduces hallucinations and increases user trust.

### Confidence labeling

**Rule:** Each action/risk includes confidence: `low | medium | high`.\
**Reason:** Communicates uncertainty and makes the tool safer for decision-making.

### No fabrication

**Rule:** Never invent owners, dates, or decisions.

- If missing, set to `null` or `TBD` or omit optional details and add a warning.

**Reason:** Auditing contexts require conservative extraction.

### Coverage fallback guardrail (edge cases)

The model must compute `meta.coverage_ratio` over the core sections:
Core sections = `executiveSummary`, `keyThemes`, `actionItems`, `risks`, `openQuestions`, `modelNotes`.

**If < 50% coverage:**

- Set `coverage_ratio < 0.5`
- Add warnings explaining why (too short, vague, noisy text)
- Do NOT hallucinate to fill missing sections
- Add `customSections: ["What I need to extract better insights"]` with specific suggestions

This explicitly handles low-signal documents.

### Validation and one repair retry

Even with structured prompting, models can return invalid JSON.\
**Implementation:** Validate with Zod. If invalid, run a single “repair to schema” retry using the validation error message.\
**Reason:** Practical robustness under time constraints.\
**Cons:** Can increase the LLM token consumption significantly, this should be optimised.

---

## LLM Integration Choice

### Why openai-node

- Minimal dependencies and clear control over prompting and schema validation
- Works cleanly in **Next.js** Route Handlers
- Easy to explain and reason about in a take-home

---

## Assumptions

- Input is pasted plain text (no OCR, no PDFs/audio processing)
- No authentication, persistence, or multi-tenant access (out of scope)
- Output is “best effort” and intended to support humans, not replace judgment
- English-first (may work with other languages but not tuned)

---

## Tradeoffs and Limitations

- **Hallucinations cannot be eliminated**, only mitigated (evidence + conservative rules + warnings)
- **Chunking not implemented by default** to keep scope small; long documents may require chunking + reduce step in a future iteration
- **No RAG / external knowledge**: insights are derived only from the provided text
- **Doc type inference can be wrong**: user override exists to correct it
- **Schema rigidity vs flexibility**: base schema ensures rendering; `customSections` provides controlled flexibility

---

## Potential Next Improvements (if extended)

- Add chunking + map/reduce consolidation for very long documents
- Add streaming responses in the UI (possibly via Vercel AI SDK)
- Add “highlight in source” by storing quote offsets/locations
- Add persistence (save reports, export to JSON/Markdown)
