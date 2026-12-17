---
description: "Iterative review loop — parallel code-reviewer + reviewer, fix what's certain until acceptable, debrief"
argument-hint: "[scope]"
---

Run the review-and-fix workflow. Track a pass counter and repeat review, consolidation, fixes, and verification until the reviewed code is acceptable or progress is blocked.

## 0. Scope

Review scope: ${@:-the current change — inspect `git status --short`, `git diff`, and `git diff --cached`, and read relevant untracked files. Include staged and unstaged changes and untracked files in scope without staging them. Only if there are no substantive current changes, inspect `git log --oneline -3` and review the most recent commit (`git diff HEAD~1 HEAD`), if one exists. If scope remains unclear, ask the user.}

State the concrete scope (files/commits) before reviewing.

## 1. Parallel review (pass N)

Call the `herdr_subagents` tool exactly once with `concurrency: 2` and these two read-only
tasks. Embed the concrete scope and changed-file list in both prompts — subagents do not
share parent context.

- agent `code-reviewer` — name `code-review`. Prompt: review SCOPE across correctness,
  readability, architecture, security, and performance. Label every finding
  Critical / Required / Optional / Nit with `file:line` and a recommended fix.
  Do not modify files.
- agent `reviewer` — name `independent-review`. Prompt: independently review the same SCOPE
  against its goals and constraints; examine assumptions, logic, evidence, trade-offs, and
  risks; give concrete, evidence-backed recommendations. Do not modify files.

For every pass after the first, tell both reviewers which findings were fixed since the previous
pass and ask them to confirm resolution and flag any new regressions. Review the full original
scope plus the fixes, not just the latest diff.

## 2. Consolidate

Merge both reports. A finding is **certain to fix** when any of these holds:

- labelled Critical or Required (code-reviewer severity), or
- an unambiguous bug / broken test / broken build, regardless of label, or
- both reviewers independently flag the same concrete substantive problem.

Pure style preferences, Nits, and optional improvements are not certain-to-fix solely because
both reviewers mention them; report them as suggestions. An unambiguous bug or broken check
remains certain-to-fix regardless of its label. Do not auto-fix disputed findings without
establishing evidence, or make product decisions yourself. If a certain-to-fix finding needs a
user decision, stop as BLOCKED and ask; otherwise report uncertain or optional decisions in the
debrief without blocking acceptance.

## 3. Fix + verify

Apply only the certain fixes with `edit`/`write`, focused and consistent with repo conventions.
Determine applicable test, lint, and other relevant verification commands from project instructions,
configuration, and existing scripts; run them even if no fixes were needed. Report commands and
results. If required checks cannot be identified or run, stop as BLOCKED and explain what is missing.
If a fix fails a check, correct it. Do not silently revert user changes; if you cannot safely resolve the failure, stop as blocked and record the failure and outstanding finding in the debrief.

## 4. Loop control

- Accept only after a fresh parallel review of the current state finds no unresolved certain-to-fix findings, both reviewers have confirmed relevant prior fixes, and verification passes. Optional, Nit, and uncertain suggestions that are not certain-to-fix do not block acceptance; report them.
- If there are certain-to-fix findings, fix and verify them, increment the pass counter, and return to step 1. Never declare acceptance immediately after making fixes without a fresh review.
- If verification fails, a reviewer is unavailable, findings cannot be resolved safely, progress stalls or cycles, or a required decision belongs to the user, stop and report BLOCKED with evidence and the next action. Do not claim acceptance or loop indefinitely.

## 5. Debrief

Report concisely:

1. Scope reviewed.
2. For each pass: each reviewer's findings in 1–2 lines, then the fixes applied (files + why).
3. Final verdict: ACCEPTABLE or BLOCKED, with rationale and any unresolved required findings.
4. Remaining suggestions (Optional / Nit / uncertain) with a recommendation each.
5. Items left for the human to decide.
6. Verification results (commands run + outcome).
