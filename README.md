# llingo (Dragon French Quest)

A lightweight, local-first, Duolingo-style French learning web app built in vanilla HTML/CSS/JS — zero frameworks, zero accounts, zero ads, and offline-friendly.

Aligned to **UK Year 8 / ISEB 13+ Common Entrance (Level 1 Core)** French.

## Features

- **8 Structured Units / 10 Lessons / 75 Interactive Challenges**:
  1. About Me, Family & Gender Articles (`le / la / un / une`)
  2. The Big 4 Verbs (`être`, `avoir`, `aller`, `faire`)
  3. School Subjects & Opinions (`parce que c'est...`)
  4. Sports, Rugby, Swimming & Free Time (`jouer à` vs `faire de`)
  5. Food, Meals & Daily Routine
  6. Near Future (`Le Futur Proche: aller + infinitif`)
  7. Past Tense (`Le Passé Composé` with `avoir` & `être`)
  8. Weather, Travel & 3-Tense CE Challenge
- **6 Exercise Modes**:
  - Multiple Choice (`FR → EN` & `EN → FR`)
  - Listening (`🔊` normal + `🐢` 0.7× slow playback via native OS/browser `fr-FR` TTS)
  - Word-Bank Sentence Builder
  - Typing & Verb Conjugation (with clickable French accent bar: `é è ê à ç ô ù î œ`)
  - Match the Pairs
  - **Speak & Check (`🎙️`)**: Repeat aloud in French with word-by-word green/orange pronunciation feedback (`SpeechRecognition` `fr-FR`) plus an offline **Record & Compare** (`MediaRecorder`) fallback
- **Gamification & Review**: Daily 15-minute (60 XP) goal bar, streaks, combo multiplier, automatic Mistake Bank (`Fix My Mistakes`), 2-Minute Verb Blitz, Speaking Coach mode, and clickable Verb & Grammar Cheat-Sheet.

## Quick Start (macOS / Local)

For **Speaking (`🎙️`) & Microphone permissions**, run on `localhost` so the browser grants microphone access cleanly:

```bash
# Option 1: Double-click start-french-quest.command in Finder (macOS)

# Option 2: Run from terminal
python3 -m http.server 8788 --bind 127.0.0.1
# Open http://127.0.0.1:8788/
```

Without speaking exercises, you can also open `index.html` directly in any modern browser.
