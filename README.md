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

Clone the repository and run the install script. It copies the mod to `~/.claude/skills/limit-bar`. An existing copy is moved to a backup first.

```bash
git clone https://github.com/Jensemann/claude-usage-bar.git
cd claude-usage-bar
./install.sh
```

Or without cloning first, straight from the repository:

```bash
curl -fsSL https://raw.githubusercontent.com/Jensemann/claude-usage-bar/main/install.sh | bash
```

Then start a new Claude Code session.

To install by hand instead, copy the folder yourself:

```bash
cp -R limit-bar ~/.claude/skills/limit-bar
```

Check that the mod loads:

```bash
claude plugin list
```

`limit-bar@skills-dir` should show `✔ loaded`.
