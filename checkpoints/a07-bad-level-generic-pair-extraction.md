# Checkpoint: a bad fixed level has a quadratically abundant generic pair family

Assume one nonzero fixed level has \(m\ge n^{1+\delta}\) four-distinct records.

After deleting the three A07 one-product resonances, only \(o(m)\) records are lost and exact fibres of
\[
A=(u_1-u_2)(u_4-u_3),\quad
B=(u_1-u_3)(u_4-u_2),\quad
C=(u_1+u_4)(u_2+u_3)
\]
are \(M^{o(1)}\). Fixed resultant fibres are also \(M^{o(1)}\).

For every fixed \(\rho>0\), after choosing epsilon sufficiently small, one may discard only \(o(m^2)\) ordered record pairs and require simultaneously:

* all eight physical roots are distinct;
* \(|A-A'|,|B-B'|,|C-C'|,|R-R'|>m^{1-\rho}\);
* the general-cubic corrected tangent excess satisfies
  \[
  \mathcal E^\sharp>m^{4/3-\rho};
  \]
* A03's quartic row coordinate is nondegenerate:
  \[
  C_\tau(h)\ne C_\tau(h').
  \]

Hence there remains a pair family of size
\[
(1-o(1))m^2.
\]

Inputs:
* A07 three-product fixed-level fibre theorem;
* fixed-resultant shapes;
* A05 rooted completion \(B_3\ll M^\eta n\);
* A07 general-cubic corrected tangent cut;
* repeated-weight fixed-\(h\) level bound;
* A03 quartic row code.

This converts a hypothetical bad level into a **quadratically abundant generic pair reservoir**, much stronger than an isolated separated-resultant counterexample.

Proof: notes/a07-bad-level-generic-pair-extraction.md.
