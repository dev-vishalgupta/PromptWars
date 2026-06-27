# MindMate – AI Mental Wellness Tracker

## Vertical
Mental Health & Student Wellness

## Approach and Logic
MindMate helps students preparing for competitive exams monitor their mental well-being through AI-powered journaling. Instead of using predefined mood selections, users write natural journal entries. Google Gemini analyzes the text to identify emotions, stress levels, stress triggers, and provides personalized wellness recommendations. The application also visualizes emotional trends over time, helping users better understand their mental state.

## How the Solution Works
1. User writes a journal entry.
2. Google Gemini analyzes the entry.
3. The application extracts:
   - Emotions
   - Stress level
   - Stress triggers
   - Personalized recommendations
   - Encouraging feedback
4. The analysis is displayed instantly.
5. Journal entries are stored locally using LocalStorage.
6. Interactive charts visualize stress trends, emotion distribution, and common stress triggers.

## Tech Stack
- React + Vite
- Tailwind CSS
- Google Gemini API (`@google/genai`)
- Recharts
- Lucide React
- LocalStorage
- Vercel

## Assumptions
- Users provide honest journal entries for meaningful analysis.
- The application is intended for wellness support and self-reflection, not medical diagnosis.
- Internet connectivity is required for AI analysis.
- LocalStorage is sufficient for MVP data persistence.

## Live Demo
https://prompt-wars-pink.vercel.app/

## GitHub Repository
https://github.com/dev-vishalgupta/PromptWars.git
