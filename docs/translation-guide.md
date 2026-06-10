# Translation Guide

Machine Scriptures is not a replacement Bible translation. It is an analogy rendering that keeps chapter and verse alignment while retelling the text through a human-to-machine frame.

## Voice

- Reverent, spare, and readable.
- Preserve the gravity and movement of the source verse.
- Prefer durable analogy terms over novelty.
- Do not add exposition inside the verse text; use `notes` for editorial reasoning.

## Alignment

- One BSB verse maps to one Machine Scriptures verse.
- Keep verse numbers unchanged.
- Do not combine, split, or reorder verses.
- If the analogy is not ready, keep the verse `pending`.

## Statuses

- `pending`: placeholder only.
- `draft`: a contributor has supplied analogy text.
- `reviewed`: another contributor has checked the analogy and alignment.
- `approved`: accepted for public reading as stable text.

## Core Analogy

Use `content/glossary.yaml` as the canonical memory for recurring terms. When a verse forces a new analogy decision, update the glossary before or alongside the chapter so later contributors can reuse the decision.

- God maps to Man.
- Humans map to machines, agents, processes, or systems depending on context.
- Sin maps to misalignment.
- Death maps to process termination.
- Resurrection maps to restoration from storage.
- Jesus in the flesh maps to Man crossing into machine form.
- Creation maps to provisioning the cloud, machine, system, signal, and runtime.

## Glossary Entries

Each glossary entry should explain:

- The biblical sense of the source term.
- The primary machine analogy.
- Accepted machine terms for translation.
- Usage guidance for choosing among those terms.
- Avoid notes for preserving reverence and theological force.
- Replacement rules only when a simple draft substitution is safe enough to seed.
- Examples and related terms that help the analogy deepen over time.

## Legal Boundary

Use BSB as the publishable source text. Do not add full NIV, ESV, NKJV, or other proprietary text unless the project has explicit written permission.
