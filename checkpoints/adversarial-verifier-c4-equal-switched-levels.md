# Adversarial verifier — two switched levels can coincide on a genuine hollow twelve-root C4

**Audited frontier:** switch-weighted score--Ceva transfer after main
\`53cddb40ea902a15f4e1435ebdac719723adfc8b\`.

**Status:** exact pure-cube physical fixture.  The three switched levels are
not independent scalar selectors even on a completely clean private hollow
tetrahedron: two of them can coincide exactly while all twelve incidence
roots are distinct and every positive/reflected block pool is singleton and
pairwise disjoint.

This strengthens the structural warning already implicit in
\[
t_i=h+\alpha_i.
\]

---

## 1. A twelve-root pure-cube object

Take
\[
P(x)=x^3
\]
and normalized physical positions
\[
(v_0,v_1,v_2,v_3)
=
(0,\ 25352,\ 15624,\ -30520).
\tag{1}
\]

Use the six ordered physical edge witnesses
\[
\begin{array}{c|c}
01&(-66,-64)\\
02&(1,25)\\
03&(9,-31)\\
12&(12,-20)\\
13&(10,-38)\\
23&(-8,-36).
\end{array}
\tag{2}
\]

For every edge \(ij\),
\[
P(y_{ij})-P(x_{ij})=v_j-v_i.
\tag{3}
\]

All twelve roots in (2) are distinct.

The corresponding positive translate blocks
\[
b_{ij}=v_i-P(x_{ij})
\]
are
\[
\boxed{
(b_{01},b_{02},b_{03},b_{12},b_{13},b_{23})
=
(287496,-1,-729,23624,24352,16136).
}
\tag{4}
\]

---

## 2. Full hollowness check

Let
\[
S=\{P(x):x\text{ is one of the twelve roots in (2)}\}.
\]

For each edge define the full positive block pool
\[
\mathcal B_{ij}
=
(v_i-S)\cap(v_j-S)
\]
and the reflected pool
\[
\mathcal B^-_{ij}
=
(v_i+S)\cap(v_j+S).
\]

Exact enumeration gives
\[
\boxed{
|\mathcal B_{ij}|=|\mathcal B^-_{ij}|=1
\quad\text{for all six edges}.
}
\tag{5}
\]

Moreover the six positive pools are pairwise disjoint, and the six reflected
pools are pairwise disjoint.

The chosen \(b_{ij}\) is the unique element of \(\mathcal B_{ij}\).

Finally the twelve incidence scores
\[
v_i-b_{ij},\quad v_j-b_{ij}
\]
over the six edges are all distinct and are exactly the twelve elements of
\(S\).

Thus this is not a score-collision, shared-root, multi-block or
non-hollow artefact.

---

## 3. Two alternative switched levels coincide exactly

For the three opposite-edge matchings use the repository convention
\[
t_0=b_{23}-b_{01},
\qquad
t_1=b_{13}-b_{02},
\qquad
t_2=b_{12}-b_{03}.
\]

From (4),
\[
\boxed{
(t_0,t_1,t_2)
=
(-271360,\ 24353,\ 24353).
}
\tag{6}
\]

All three are nonzero, but
\[
\boxed{t_1=t_2.}
\tag{7}
\]

The coincidence occurs on a fully private/hollow twelve-root object.

It is therefore compatible with every local cleanup which only removes

- repeated roots;
- repeated incidence scores;
- non-hollow translated faces;
- multiple block choices;
- zero switched levels.

---

## 4. Consequence for switch-weighted Ceva

The latest main identity
\[
(t_0,t_1,t_2)
=
(h+\alpha_0,h+\alpha_1,h+\alpha_2)
\]
correctly identifies the three switches as readings of one common base
coordinate.

The fixture proves that the offsets can satisfy
\[
\alpha_1=\alpha_2
\]
on the genuine physical locus.

Hence one may not use a product such as
\[
R_{t_0}R_{t_1}R_{t_2}
\]
as though it represented three independent high-level selections.

On the fixture,
\[
R_{t_0}R_{t_1}R_{t_2}
=
R_{t_0}R_{24353}^2.
\]

Any square-root or entropy saving assigned separately to the last two
factors would double-count the same scalar level.

More generally, a proof which pigeonholes the three high switched levels
independently must explicitly account for their joint support and
coincidences.

---

## 5. What survives

This does **not** obstruct the proposed switch-weighted score--Ceva theorem.

It sharpens what that theorem must mean:

- keep the common integer base \(h\);
- retain the actual three offsets \(\alpha_i\);
- allow diagonal strata \(\alpha_i=\alpha_j\);
- use the true joint three-level weight, not a product of three independent
  selector probabilities.

The diagonal switched-level strata may themselves admit a stronger exact
carrier theorem, but they cannot be discarded as impossible.

---

## 6. Regression

The exact replay is
\[
\texttt{experiments/adversarial\_verifier\_c4\_equal\_switched\_levels.py}.
\]

It verifies (1)--(7), all six positive/reflected block pools, and the twelve
distinct incidence scores.

**Verifier verdict:** switched-level independence is false on the clean
physical locus; switch-weighted Ceva must be genuinely joint in \(h\) and
\((t_0,t_1,t_2)\).

The scalar theorem remains OPEN.
