# Learn Chinese V1

An Expo / React Native Android learning-app foundation for an English-speaking Mandarin beginner. It includes four Level 0 foundation units, draft lesson flows for all 45 HSK 1–3 map units, starter vocabulary, a searchable word list, local SQLite progress, spaced-retrieval scheduling, an interactive learning-module hub, email-link authentication, a Supabase progress table, and a protected Supabase Edge Function for an AI tutor.

## Important scope

The course map is an authored instructional plan, not a verbatim reproduction and not an exam guarantee. Four Level 0 lessons and draft flows for all 45 HSK map units are now available; each is a starting point with a focal word or phrase and a model example, not the complete 5–8-word reviewed lesson envisioned in the handoff. The first 15 units include distinct activities for all key dimensions, but licensed listening audio and automatic speech scoring are unavailable, and handwriting support is currently a one-character prototype. All content is marked draft and needs Mandarin educator review. The module hub includes working starter activities and clearly identifies capabilities that need more content. This is a continuing product build, **not yet a complete exhaustive course**. Complete HSK 1–3 vocabulary/character inventories, full-length exam modules, licensed recordings, and complete stroke-order coverage are still needed. Cloud features require your own Supabase project. Do not publish API secrets in GitHub or the Android app.

Official reference: [Chinese Testing International HSK page and syllabus](https://www.chinesetest.cn/hsk). The syllabus describes a three-stage, nine-level framework and covers tasks, topics, vocabulary, grammar, and characters.

## Run locally

Prerequisites: Node.js LTS and npm.

```sh
npm install
npx expo start
```

Create a local `.env` based on `.env.example` only if you have configured Supabase. The app works without cloud configuration, but sign-in, cloud sync, and AI responses will be unavailable.

## Upload to GitHub

1. Sign in at [github.com](https://github.com) and create a new **private** repository named `learn-chinese-v1`.
2. On the repository page choose **Add file → Upload files**.
3. Upload the project files and folders from this project directory. Do not upload `.env`, API keys, `node_modules`, or build output.
4. Commit the upload to the repository's `main` branch.

Alternatively, from a terminal opened in this directory:

```sh
git init
git add .
git commit -m "Initial Learn Chinese V1 source"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_NAME/learn-chinese-v1.git
git push -u origin main
```

Replace `YOUR_GITHUB_NAME` with your GitHub username. Git must be installed for these commands.

## Build and download an APK with GitHub Actions

The repository includes `.github/workflows/build-android-apk.yml`. GitHub Actions installs the build tools, regenerates the native Android project, builds a standalone release-variant APK with the JavaScript bundle embedded, and uploads it as an artifact. The APK is signed with the generated debug key for direct sideloading; it does not require Google Play or an Expo account. No Supabase setup or GitHub secret is required.

1. On GitHub, create a repository and upload the project source. Include `package.json`, `package-lock.json`, `app.json`, `eas.json`, `app/`, `src/`, `supabase/`, and `.github/workflows/build-android-apk.yml`. Do not upload `.env`, `node_modules/`, `dist/`, or generated `android/build/` files.
2. Commit the upload to the repository's `main` branch. The workflow starts automatically. Alternatively, open the repository's **Actions** tab, select **Build Android APK**, choose **Run workflow**, and run it on `main`.
3. Open the completed **Build Android APK** run and download the `mandarin-master-android-apk` artifact from **Artifacts**.
4. Extract the downloaded ZIP and transfer `app-release.apk` to the Android phone. Open it to install; Android may ask you to allow installs from that file manager or browser.

This standalone APK is debug-signed for direct testing and sideloading, not Google Play distribution. GitHub keeps each artifact for 14 days; run the workflow again for a fresh APK.

## Continue in Gemini

Read `GEMINI_START_HERE.md` for a project-specific handoff prompt. For Gemini code work, use **Add files → More uploads → Import code → Upload folder** and select the extracted project folder, or import your GitHub repository URL. Google currently limits a ZIP attachment to 10 contained files; this project is a multi-file app, so use code-folder or GitHub import instead of attaching the full source ZIP as a ZIP file. See [Gemini file and code upload instructions](https://support.google.com/gemini/answer/14903178).

## Generate an installable Android APK with Expo EAS

GitHub stores your source code; Expo EAS performs the Android build in the cloud. You need an Expo account and an internet connection.

1. Install Node.js LTS, then open PowerShell or Terminal in the downloaded project directory.
2. Run `npm install`.
3. Sign up or sign in at [expo.dev](https://expo.dev).
4. Run `npx eas-cli@latest login` and sign in to Expo.
5. Run `npx eas-cli@latest build:configure`. Accept the setup prompts; this links this app to your Expo project and adds its project ID to the app configuration.
6. Start an installable APK build with `npx eas-cli@latest build --platform android --profile preview`.
7. When the build finishes, open the build link EAS prints and download the APK to your Android phone. Open the downloaded file to install it; Android may ask you to allow installs from that browser.

The `preview` profile in `eas.json` requests an APK. The `production` profile requests an Android App Bundle (`.aab`) for Google Play submission. A successful build is not verified until EAS completes it and provides the artifact.

## Configure Supabase (optional; needed for cloud features)

1. Create a Supabase project and apply `supabase/migrations/202612100001_initial.sql` in its SQL editor.
2. Add the project URL and **public anon/publishable key** to a local `.env` using `.env.example` as a template. These public app values are not service-role secrets.
3. Deploy `supabase/functions/tutor` as an Edge Function with JWT verification enabled.
4. Set `OPENAI_API_KEY` as a Supabase Edge Function secret. Never put it in `.env`, GitHub, or app code.
5. Configure EAS build environment variables for `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` before building a cloud-connected APK. These are public app configuration values; backend secrets stay in Supabase.

Email-link sign-in also requires configuring allowed redirect URLs in Supabase and verifying the callback flow on a device. Cloud sync and AI tutor have not been verified against a live project.

## Useful files

- `app/`: Expo Router screens
- `src/courseMap.ts`: 45-unit curriculum map, outcomes, grammar targets, and skill/checkpoint plan
- `src/learningDesign.ts`: first-15 integrated skill dimensions and lesson requirements
- `.github/copilot-instructions.md`: detailed product, curriculum, security, and implementation requirements for GitHub Copilot
- `src/curriculum.ts`: sample vocabulary lessons and starter word bank
- `app/course.tsx`: course-map screen
- `src/progress.ts`: local and cloud progress handling
- `supabase/migrations/`: progress schema and row-level security
- `supabase/functions/tutor/`: server-side AI proxy
- `eas.json`: APK and Play Store build profiles
