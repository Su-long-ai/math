# Checkpoint — self-high private C4 frontier

**Date:** 2026-12-04  
**Branch:** \`research/main-c4-high-compatible-books-20261204\`  
**Main scalar eighth:** OPEN.

## Proven in this branch

Define
\[
\mathcal H_V=\{t\ne0:R_t\ge V\},
\]
and the self-high chord set
\[
\mathcal K_V=\{q\ne0:r(q)>0,\ R_q\ge V\}.
\]

1. Every six-high hollow tetrahedron uses, on every selected edge, two
   **high-compatible** rooted-book marks \(q,q-h\in\mathcal K_V\).

2. The standard rooted-book pruning remains valid with these restricted
   books.  After paying \(M^{o(1)}nU^2\), every selected edge has
   \[
   |\mathcal K_V\cap(h+\mathcal K_V)|
   >
   M^{-o(1)}U/\sqrt n.
   \]

3. The whole six-high family satisfies
   \[
   \#C_4^{\rm high}
   \le
   M^{o(1)}E^+(\mathcal K_V).
   \]

4. Pure scalar moment bounds give
   \[
   E^+(\mathcal K_V)
   \ll
   M^{o(1)}
   \min\left\{
   Mn^4,\,
   M^{3/2}n^9/V^3,\,
   Mn^{12}/V^4
   \right\}.
   \]
   At \(M\asymp n^2,V\asymp U\asymp n^2\), all three are
   \(n^{6+o(1)}\), while the target is \(n^5\).  Pure scalar moments miss
   exactly one root factor.

5. Every rooted self-high scalar parallelogram carries the **actual**
   ordinary Hamiltonian curl of its four physical chord representatives.
   One prescribed curl is paid by Lai--Wu:
   \[
   \ll
   M^{1/2-1/47500+o(1)}n^4.
   \]
   Hence a bad top-scale family must use at least
   \[
   n^{2/47500-o(1)}
   \]
   actual ordinary curl values.

## Current exact P0

The new scalar popular-core reduction and the old broad-curl reduction are
the same frontier.

A hypothetical bad family may now be assumed simultaneously to have

- all six scalar differences in \(\mathcal K_V\);
- all six differences popular in \(\mathcal K_V\);
- broad actual ordinary Hamiltonian curl support;
- broad joint ordinary/quadratic face-label convolution;
- generic finite recovery from the full six-curl tuple away from the
  existing coupled-curl critical carrier.

The missing \(n^{-1}\) must come from **simultaneous raw-curl / six-edge
physical compatibility**, not another global scalar moment.

