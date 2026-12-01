# A02 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/3

Branch: \`research/a02-resultant-incidence\`

Workstream: Quartic resultant incidence

## CLAIM

**PROVED (branch-local structural theorem).** For fixed scalar level \(t\), on
\[
12R=h^4+3q^2-4th,
\]
there are no affine lines and no three distinct real collinear cells.  The
only irreducible real curves of projective degree at most three are the
fixed-\(h\) parabolas.

The degree-four **plane** sections are also classified:

* vertical planes in \((h,q)\) give rational sections;
* nonvertical tangent sections have only one real affine point and genus-zero
  normalization (with the \(h=0\) case splitting over \(\mathbb C\));
* every other nonvertical plane section has genus-one normalization;
* distinct real plane sections meet in at most two real affine points.

Therefore every rational plane section capable of carrying many real cells is
a vertical lift of an affine line in the defect plane, a class already paid by
the existing adaptive translated-line theorem.

The unrestricted scalar eighth and the A02 global incidence target remain
**OPEN**.

## IMPACT

This removes every mysterious degree-\(\le3\) exceptional component from a
determinant/Bombieri--Pila attack and also pays the rational degree-four
**plane-section** exceptions.  A02 can focus on:

1. nonplanar degree-four curves;
2. a potentially large menu of genus-one plane sections;
3. genuine two-cell difference surfaces.

## PROOF / MECHANISM

1. Strict convexity of
   \(f_t(h,q)=(h^4+3q^2-4th)/12\).
2. Exact tangent excess:
   \[
   (H-h)^2(H^2+2hH+3h^2)+3(Q-q)^2.
   \]
3. Direct coefficient comparison excludes affine lines over \(\mathbb C\).
4. Nonvertical plane sections are classified by the \(q\)-discriminant.
   Reducibility occurs only for the \(h=0\) tangent plane.
5. Singular nonvertical sections are exactly tangent sections.  Completing
   the square gives
   \[
   (h-a)^2(h^2+2ah+3a^2)+3(q-2v)^2=0.
   \]
6. Non-tangent nonvertical sections normalize to
   \(y^2=\) squarefree quartic and hence have genus one.
7. A nonplanar real cubic would be twisted; the projective infinity argument
   forces \(W\mid H\), hence constant \(h\), contradiction.
8. Vertical sections are rational and are precisely lifts of affine defect
   lines; the repository already pays one adaptive line per first block.
9. Two distinct plane sections intersect through the line of their planes,
   and strict convexity limits this to at most two real points.

## EXPONENT LEDGER

The geometric classification is lossless.  Existing adaptive translated-line
control pays one vertical rational section at
\[
O(M^\eta n)
\]
partner blocks on a fixed nonzero level, hence
\[
O(M^\eta n^5)
\]
in the mixed eight-point count.  No new \(\delta\) loss is introduced.

## OBSTRUCTIONS / FAILED CANDIDATES

The degree threshold is sharp.  The plane \(q=q_0\) cuts out the rational
quartic
\[
12R=h^4-4th+3q_0^2.
\]
So degree four cannot be eliminated; only its dangerous rational
plane-section subfamily has been classified and paid.

A mere statement that cells lie on bounded-degree defect curves would not be
new: the repository already pays a bounded/subpower menu of such curves.  The
remaining forcing problem is to bound the **number** of quartic sections or
derive a generic incidence saving.

## DURABLE FILES

- \`notes/a02-quartic-resultant-low-degree-geometry.md\`
- \`experiments/a02_quartic_surface_sections.py\`
- \`checkpoints/a02-quartic-low-degree-sections.md\`

## NEXT

Attack the two-cell difference surface:
\[
12(R-R')=(h-h')\bigl(h^3+h^2h'+hh'^2+h'^3-4t\bigr)
          +3(q-q')(q+q').
\]

First target: classify degree-four nonplanar / difference-surface exceptional
families after one cell is anchored and decide whether they reduce to a
controlled menu payable by \`weighted-horizontal-cuts.md\`.  Otherwise record
the exact quartic obstruction and move to a determinant/incidence count on the
generic remainder.

## Integration rule

Do not edit global \`STATUS.md\` or \`HANDOFF.md\` from this branch. Mark the
Issue ready for integrator review when a substantive result is committed.
