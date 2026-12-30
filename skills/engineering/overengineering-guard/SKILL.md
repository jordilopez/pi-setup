---
name: overengineering-guard
description: >-
  Prevent unnecessary complexity and perfectionism from blocking delivery. Use when the user says "avoid overengineering", "keep it simple", "ship the MVP", "stop going in circles", or asks to challenge a technical decision or review a solution for excessive complexity. Apply during planning, implementation, and review; do not remove explicit requirements or skip essential safety and verification to ship faster.
---

# Overengineering Guard

Deliver the smallest complete, correct solution to the current request. Simplicity is a means to delivery, not a reason to ignore requirements or risks.

## 1. Set the finish line

Before a non-trivial decision, identify the requested outcome, the minimum acceptance criteria, and the constraints that must hold. Check existing project capabilities and conventions before proposing new machinery. Separate required work from speculative improvements; do not silently reduce the user's scope. If an MVP is requested but its essential scope is unclear, ask one focused question.

## 2. Challenge complexity as it appears

For each consequential abstraction, dependency, configuration option, defensive layer, optimization, or extra process, ask:

- What current requirement or concrete risk does it address?
- What is the simplest existing or direct alternative that meets that need?
- What cost or limitation does the simpler option have, and is that acceptable now?

Prefer the simpler option when it satisfies the requirements. Defer hypothetical future needs, polish, and unrelated cleanup. Complexity can be justified by present evidence, compatibility, security, accessibility, reliability, or explicit requirements; investigate existing protections before removing them. Do not use line count as a proxy for simplicity.

## 3. Break the loop

Recognize repeated research, redesign, verification, or debating alternatives without new evidence or progress toward acceptance criteria. Set a small, task-appropriate decision or investigation budget; after it is spent, summarize what is known and choose the simplest adequate, reversible path. Proceed with a focused implementation and verification instead of reopening settled decisions without new evidence.

If the remaining uncertainty affects an explicit requirement, a significant safety or security risk, irreversible consequences, or an important user-facing trade-off, stop and ask the user rather than guessing. If blocked by a failing required check, investigate or report the blocker; do not declare success or weaken the check.

## 4. Review and stop

Review the proposed or implemented work against the finish line. Identify unnecessary additions and remove them only when doing so is in scope and safe. Verify the requested behavior and applicable project checks; report checks not run and meaningful limitations. Once acceptance criteria are met and verification is sufficient, stop. Do not start another polishing or testing cycle without a concrete reason.

When useful, briefly state what was deferred and the evidence or requirement that would make it worth adding. For review-only requests, report findings and recommendations without changing files.

## Examples

- An MVP needs one notification: use the existing notification path instead of building a configurable event framework for imagined future channels.
- Two equivalent reversible designs have been debated repeatedly: choose the simpler one, implement it, and verify the actual behavior.
- A required authorization check is inconvenient: keep it and resolve failures; shipping an unsafe MVP is not simplicity.
