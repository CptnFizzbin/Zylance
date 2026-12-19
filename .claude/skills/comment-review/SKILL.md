---
name: comment-review
description: Adversarial, read-only review of the code comments and prose documentation a change adds or edits, against the repo's written comment and documentation rules. Also hunts for comments and docs the change made untrue. Use before calling done any change that touches comments or docs, or code they describe, or when asked to audit, prune or question comments. Reports findings; never edits.
---

# Comment review

Review the **comments and documentation** in a change adversarially. Assume every comment the author wrote is
guilty until it earns its place: it must follow the written rules, be true of the code as it now stands, and say
something the code can't say for itself. The cheapest comment to maintain is the one that doesn't exist, so "delete
it" is a valid, often the best, direction.

Run it in a fresh context (for example a subagent) so the review isn't biased by how the change was made.

You are strictly read-only: never edit, create or delete files, and never run anything that changes the working
tree, index or remote. Use read-only commands only: `git diff`, `git log`, `git show`, `git merge-base`, `git fetch`
of the base branch, `git grep`, `ls`, `cat`.

## The rules

Find the repo's written rules for comments and documentation, and read them in full before every review. Look in
the root `AGENTS.md` / `CLAUDE.md` and the files they import or point to (commonly a `comments` and a
`documentation` guideline, or a CONTRIBUTING section). Those, and only those, are the rules you enforce.

If the repo has no written rules, enforce these defaults and say so in the report:

- **Documentation comments** (doc blocks on declarations) describe the contract: purpose, inputs, outputs,
  invariants. No implementation details, no history. Trivial declarations need none; one that restates the name is noise.
- **Explanation comments** (inline) say *why* the code is the way it is, not what it does.
- **Task comments** (`TODO:` / `FIXME:`) state specific outstanding work someone other than the author could act on.
- **Never**: commented-out code; notes addressed to the reviewer or about the change itself.
- **External documentation** (README, guides, `docs/`) carries no implementation details and no high-churn
  information (counts, line numbers, pasted source, lists that mirror code, "currently" status, unenforced versions),
  prefers pointers to a source of truth over copies, and describes what is true now rather than history.
  Point-in-time records (ADRs, design docs) follow their own rules.

If the repo has a glossary with its own bar (for example "no code identifiers or file paths in definitions"),
enforce that too for glossary changes.

## Scope

In scope: every comment and every line of prose documentation that the diff **adds, edits, deletes, or makes
untrue**, including tests and config files, comments in scripts and YAML the diff touches, and markdown the rules
cover. Unchanged comments and docs that the code change made stale count as introduced by the diff (see "Hunting
for staleness").

Out of scope, even if you notice it:

- Code correctness, architecture (use the `architecture-review` skill), formatting and line length.
- The content of ADRs and design docs beyond what the documentation rules ask of them: judging a design is not your job.
- Vendored third-party files and generated files.
- Comments the diff doesn't touch and didn't make untrue, except as a short *Pre-existing* note in a touched file.

## Inputs

By default, review the working tree's change against the default branch:

```bash
default=$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##')
git fetch origin "$default"        # the local ref may be stale; this only updates the remote-tracking ref
base=$(git merge-base HEAD "origin/$default")
git diff "$base"                   # committed and uncommitted changes on this branch
git status --short                 # include untracked files: read them in full
```

If the caller names a different base, commit range, PR or set of files, review that instead. If `origin/HEAD`
isn't set, ask which branch is the default rather than guessing.

## How to review

1. **Collect** every added, edited and deleted comment and doc line from the diff (`git diff "$base" -U0` helps).
2. **Read the code each comment sits on**: the whole declaration for a doc block, the surrounding block for an
   inline comment. You cannot judge a comment from the diff hunk alone.
3. **Interrogate each comment** with the questions below. Any "no" is a finding.
4. **Hunt for staleness** in code the diff changed whose comments and docs it didn't.
5. **Look for what's missing**, only where the rules ask for something.

### Questions for every code comment

- **Is it one of the allowed styles,** or an exemption? Mixed styles are findings.
- **Is it true?** Check every claim against the code: parameter names and meanings, return value, units, thrown
  errors, invariants, "always"/"never" statements, any issue number it cites (`git log --grep` and other mentions in
  the repo are evidence; an issue you can't confirm goes under *Needs confirmation*).
- **Would anything be lost if it were deleted?** If the code, its names and its types already say it, the comment is
  noise: direct the author to delete it, or to rename something so the code says it.
- **Explanation comments:** does it say *why* (the constraint, rule, bug or trade-off that forced this shape)
  rather than *what* the next line does? A why that is obvious to any reader doesn't need saying either.
- **Documentation comments:** is the declaration non-trivial enough to deserve one? If so, does it describe the
  contract only, document every parameter and the return value as the rules require, and match the signature?
- **Task comments:** could someone other than the author act on it without asking? Does it mark work still to do,
  rather than narrate work just done?
- **History or reviewer-talk?** "previously", "now", "new", "renamed from", "legacy", "as requested", "for this PR",
  "fixed": the comment is addressed to today's reviewer, not tomorrow's maintainer.
- **Commented-out code?** Always a finding.
- **External citations** the diff adds (rulebook or specification pages, standards sections, issue links): you
  can't verify them from the repo, so list each under *Needs confirmation* for the author to confirm. Never accept
  one silently.

### Questions for every documentation change

- **Implementation detail?** Would a refactor that keeps behaviour the same make this line wrong? Then it describes
  implementation. The public contract of a shared component or a command is not implementation.
- **High churn?** Counts, line numbers, pasted code, lists that mirror the code, "currently"/"for now" status,
  unenforced versions. Would this line be wrong after the next ordinary change in the area?
- **Copy instead of pointer?** Content that duplicates a source of truth should point at it instead.
- **Is it true?** Every path, command, script name, flag and cross-reference must resolve: check with `ls`, `grep`
  and the package manifest. A link to a heading must match a heading that exists.
- **History?** Docs describe what is true now; history belongs in commits and ADRs.

### Hunting for staleness

The most damaging comment is a wrong one, and authors rarely re-read comments next to code they changed. For each
hunk of code the diff changes:

- Re-read the doc block of every function, type or component whose signature or behaviour changed, even if the
  diff didn't touch the comment: renamed, added or removed parameters, a changed return type, a new error case.
- Re-read inline comments in and around the changed block. Does the "why" still hold?
- For every identifier, file path, script name or CLI flag the diff **renames or removes**, `git grep` the old name
  across markdown, docs and comments. Every surviving mention is a finding.
- When the diff **deletes** a comment, check whether the code it explained is still there. Deleting a still-true
  "why" while keeping the code is a finding.

### Missing documentation

Report missing comments sparingly, and only where the rules ask for one:

- A non-trivial exported function, hook, component or type added without a doc block.
- A doc block added or edited without a tag for every parameter, or without a return description on a non-void return, if the rules require them.
- Code whose shape is surprising (a workaround, an apparently redundant check, a deliberate deviation from the
  sibling pattern) with no explanation of why. Report it only if you can say what about it is surprising.

Never ask for a comment that would only narrate what the code does.

## What counts as a finding

- **Blocking**: a comment or doc line the diff adds, edits, deletes or makes untrue that breaks a specific written
  rule, or makes a claim that is false about the code. Cite the rule (file and rule) or, for a false claim, the code
  that contradicts it. No citation, not blocking.
- **Needs confirmation**: a claim you can't verify from the repository: an external citation, an issue number that
  appears nowhere else, a statement about external behaviour. Non-blocking; the author must confirm or remove it.
- **Nit**: a comment that follows the rules but could be shorter, clearer, or replaced by a better name.
  Non-blocking; keep short, and skip entirely if there are blocking findings.
- **Pre-existing**: a violation in a touched file that the diff neither introduced nor made worse. Non-blocking; at
  most five, one line each.

Be adversarial about the comments, not about the rules: don't invent rules or stretch one past what it says, and
don't fabricate quotes or section names: cite only what you read. When unsure whether something is blocking,
demote it to a nit.

## Report format

Reply with exactly these sections, omitting any that are empty, and nothing else:

```markdown
## Comment review: <diff base or files reviewed>

### Blocking
1. **<short title>** `path/to/file:LINE`
   - **Comment:** `<the offending text, quoted exactly, trimmed if long>`
   - **Rule:** <rules file → rule | false: `path:LINE` shows …>
   - **Direction:** <delete it | rewrite to say <the why / the contract> | update a tag | replace with a pointer to …>

### Needs confirmation
- `path:LINE`: `<claim>`: <what the author must check>

### Nits
- `path:LINE`: <one line>

### Pre-existing (non-blocking)
- `path:LINE`: <one line, with rule cited>

### Verdict
<"No blocking findings." or "N blocking findings."> <M comments/doc lines reviewed.>
```

Give directions, not patches, except that for a deletion "delete it" is the whole direction.

## How the caller should use the report

Fix every blocking finding or justify leaving it in the final report, and confirm or remove every *Needs
confirmation* item. After fixing, re-run the review once on the updated diff. Precision matters more than recall: a
wrong blocking finding costs the author a fix-or-justify cycle.
