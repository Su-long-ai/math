# C01 checkpoint 05 — the small-row dyadic bound is sharp for the current abstract data

**Status: PROVED abstract sharpness / no-go. No physical counterexample is claimed.**

Checkpoint 04 proves
\[
D_{G,H}(V)\ll M^{o(1)}\frac{n^2}{GH\max(G,H)}
\]
using only:

1. total row populations \(\sum_gN_g,\sum_hN_h\ll n^{2+o(1)}\);
2. fixed-\(t\) positive pair-score fibres of size \(M^{o(1)}\);
3. equality of the left and right exact levels \(t\).

This note records that those three inputs alone cannot improve the exponent.

## Sharp abstract model

Assume \(G\ge H\). Take
\[
R_G=\left\lfloor n^2/G\right\rfloor,\qquad
R_H=\left\lfloor n^2/H\right\rfloor,
\]
so \(R_G\le R_H\).

Choose \(R_G\) distinct exact labels
\[
t_1,\dots,t_{R_G}.
\]
Assign one \(G\)-row \(g_i\) and one \(H\)-row \(h_i\) to each \(t_i\), with all rows distinct. For one fixed compressed inner endpoint \(V\), place exactly one live abstract outer atom on each compatible triple
\[
(g_i,h_i,t_i).
\]

Then:

- every fixed \(t\) has left and right multiplicity exactly one, hence satisfies the strongest possible fixed-\(t\) fibre bound;
- the total row-population budgets are respected:
  \[
  R_GG\le n^2,\qquad R_GH\le R_HH\le n^2;
  \]
- exact-level equality is built in;
- the weighted reverse degree is
  \[
  D_{G,H}(V)
  =
  \frac{R_G}{GH}
  =
  n^{2+o(1)}\frac1{G^2H}
  =
  n^{2+o(1)}\frac1{GH\max(G,H)}.
  \]

Thus checkpoint 04 is sharp, up to subpower factors, for the information used in its proof.

## Consequence

Any improvement in the unresolved box
\[
G^2H<n^{2+o(1)}\qquad(G\ge H)
\]
must use a genuinely new arithmetic correlation between the two sides. None of the following, by itself, can help:

- a better fixed-\(t\) fibre bound (the model already has fibre one);
- another application of the row-population budget;
- another Cauchy/Schur rearrangement;
- phase-slice cardinality.

The next input must constrain which exact \(t_i\)'s can simultaneously arise from the two physical cubic row systems for one fixed inner endpoint. Candidate coordinates are the actual pair gaps \((j,j')\), the cofactor determinant / \(\Omega/g\), A02 resultants, or an independent first-prime mark.

This is only an information-theoretic obstruction. A high-value successor is to prove that the abstract matching cannot be realized by genuine cubic roots at the required density, or to construct a growing physical realization and thereby redirect C01.
