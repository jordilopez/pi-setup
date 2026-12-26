---
name: service-first-architecture
description: >-
  Evaluate existing capabilities before designing or building a non-trivial solution.
  Use when the user says "build a solution", "design an integration", "build an
  MVP", "should we build or buy", or otherwise asks for a non-trivial feature
  or architecture. Covers repository components, built-in tools, libraries,
  APIs, connectors, and services; not a SaaS-only or blanket buy recommendation.
  Do not assume third-party data sharing is acceptable or delay trivial fixes
  with a broad alternatives search.
---

# Service-first architecture

Before committing to an implementation, identify each capability and check
whether something suitable already provides it. Prefer reuse when it meets the
requirements; custom code is a valid choice when its concrete tradeoffs are
better. This workflow complements the project's planning, security, and
implementation practices; it does not authorize purchases, new accounts, data
sharing, or installation.

## When to apply

Apply before designing or implementing a non-trivial feature, integration, or
solution, even if the request proposes a particular implementation. Scale the
investigation to the stakes and complexity. A trivial bug fix or a narrowly
specified change to existing behavior does not need a broad market survey.
Respect explicit technology, local-inference, privacy, and other constraints;
ask rather than silently relaxing them.

## Workflow

### 1. Decompose and constrain

List the capabilities needed to deliver the outcome, independently of any
proposed implementation. For each, record the required behavior, inputs and
outputs, expected usage, and acceptance criteria. Separate must-haves from
preferences and unknowns. Include constraints such as budget, deployment,
latency, offline operation, local inference, sensitive data, data residency,
and existing contractual or technology commitments where relevant. Ask the
user about missing constraints that could change the decision.

### 2. Inventory before building

For **each capability**, check the relevant categories, not just the first
promising vendor:

1. Existing repository components, dependencies, and established patterns.
2. Built-in runtime, platform, CLI, or agent tools and connected resources.
3. Maintained packages or libraries, including local and open-source options.
4. Official APIs, SDKs, and CLIs for the underlying system.
5. MCP servers, connectors, and integration platforms.
6. Managed services, including broader offerings that expose the needed subset.

Inspect local manifests and source and available tools first. Research plausible
external candidates when needed, using authoritative documentation for current
capabilities, pricing, permissions, and policies. Link the specific sources.
Avoid sending user data, authenticating, installing, or making external changes
just to investigate without appropriate authorization. Note categories checked,
not checked, and inaccessible; an incomplete search does **not** prove no
alternative exists. If research is unavailable, state that and keep conclusions
provisional.

### 3. Compare realistic candidates

For each capability, compare feasible reuse/integration candidates with a
custom implementation where relevant. Eliminate options that violate a
must-have, but state why. Assess, at the relevant usage scale:

- Functional fit and integration effort, including time to a working MVP.
- Total cost: setup, usage, hosting, operations, and ongoing maintenance.
- Privacy, data flows, retention, residency, and whether local processing is
  possible; credentials, permissions, and scopes required.
- Security, trust, maturity, reliability, quotas, and other limits.
- Lock-in, portability and export, operational ownership, and maintenance.

Label consequential information as verified, vendor-claimed, or unknown; a
vendor claim is not independent verification. Do not invent prices, security
properties, or capabilities. Identify what needs validation and how to verify
it before it becomes a dependency of the decision.

Consider a thin adapter around an existing broad offering explicitly: using a
small subset is not by itself a reason to reject it. Conversely, do not choose
a broad service if its cost, data handling, scopes, operational burden, or
other constraints are unacceptable.

### 4. Recommend and decide before coding

Map every capability to a proposed option and explain why it fits. Justify
**each custom-built piece** with specific unmet requirements or unacceptable
tradeoffs in the alternatives considered; avoiding unused features alone is
not enough. Cost, privacy, control, simplicity, or a small self-contained need
can make custom code the right choice when supported by the comparison.

For material tradeoffs or third-party, data, or security implications, present
a concise options matrix and recommendation before implementation. Include the
key differentiators, disqualifying constraints, uncertainties, and checked and
unchecked scope. Use the existing ask-user workflow as appropriate to obtain
the user's decision; wait before adopting an option that needs their approval.
Do not treat silence or a request to build the feature as consent to disclose
data, purchase a service, or grant access. If the choice is already explicitly
made and constraints are clear, record it rather than asking again.

A compact format is:

| Capability / option | Fit and MVP effort | Cost / operations | Data, access, risks | Evidence / unknowns |
| ------------------- | ------------------ | ----------------- | ------------------- | ------------------- |
| …                   | …                  | …                 | …                   | …                   |

### 5. Implement and verify

After the decision, implement only the smallest integration or glue needed for
the agreed capabilities. Verify the actual behavior and relevant limits with
appropriate tests; do not assume an advertised integration works. Keep
unresolved assumptions, unverified claims, required credentials, and follow-up
checks visible in the handoff. If implementation reveals a material new
tradeoff or violates a constraint, stop and revisit the decision with the user.
