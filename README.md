# llingo

A lightweight, local-first, Duolingo-style language & grammar trainer built in vanilla HTML/CSS/JS — zero frameworks, zero accounts, zero ads, and offline-friendly.

## Included Courses

Switch anytime from the top header (**🇫🇷 French** ↔ **🇬🇧 English**):

### 🇫🇷 French (UK Year 8 / ISEB 13+ Common Entrance Level 1)
- **8 Units / 10 Lessons / 75 Challenges**:
  1. About Me, Family & Gender Articles (`le / la / un / une`)
  2. The Big 4 Verbs (`être`, `avoir`, `aller`, `faire`)
  3. School Subjects & Opinions (`parce que c'est...`)
  4. Sports, Rugby, Swimming & Free Time (`jouer à` vs `faire de`)
  5. Food, Meals & Daily Routine
  6. Near Future (`Le Futur Proche: aller + infinitif`)
  7. Past Tense (`Le Passé Composé` with `avoir` & `être`)
  8. Weather, Travel & 3-Tense CE Challenge

### 🇬🇧 English (Year 8 EAL — Narrative Tenses, Irregular Verbs & Proofreading)
- **8 Units / 9 Lessons / 52 Challenges**:
  1. Irregular Verbs: Past Simple (`began, caught, taught, swam, threw...`)
  2. Irregular Verbs: Past Participles (`had written, had gone, had swum, had forgotten...`)
  3. Tense Consistency Patrol (stopping accidental Past ↔ Present shifts)
  4. Narrative Tenses I: Past Continuous + Past Simple (`was running when...`)
  5. Narrative Tenses II: Past Perfect (`had already...`) & 3-Tense Storytelling
  6. Punctuation I: Apostrophes (`it's` vs `its`, `Matt's` vs `boys'`) & Comma Splices
  7. Punctuation II: Dialogue Inverted Commas (`"..."`) & Fronted Adverbial Commas
  8. Proofreading Detective Boss Challenge (spotting & fixing real multi-bug drafts)

## Features

- **6 Exercise Modes**: Multiple Choice, Listening (`🔊` normal + `🐢` slow), Word-Bank Sentence Builder, Typing (with French accent bar / English punctuation bar), Match Pairs, and **Speak / Read-Aloud & Check (`🎙️`)** using native `fr-FR` / `en-GB` speech recognition + offline **Record & Compare** fallback.
- **Smart Practice & Reference**: Shared Daily 15-Minute (60 XP) goal & streak, separate per-course Mistake Banks (`Fix My Mistakes`), Verb Blitzes, Speaking Coach / Read-Aloud Fluency, Proofreading Mock, and clickable **Verbs & Grammar Cheat-Sheets** with offline TTS.

## Quick Start (macOS / Local)

For **Speaking (`🎙️`) & Microphone permissions**, run on `localhost`:

```bash
# Option 1: Double-click start-french-quest.command in Finder (macOS)

# Option 2: Run from terminal
python3 -m http.server 8788 --bind 127.0.0.1
# Open http://127.0.0.1:8788/
```
