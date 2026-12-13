# Try Along: UI build brief

Build the front-end UI for **Try Along**, an internal learning app. Keep our brand line exactly as written: **"Real problems. Real AI. Try along."** Do not use "Learn, Try, Grow" or "Explore, Learn, Apply" from the reference images.

## 1. What the app is
- Audience: IT and delivery professionals (Scrum Masters, project managers, testers, developers).
- Two experiences:
  1. **Practical Series** (main): short, problem-based series. Each lesson starts with a real work problem, shows how AI solves it, then gives a challenge to try on your own work.
  2. **Course library**: existing AI and Python courses (topics > modules > lessons). Keep as is.
- Series are **problem-based**. Roles can be added later as a second filter.

## 2. Series content
| Series | Lessons | Status |
|---|---|---|
| Scrum Master Survival Series (flagship, "Popular") | 7 | Live |
| AI Detective Series | 7 cases (Mission 01: Spot the Repetitive Task) | Live |
| AI Automation Studio | 6 planned | Coming soon (greyed out) |

Scrum Master lessons, in order: Sprint Planning Optimizer; The Blocker Detective; Sprint Retrospective Analyzer; Silent Team Member Detector; Scope Creep Detector; Delivery Health Checker; Stakeholder Communication Assistant. Each is 5 to 7 minutes. Lesson texts and challenges are drafts and live in `src/series.js` (`SER` object).

## 3. Screens
1. **Home**: top bar (welcome, avatar); hero banner for the current series with a "Start" button; "Your mission" card (next lesson, minutes, Start lesson); "Your progress" card (percentage ring, lessons completed, badges, points, View details); "Learning series" row of cards (cover, Popular or Coming soon tag, lesson count, done count).
2. **Series detail**: breadcrumb, title, blurb, progress bar ("2 of 7 completed"), lesson list with number circle, title, one-line description, Done or Next tag; footer buttons "All series" and "Explore a lesson".
3. **Lesson**: "Lesson 3 of 7" tag and minutes; title and subtitle; video area (placeholder "Video coming soon"); "Your challenge" box with the three steps (1 Understand the problem, 2 Follow the AI solution, 3 Try it yourself); notes textarea; footer: previous, Mark complete or Next.
4. **My Learning**: "You're on a roll!" banner with lessons completed; series progress rows; achievements (First lesson, Halfway there, Series complete, 5 day streak).
5. Left menu: Home, Missions, Learning Library, Achievements, Profile.

Layout: left sidebar (about 240px) plus content area, max width about 1100px, cards on a light background. On screens under 900px the sidebar becomes a top scroll bar and grids become one column.

## 4. Design tokens
- Night `#15123F`, Violet `#5B3DF5`, Lemon `#FFD84D`, Ink `#1B1740`, Muted `#6B6896`, Background `#F6F5FF`, Mint `#19B38A`, soft violet `#ECE8FF`, soft mint `#D9F6EA`, cream `#FFF8E6`.
- Fonts: **Bricolage Grotesque** (headings, bold, tight tracking), **Manrope** (body).
- Cards: radius 20 to 28px, 1px border `#E4E1F7`. Hero: radius 28px on night blue with a city skyline and the detective illustration (`src/det.svg`).
- Buttons: Lemon on dark backgrounds, Violet on light ones, radius 14px.

## 5. Behaviour and data
- Progress state per user: completed lesson ids per series, notes per lesson, points (20 per lesson, 100 for the last lesson of a series), badges.
- Prototype stores it in browser localStorage (`ta-dx`). In the real app, store it in Supabase (project `ai-course`).
- "Next" lesson = first not completed. Marking the last lesson complete opens My Learning.
- Series marked `soon` are not clickable.

## 6. Reference material
- Live preview of the current build: https://ai-for-it-course-4nmlzr2z4-jayasree-s-projects2.vercel.app (needs Vercel login).
- Design canvas: https://claude.ai/artifact/4gP1RUSZuWs2M2yLYVntKy
- Figma: https://www.figma.com/design/1slGStZUScndRr98WhHK5q
- Code: `src/series.js` (series screens), `src/detective.js` (overlay, theme, state), `src/app.js` (loader).
- The reference mockups (ChatGPT images) set the layout and feel. Use our own tagline, our own illustrations and our own copy.

## 7. Rules
- Production deploys only when the owner says so. Use preview deployments.
- Do not add the 401(k) or Salesforce content here. That belongs to a separate private app.
- Accessibility: visible keyboard focus, text contrast at least 4.5:1, buttons are real buttons, reduced-motion respected.
