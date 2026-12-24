## Seams

Every complex part must feel removable: its absence a registration or
config choice, not surgery on shared machinery or on another part's code.

- **The removal test.** Retiring X touches only X's territory and its
  registration.
- **Declared dependencies.** A module's dependencies are declared in its
  type; init checks them all, failing with the declarer and the missing
  dependency named. A dangling declaration is an init error, never
  papered over.
- **Territories.** A part owns a territory: all of its files live there,
  not scattered across the tree. The territory tree is the dependency
  graph.
- **Module layout.** One definition family per module. A file over 100
  lines triggers the seam judgement: one family, keep; more than one,
  split.
