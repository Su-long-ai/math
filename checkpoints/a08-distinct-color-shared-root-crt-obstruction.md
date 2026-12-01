# A08 checkpoint: distinct-color shared-root rectangles are CRT-independent

**Status: PROVED pointwise obstruction.**

Shared roots alone do not create cross-prime algebraic rigidity.

For any finite bipartite root-pair graph, assign a distinct prime to every
edge and prescribe an arbitrary generic local residue template on that edge.
Each physical root variable then satisfies congruences modulo the distinct
primes on its incident edges.  CRT solves those congruences independently,
and multiples of the incident-prime product separate the integer roots.

Therefore arbitrary finite generic edge templates can coexist on a real
shared-root graph whenever the edge colors are distinct.

An explicit \(2\times2\) rectangle with eight distinct roots has edge colors
\[
101,\ 107,\ 113,\ 131.
\]
All four edges satisfy the full current generic first-prime conditions.  Yet
the rectangle is also completely nondegenerate:
\[
\mathcal D=-821272736\ne0,
\]
\[
\Delta_\square R=-28286203823978208\ne0,
\]
and the A09 shifted resonance parameter is
\[
\xi=-3287376225\ne0.
\]
Its two common-neighbor resultant differences are distinct.

So neither local genericity nor actual shared-root provenance forces
pointwise cross-color alignment.

**Strongest surviving replacement:** cross-prime rigidity can only arise from
quantitative **reuse of the same prime color** on a bounded-height dense
root-pair graph (and/or the signed row weights), not from finite shared-root
geometry itself.

Proof:
[notes/a08-distinct-color-shared-root-crt-obstruction.md](../notes/a08-distinct-color-shared-root-crt-obstruction.md)

Regression:
[experiments/a08_distinct_color_rectangle.py](../experiments/a08_distinct_color_rectangle.py)

**NEXT:** classify repeated-color rectangles: same prime on a common-neighbor
two-path, on opposite edges, and on all four edges.
