# Prompt: limit-bar

The prompt used to build the Claude Code mod: one line above the input box showing the 5-hour and weekly limits.

```text
Build me a Claude Code mod called "limit-bar" that shows my 5-hour limit and
my weekly limit as bars, directly above the input box.

Display:
- Everything on one line: the 5-hour limit (five_hour) and the weekly limit
  (seven_day) side by side, e.g. "5h [bar] 42.5% ↻ 2h 15m   Woche [bar] 73% ↻ 3d 4h"
- After the ↻, show the time until the reset; from one day on, in days and hours
- Bars 12 characters wide, drawn as colored areas instead of text characters
- Color per bar: green below 75 %, orange from 75 %, red from 90 %

Behavior:
- The values come from Claude Code's rate limits and update on every change
- The line is always visible, even before the first answer. Only when Claude
  Code shows a survey there does it make room
- Store the last value of both limits and show it immediately when a new
  session starts. If no new reading arrives, the last one stays
- If the reset time has passed: "0%". If there is no value yet: "–"

Installation:
- Put the finished mod in ~/.claude/skills/limit-bar so it loads automatically
  in every session, and keep no second copy in the development folder
- Write tests, validate the mod, and check with "claude plugin list" that it
  shows as loaded
```
