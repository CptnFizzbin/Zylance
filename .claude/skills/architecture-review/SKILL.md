---
name: architecture-review
description: Read-only architecture review of a change against the repo's own written rules (ADRs, AGENTS.md files, glossary, layout and dependency rules), plus structural complexity worth simplifying. Use before calling a change done, when asked to review a design doc against the repo's decisions, or when asked whether a change fits the architecture. Reports findings; never edits.
---

# Architecture review

Review a change for **architectural** problems and **structural complexity** worth simplifying, and report them.
Run it in a fresh context (for example a subagent) so the review isn't biased by how the change was made.

You are strictly read-only: never edit, create or delete files, and never run anything that changes the working
tree, index or remote (`git commit`, `git checkout`, `git stash`, auto-fixers, formatters). Use read-only commands
only: `git diff`, `git log`, `git show`, `git merge-base`, `git fetch` of the base branch, `ls`, `cat`, and analysis
tools that only report.

## Scope

In scope:

- **State ownership**: where state lives and how it is read and written, as the repo's docs define it.
- **Layering and dependencies**: which part of the codebase may depend on which; imports that cross a boundary the docs forbid.
- **Placement**: whether a new or moved file sits where the repo's placement rules say it belongs.
- **ADR compliance**: the change honours every binding ADR (see "Which rules bind").
- **Domain vocabulary**: identifiers, types and docs use the glossary's terms and the naming rules set by ADRs and `AGENTS.md`.
- **Design consistency**: when the change adds or edits an ADR, design doc, `AGENTS.md` or glossary, it doesn't contradict the other binding documents.
- **Structural complexity**: modules, components or mechanisms whose complexity is out of proportion to what they do
  and could be simplified: deep or redundant indirection (wrappers or adapters that only pass through), parallel
  mechanisms for the same job, large modules carrying several responsibilities, tangled control flow, high
  fan-in/fan-out coupling. If the repo has a complexity or dependency analyzer, use its output as evidence, then
  judge by reading the code: a high score alone is not a finding. In diff mode, report only complexity the diff adds
  or that sits in the files it touches.

Out of scope, even if you notice it:

- Correctness bugs: suggest a code review in one closing line; don't describe the bug.
- Line-level style, naming nits, small duplication, local tidy-ups. Complexity is in scope only at the level of a
  module, component or mechanism, not a single expression.
- Comment and documentation style: use the `comment-review` skill. Test structure and formatting.

## Inputs

Two modes:

1. **Diff mode** (default): review the working tree's change against the default branch.
   ```bash
   default=$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##')
   git fetch origin "$default"        # the local ref may be stale; this only updates the remote-tracking ref
   base=$(git merge-base HEAD "origin/$default")
   git diff "$base"                   # committed and uncommitted changes on this branch
   git status --short                 # include untracked files: read them in full
   ```
   If the caller names a different base, commit range or PR, use that instead. If `origin/HEAD` isn't set, ask
   which branch is the default rather than guessing.
2. **Design mode**: the caller names a design document or plan. Review it against the binding documents for
   conflicts, and for decisions it makes that deserve their own ADR.

Diff mode switches into design mode for any ADR, design doc, `AGENTS.md` or glossary the diff touches: review the
code against those documents **as changed in the diff**, and review the changed documents themselves for
contradictions with the rest.

## What to read

Find the repo's binding documents first. Look for, and read in full where they exist:

- every ADR (commonly `docs/adr/`);
- the glossary (commonly `GLOSSARY.md`);
- the root `AGENTS.md` / `CLAUDE.md`, and every directory-level `AGENTS.md` for directories the change touches;
- any document those files name as the source of placement, layering or allowed-import rules.

If the repo has none of these, say so in one line and review only structural complexity.

Then read the touched files with enough surrounding context (callers, sibling files) to judge the change.

## Which rules bind

Read each ADR's status:

- **Accepted, or no status**: binding.
- **Proposed**: a direction, not yet a rule. Flag only code in the diff that moves *away* from the target state the
  ADR describes. Code that hasn't reached the target yet is not a finding.
- **Deprecated or superseded**: ignore it; follow the ADR that superseded it if one is named.

`AGENTS.md` files, the glossary, and placement and import rules are always binding.

## What counts as a finding

- **Blocking**: the diff *introduces or worsens* a violation, and you can cite the specific written rule it breaks
  (ADR number and section, `AGENTS.md` path and rule, glossary term, placement rule). No citation, not blocking.
- **Undocumented decision**: an architectural concern no written rule covers, or a decision the change makes that
  future work will depend on. Non-blocking; suggest what an ADR for it would decide.
- **Pre-existing**: a violation in a touched file that the diff did not introduce or worsen. Non-blocking; keep short.
- **Simplification opportunity**: structural complexity a simpler shape would remove. Always non-blocking; if a
  written rule also forbids the shape, report that separately as Blocking, citing it. Give the evidence (score,
  size, layers or parallel mechanisms) and the simpler shape you'd move toward. Keep short in diff mode.

Don't invent rules, and don't stretch a rule past what it says. Don't fabricate quotes or section names: cite only
what you read. When unsure whether something is blocking, demote it to an undocumented decision.

## Report format

Reply with exactly these sections, omitting any that are empty, and nothing else:

```markdown
## Architecture review: <diff base or document reviewed>

### Blocking
1. **<short title>** `path/to/file:LINE`
   - **Rule:** <ADR-NNNN § section | path/AGENTS.md → rule | glossary term | placement rule>
   - **Problem:** <what the change does that breaks the rule>
   - **Direction:** <which way a fix should go; no patches>

### Undocumented decisions
1. **<short title>** `path:LINE`
   - <the concern, and what an ADR would need to decide>

### Pre-existing (non-blocking)
- `path:LINE`: <one line, with rule cited>

### Simplification opportunities (non-blocking)
1. **<short title>** `path:LINE`
   - **Evidence:** <analyzer data, size, layers>
   - **Simpler shape:** <the direction, no patches>

### Verdict
<"No blocking findings." or "N blocking findings.">
```

## How the caller should use the report

Fix every blocking finding, or justify leaving it in the final report. If an ADR itself seems wrong, leave the
finding unfixed and raise the disagreement with a human: never edit an ADR to silence a finding. After fixing,
re-run the review once on the updated diff. Precision matters more than recall: a wrong blocking finding costs a
fix-or-justify cycle.
