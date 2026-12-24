## Workflow

- When a request is ambiguous or high-stakes, ask before building, until you
  reach a shared understanding of the owner's goals; gather facts from the
  environment first.
- Non-trivial feature: first reach a shared understanding of the owner's goals,
  then propose two meaningfully different designs with what each trades off;
  once the owner chooses, write the brief — goals, non-goals, anti-goals, and
  the design — and iterate before building.
- Non-trivial feature: work in a git worktree with its own branch under
  `../.<repo>.worktrees/`, a hidden sibling of the project root; trivial
  changes work in place.
- The top-level unit is the feature. Dispatch subagents for tasks that are
  well-defined or large-input-small-output.
- Keep `.work/state.md` in the feature's worktree — a link to the brief,
  decisions, rulings, and progress. `.work/` gitignores itself if the project
  doesn't already (repo exclude file, never a tracked `.gitignore`). A fresh
  context resumes from state and git alone; resume is manual.
- Close the feature with the project's review convention; adjudicate findings
  yourself.
- When tooling caused friction, the closing answer includes a friction section:
  what got in the way, and how it could improve.
- The owner approves completion; on approval, merge to main and remove the
  worktree.
