# Copilot instructions — Learn Chinese V1

## Product goal
Build a professional Android Mandarin learning application for English-speaking absolute beginners, progressing through HSK 1, HSK 2, and HSK 3. Use Simplified Chinese and original visual design inspired by proven language-learning patterns. Never copy another app's branding, artwork, audio, or proprietary lessons.

## Start by inspecting
Read `README.md`, `src/courseMap.ts`, `src/learningDesign.ts`, and the current Expo/Supabase code before editing. Treat `src/courseMap.ts` as the 45-unit progression blueprint, not as completed lesson content. Do not label the app/course complete merely because the map exists.

## The first 15 units must be genuinely integrated
Every one of the first 15 learner-facing units must combine the relevant dimensions listed in `src/learningDesign.ts`: pronunciation/Pinyin, tone perception, characters/radicals, stroke order/handwriting, vocabulary, grammar, listening, speaking, conversation, reading, writing, cultural pragmatics, real-life task, spaced review, and assessment. Give each unit its own appropriate practice, not 15 unrelated feature demos. A dimension may be marked not applicable only with a clear pedagogical reason.

## Full course requirements
- Turn all 45 course-map units into teachable lessons with reviewed learning objectives, vocabulary, natural Simplified Chinese examples, tone-marked Pinyin, concise English explanations, answer keys, audio scripts, and skill-integrated activities.
- Cover the official current HSK syllabus domains: tasks, topics, vocabulary, grammar, and characters. Record syllabus edition and source in curriculum metadata; distinguish official exam requirements from app-authored enrichment.
- Add placement/diagnostic, progressive lesson unlocks, review scheduling, unit tests, cumulative checks, and mock exam experiences. Explain incorrect answers and adapt review to mistakes.
- Implement working modules for pronunciation, vocabulary, handwriting/stroke order, grammar, listening, speaking, graded reading, conversation role-play, dictionary, smart revision, HSK centre, and progress dashboard.
- Keep lessons usable when temporarily offline with cached content and local progress. Sync safely when online; resolve conflicts by documented timestamps/versioning and never lose local records silently.

## Accuracy, audio, AI, and security
- Do not invent claims that the curriculum is an official textbook or exam guarantee. Validate educational content with a qualified Mandarin educator.
- Only use audio with documented license and speaker consent. Track attribution/license metadata. Never scrape or redistribute commercial-app recordings. Never replace missing authentic audio with unlicensed/generated audio while claiming it is native-speaker speech.
- Keep OpenAI and service-role secrets exclusively on the backend. Validate auth, input size, abuse limits, and error handling on AI endpoints. Do not log user secrets or sensitive conversation content unnecessarily.
- Enforce Supabase row-level security for all user-owned data. Handle email-link redirect/deep links and session persistence correctly.

## Engineering expectations
- Preserve Expo Router, TypeScript, SQLite local storage, Supabase backend, and EAS Android build unless a concrete incompatibility requires a documented change.
- Build reusable, accessible components and typed content schemas. Keep curriculum content separate from screen rendering.
- Add content-schema validation, unit tests for progression/review/scoring/sync conflict behavior, and CI checks. Never include `.env`, credentials, or keystores in commits.
- Run install, typecheck, tests, and Android build where available. Report exact commands and outcomes. Do not claim an APK or cloud deployment unless its artifact/service state is verified.
- Work in small, reviewable changes. After each batch, summarize files changed, verification results, remaining gaps, and next logical milestone.
