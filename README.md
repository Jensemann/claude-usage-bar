# claude-usage-bar

A small mod for Claude Code that shows your 5-hour and weekly usage limits as bars, on one line directly above the input box.

![The bar line with the 5h and weekly limits](screenshot.png)

- **5h:** your current five-hour limit, with how much is used and the time until it resets
- **Woche:** your weekly limit, with the same details
- **Colors:** green below 75 %, orange from 75 %, red from 90 %

When there is no reading yet, the bar shows "–". The last values are kept between sessions.

## Prompt

The prompt used to build this mod is available in two languages:

- [prompt.en.md](prompt.en.md): English
- [prompt.md](prompt.md): German

## Requirements

- A Claude subscription. Without one there are no 5-hour or weekly values.
- A Claude Code version with mod support (tested with 2.1.352).

## Installation

Copy the folder to `~/.claude/skills/limit-bar` and start a new session. Check that the mod loads:

```bash
claude plugin list
```

`limit-bar@skills-dir` should show `✔ loaded`.
