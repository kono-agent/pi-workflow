## Comment Rules

### Goals

- **A — Locality.** An item's purpose is graspable at its definition site: its name plus its adjacent doc. The name does most of the work; the doc fills the gap.
- **B — Staleness.** Minimize what can go stale. Docs state intent and invariants, never structure — anything that restates the code will drift from it.

Tiebreaker: A beats B. A reference is allowed only when the purpose genuinely cannot be stated locally.

### Rules

1. The doc changes in the same commit as the item. A PR that changes an item's purpose without its doc is incomplete.
2. Document only the gap between name+signature and reality: ordering constraints with the hazard they guard ("call X before Y — otherwise Z"; if the hazard is the linked item's own contract, the link suffices), lifetimes, performance caveats. If the name tells the whole story, no doc.
3. A doc describes its own item and nothing else. It may name another item only to state its own constraint, worded as a requirement on the item with the item as the actor ("requires X before this", "this invalidates the cache", not "the caller does X", not "the host writes it", not "safe under Y, which does X", not "Y's structure guarantees it"), never as a bare noun with a property list; the test is per clause — a clause describing what Y does is Y's knowledge and belongs at Y, even when it justifies a claim about the item.
4. A word earns its place iff it is a stable greppable noun or an invariant. Quality adjectives ("fast", "clean") and structure restatement (field lists, call chains) are noise.
5. One flat sentence beats three dense ones. The purpose must be graspable in seconds.
6. Behavioral claims go in tests, not prose. A runtime-behavior claim with no test does not get written.
7. A reference is either a checked link or it does not exist. Prose paths are forbidden.
8. A literal that encodes a decision (a bound, a scale, a default) carries a comment at its site stating what the value means. Structural counts (indices, array sizes, named constants) don't.
9. A doc sentence states what the item is for, or what must hold — never what the code currently is. A sentence recording the current implementation is a snapshot: when the code changes it is superseded, not violated, and rots silently. Purpose is the role the item plays in the design — a sentence true only because of the current implementation is a snapshot, even phrased as "what X is". State the invariant with its hazard, or cut it — the code is the record of what is.
10. A doc never states a system rule that easily goes stale. A claim about the system that merely holds about the item ("the only writer", "nothing else mutates this") is contingent on the system's present composition — it holds in no other project, and rots here when the composition changes. System rules live at their rule site (the protocol, the module doc), or they are not stated.
11. A definition comment's leading article is noise: `The parser:` → `Parser:`.

### Hierarchy

- **README** — what the project is, how to build and run it.
- **Module docs** — the purpose, in a sentence or two. A fact lives at the narrowest scope that contains it: if a module-doc sentence names a single item, that sentence belongs at that item. A contract across a boundary (a file format, another module, an external service) lives at the item that establishes it.
- **Item docs** — the gap, per the rules above.

### Naming

A naming rule, not a doc rule; governs undocumented items too. Prefer explicit over convenient, with two qualifications:

- Explicit means carrying information the path/type doesn't already carry. Never restate the container: a member that repeats its container's name is redundant and a rename vector.
- Nothing is named for what it replaces: a `legacy`/`compat`/`old` label on a live item is a bodge — the old shape becomes one shape with the new, or it goes.
- The name must make sense without its container's context.
- Call-site test: if the type already says the rest and a shorter name reads better at every call site, the shorter name wins.
- A module named after its main type is not a container restatement; the rule targets type members.
- A rename's ripple includes comment references to the renamed item — a comment carries the old name the same way a call site does, and a stale one is rename residue.

### Scope

- Doc comments are docs: all rules above apply, reviewed like code.
- All other comments are scratch (local reasoning, TODOs): same staleness hygiene, no formatting rules. The meaning comments decision literals must carry are docs, so every word in them must earn its place.

### Code style

- When a magic number is changed for any reason, promote it to a named constant near the top of the file (after the imports); the meaning comment moves to the constant.
