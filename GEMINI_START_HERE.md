# Learn Chinese — Gemini Project Handoff

You are taking over the Learn Chinese Android application repository. Your job is to inspect and improve the real source code, then implement and verify the agreed product. Do not answer with only a plan, mockup, or generic advice.

## Product

- Android app: **Learn Chinese**.
- Learner: English-speaking absolute beginner.
- Teaching language: English.
- Target language: Simplified Mandarin Chinese.
- Destination: HSK 1 through HSK 3.
- Design: original, polished, friendly gamified learning experience; do not copy another app's protected assets or content.
- Online-first cloud services, with useful lesson caching and local progress during connectivity loss.
- Secure AI tutor. Never put OpenAI or service-role secrets in the APK, repository, or client environment.
- Authentic native-speaker audio only with documented speaker consent and reuse license.
- Delivery goal: verifiable installable Android APK.

## First actions

1. Inspect the whole repository and read `README.md`, `.github/copilot-instructions.md`, `src/courseMap.ts`, and `src/learningDesign.ts`.
2. Explain briefly what exists and what is incomplete, then begin implementing the highest-priority missing functionality.
3. Keep the project buildable and make small, coherent changes. Do not delete useful starter code without a reason.

## Course requirement

There are 45 planned units in `src/courseMap.ts`. The first 15 must be integrated experiences covering all 15 dimensions in `src/learningDesign.ts`: Pinyin/pronunciation, tones, characters/radicals, stroke order/handwriting, vocabulary, grammar, listening, speaking, conversation, reading, writing, culture/pragmatics, real-life tasks, spaced review, and assessment. A map is not a lesson: author and implement actual teachable content for every unit.

For every lesson include:

- measurable learner outcome and prerequisites;
- accurate Simplified Chinese, tone-marked Pinyin, reviewed English glosses, usage notes, grammar, and natural examples;
- integrated exercises across the relevant language skills;
- answer keys, useful explanations, remediation, and review prompts;
- audio attribution/license metadata where audio is used;
- schema-valid content and educator review status.

Cover official HSK tasks, topics, vocabulary, grammar, and characters. Record the syllabus edition and link; clearly separate exam requirements from app-authored enrichment. Do not claim official certification or guaranteed exam results. Do not reproduce copyrighted textbook lessons or proprietary app content.

## App and backend requirements

Implement working course progression, diagnostic/placement, lessons, Pinyin/tone practice, dictionary, handwriting, grammar, native audio listening, speaking feedback, graded reading, conversation role-play, smart review, HSK practice, progress dashboard, account/profile, and settings. Include offline lesson caching and durable local progress; sync safely when online and resolve conflicts without silently losing learner data.

Use the repository's Expo/React Native/TypeScript, SQLite, Supabase, and EAS architecture unless a concrete issue justifies a change. Enforce Supabase row-level security. Complete email-link auth/deep-link handling. The AI tutor must be server-side, authenticated, input-validated, rate-limited, and safe about failures. Never expose secrets in GitHub or the Android client.

## Verification and handoff

- Add automated curriculum/schema/progression/scoring/review/sync/security checks.
- Run install, typecheck, tests, and Android build when available; fix failures introduced.
- Produce an APK only if a build service completes successfully; link the actual artifact.
- Report exact checks and results, backend/audio credentials still required, and remaining work. Never claim tests, deployments, licensed audio, or APK output that you did not verify.

## How to load this project in Gemini

For code editing, prefer Gemini's **Add files → More uploads → Import code → Upload folder** and select the extracted project folder, or import the GitHub repository URL after uploading it to GitHub. Google documents one code folder or GitHub repository (up to 5,000 files and 100 MB) per chat. Gemini's ZIP upload currently has a maximum of 10 contained files, so do not use the full source ZIP as a ZIP attachment for this multi-file repository. Attach this handoff document separately if needed, then send the instruction below.

### First message to Gemini

> Read `GEMINI_START_HERE.md`, `.github/copilot-instructions.md`, and the full repository. Summarize the existing implementation and gaps in no more than 10 bullets, then immediately implement the first complete integrated lesson end to end (content data, UI, local progress, accessible states, and tests). Keep all API secrets server-side. Run the checks available in your environment and report exact outcomes. Continue in reviewable milestones until all requirements in the handoff are implemented; never call a course map a completed course or claim an APK exists without a verified build artifact.
