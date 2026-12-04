# Private C4: one complete six-curl atom has only \(M^{o(1)}n^3\) generic physical states

**Branch:** \`research/c4-six-curl-joint-entropy-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED generic six-curl atom bound and joint-support consequence.
The unrestricted scalar eighth moment remains OPEN on the coupled-curl
rank-drop carrier and on the broad generic joint-support branch.

This note sharpens the current short-\(C_4\) frontier in
\`research/main-c4-high-compatible-books-20261204\`.

The existing curl atlas proves two facts that should be combined more
aggressively:

1. the three Hamiltonian ordinary curls form a basis of the \(K_4\) cycle
   space, and the three quadratic curls do the same independently;
2. the twelve functions consisting of the three physical-gradient
   equations, the three genuine switched levels, and all six curls have a
   nonzero \(12\times12\) Jacobian at an actual hollow fixture.

The second fact immediately implies that the **nine** differentials formed
by

\[
(g_1,g_2,g_3,
 C^J_0,C^J_1,C^J_2,
 C^Q_0,C^Q_1,C^Q_2)
\]

are generically independent.  Consequently, after the complete six-curl
tuple is fixed, the noncritical physical root fibre is only
three-dimensional.

Because the physical coordinates are the twelve actual roots themselves,
this algebraic dimension statement has a direct Cartesian counting
consequence:

\[
\boxed{
\text{one fixed complete six-curl tuple}
\Longrightarrow
M^{o(1)}n^3
\text{ generic twelve-root hollow states}.
}
\]

No switch level is fixed in this bound.

This is one root power stronger than the currently explicit theorem for one
joint Hamiltonian curl,
\[
(C^J_r,C^Q_r)=\mathrm{fixed}
\Longrightarrow M^{o(1)}n^4.
\]
It is also complementary to the already-proved
\[
(t_0,t_1,t_2,\text{ six curls})
\Longrightarrow O_P(1)
\]
generic recovery.

The gain is especially useful at the current self-high frontier: a bad
generic family must occupy more than \(U^2/n^2\) **complete six-curl
tuples**, not merely more than \(U^2/n^3\) values in each marginal
Hamiltonian curl.  At the top dyad \(U\asymp n^2\), this forces

\[
\boxed{
>n^{2-o(1)}
}
\]

joint six-curl values.

---

## 1. Raw physical coordinates

For every oriented edge \(ij\) of the physical \(K_4\), write the actual
ordered root pair as

\[
(x_{ij},y_{ij})\in A^2,
\qquad i<j.
\]

Put

\[
J_{ij}=y_{ij}-x_{ij},
\qquad
Q_{ij}=y_{ij}^2-x_{ij}^2.
\tag{1}
\]

On the live hollow branch,

\[
J_{ij}\ne0,
\]

and the pair \((J_{ij},Q_{ij})\) recovers its two actual roots exactly:

\[
x_{ij}
=
\frac12\left(\frac{Q_{ij}}{J_{ij}}-J_{ij}\right),
\qquad
y_{ij}
=
\frac12\left(\frac{Q_{ij}}{J_{ij}}+J_{ij}\right).
\tag{2}
\]

Thus the change from the twelve root coordinates to the twelve
\((J,Q)\)-coordinates is birational on the live chart.  In particular no
hidden physical multiplicity is introduced below.

For the depressed cubic \(P(X)=X^3+\kappa X\), the exact cubic score of one
edge is

\[
d(J,Q)
=
\frac{J^4+3Q^2+4\kappa J^2}{4J}.
\tag{3}
\]

The six edge scores come from four physical score positions iff the three
cycle equations

\[
g_1=d_{01}+d_{12}-d_{02}=0,
\]
\[
g_2=d_{01}+d_{13}-d_{03}=0,
\]
\[
g_3=d_{02}+d_{23}-d_{03}=0
\tag{4}
\]

hold.

After clearing the harmless product of the six nonzero \(J_{ij}\), these
are three bounded-degree polynomial equations in the twelve actual root
variables.

---

## 2. The complete six-curl map

Use the same three Hamiltonian cycles as the current curl atlas:

\[
0-2-1-3-0,\qquad
0-1-2-3-0,\qquad
0-1-3-2-0.
\]

For the ordinary cochain define

\[
C^J_0
=
J_{02}-J_{12}+J_{13}-J_{03},
\]
\[
C^J_1
=
J_{01}+J_{12}+J_{23}-J_{03},
\]
\[
C^J_2
=
J_{01}+J_{13}-J_{23}-J_{02}.
\tag{5}
\]

Define \(C^Q_0,C^Q_1,C^Q_2\) by the same formulas with \(Q\) in place of
\(J\).

Let

\[
\mathcal C
=
(C^J_0,C^J_1,C^J_2,C^Q_0,C^Q_1,C^Q_2).
\tag{6}
\]

The preceding raw-curl atlas proves that each triple in (5) has rank three
on the six-edge cochain space.  Its kernel is exactly the
three-dimensional vertex-gradient subspace.  The same statement holds for
the \(Q\)-cochain.

The issue here is not merely linear rank of the curls.  We also need
independence from the three nonlinear physical-gradient equations (4).

---

## 3. Existing full Jacobian certificate already gives rank nine

The independently proved checkpoint

\[
\texttt{c4-l2-three-switched-levels-six-curls-generic-recovery.md}
\]

considers the twelve outputs

\[
(g_1,g_2,g_3,
 t_0,t_1,t_2,
 C^J_0,C^J_1,C^J_2,
 C^Q_0,C^Q_1,C^Q_2)
\tag{7}
\]

as functions of the twelve raw edge coordinates.

At a genuine twelve-root hollow fixture it computes a nonzero
\(12\times12\) Jacobian determinant, both for the pure cubic and for a
nonzero depressed linear coefficient.

Therefore the twelve row covectors in (7) are linearly independent at that
point.  In particular every subset is linearly independent there.  Hence

\[
\boxed{
\operatorname{rank}
D(g_1,g_2,g_3,\mathcal C)
=
9
}
\tag{8}
\]

at the same physical witness.

After clearing the live \(J\)-denominators, at least one \(9\times9\)
Jacobian minor is therefore a nonzero polynomial.

Let

\[
\mathfrak D_\kappa^{\mathrm{curl}}
\]

denote the common rank-drop carrier where all \(9\times9\) minors of

\[
D(g_1,g_2,g_3,\mathcal C)
\]

vanish, together with the already-separated \(J_{ij}=0\) denominator
charts.

Its degree and number of defining equations are \(O_P(1)\).

This carrier is a **different typing** from the full switched-level
critical determinant.  It asks only whether the six curls themselves,
together with physical score-gradient consistency, have their generic
rank.  No switched level has been fixed.

---

## 4. Fixed six curls: noncritical fibre has dimension three

Fix one exact six-curl value

\[
\mathcal C=c.
\tag{9}
\]

On the complement of

\[
\mathfrak D_\kappa^{\mathrm{curl}},
\]

the nine equations

\[
g_1=g_2=g_3=0,
\qquad
\mathcal C=c
\tag{10}
\]

have Jacobian rank nine.

Hence every noncritical irreducible component of their level set has local
dimension

\[
12-9=3.
\tag{11}
\]

For the counting statement below it is better not to appeal only to
dimension.  Use the Jacobian minors directly.

There are only

\[
\binom{12}{9}=220
\]

choices of nine root variables in which a \(9\times9\) minor can be taken.

On a chart where one such minor is nonzero:

1. choose the remaining three actual root coordinates in at most \(n^3\)
   ways;
2. with those three coordinates fixed, the nine bounded-degree equations
   (10) form a zero-dimensional system in the other nine variables;
3. Bézout gives \(O_P(1)\) algebraic solutions;
4. imposing actual root membership, hollow privacy, exact orientation, and
   all inherited masks only deletes solutions.

Summing over the \(O_P(1)\) Jacobian charts gives

\[
\boxed{
N_{\mathrm{gen}}(c)
\ll
M^{o(1)}n^3.
}
\tag{12}
\]

The \(M^{o(1)}\) absorbs only the repository's fixed affine normalization
and finite physical role conventions.  In the literal twelve-root
coordinate model the algebraic multiplicity is \(O_P(1)\).

This proof is Cartesian in the **actual roots**.  It does not count the
\(J\)- or \(Q\)-coordinate images as if they were independent \(n\)-sets.

---

## 5. Full six-curl menu payment

Let

\[
\mathcal M_6
\subset
\mathbf Z^6
\]

be any supplied set of complete six-curl tuples.

For the generic noncritical branch, (12) gives

\[
\boxed{
\#\{
\text{generic hollow }C_4:
\mathcal C\in\mathcal M_6
\}
\ll
M^{o(1)}n^3|\mathcal M_6|.
}
\tag{13}
\]

The lawful short-\(C_4\) target on a hard roster of size \(U\) is

\[
M^{o(1)}nU^2.
\tag{14}
\]

Therefore the complete six-curl menu is already paid whenever

\[
\boxed{
|\mathcal M_6|
\le
M^{-o(1)}\frac{U^2}{n^2}.
}
\tag{15}
\]

At the top dyad

\[
U\asymp n^2,
\]

this permits a menu of size

\[
\boxed{
n^{2-o(1)}.
}
\tag{16}
\]

Compare this with the one-Hamiltonian joint-curl theorem, which pays only

\[
|\mathcal M_r|
\le
M^{-o(1)}\frac{U^2}{n^3}
\]

and therefore only \(n^{1-o(1)}\) values at the top dyad.

The three joint curls are not merely three separate broad marginals: once
they are kept jointly, the generic atom loses one further full root
dimension.

---

## 6. Entropy consequence for a bad generic family

Let

\[
m(c)
\]

be the number of retained generic hollow states with complete curl tuple
\(c\).

Equation (12) gives

\[
\boxed{
\|m\|_\infty
\le
M^{o(1)}n^3.
}
\tag{17}
\]

If a family has cardinality \(N\), then

\[
|\operatorname{supp}m|
\ge
\frac{N}{M^{o(1)}n^3}.
\tag{18}
\]

In particular, if it exceeds the short-code target

\[
N
>
M^{o(1)}nU^2,
\]

then

\[
\boxed{
|\operatorname{supp}m|
>
M^{-o(1)}\frac{U^2}{n^2}.
}
\tag{19}
\]

At \(U\asymp n^2\),

\[
\boxed{
|\operatorname{supp}m|
>
n^{2-o(1)}.
}
\tag{20}
\]

The same atom cap gives the collision/Rényi estimate

\[
\sum_c
\left(\frac{m(c)}N\right)^2
\le
\frac{M^{o(1)}n^3}{N}.
\tag{21}
\]

Thus a top-scale bad generic family has at least two full root powers of
effective **joint six-curl entropy**.

This is stronger than knowing separately that every Hamiltonian
\((C^J_r,C^Q_r)\) support has more than \(n^{1-o(1)}\) values.

---

## 7. Exact relation to the rooted face-label convolution

For one rooted edge, the existing face-label theorem writes

\[
(C^J_r,C^Q_r)
=
\Lambda_k-\Lambda_\ell
\tag{22}
\]

for two actual lower-moment face labels

\[
\Lambda=(H,K).
\]

Therefore (19) says that an unclosed generic family cannot have the three
rooted displacement variables correlated into a sub-\(U^2/n^2\) joint
support.

Equivalently, after the current self-high/high-compatible pruning, failure
of the short count forces a genuinely high-entropy **three-anchor face-label
difference word**

\[
\boxed{
(\Lambda_2-\Lambda_3,\;
 \Lambda_1-\Lambda_3,\;
 \Lambda_1-\Lambda_2)
}
\]

with the appropriate three physical anchor systems and orientation
conventions.

The three displayed differences should not be read as one abstract
three-point identity on a single common \(\Lambda\)-set: each Hamiltonian
cycle uses its own actual rooted atlas.  The statement is only that the
complete six-curl tuple is the joint record of those three physical
face-label displacements.

This is exactly the level at which a future restriction/incidence theorem
must act.  Summing any one curl coordinate first loses the new \(n^{-1}\)
atom gain.

---

## 8. Critical branch remains explicit

Nothing in (12)--(21) counts the rank-drop carrier

\[
\boxed{
\mathfrak D_\kappa^{\mathrm{curl}}=0.
}
\tag{23}
\]

A fixed-curl level may contain a positive-dimensional component lying
entirely in this carrier.

That is not hidden in the generic \(n^3\) estimate.

The current short-\(C_4\) frontier should therefore be split as

\[
\boxed{
\begin{array}{ll}
\textbf{Generic:}&
\text{complete six-curl atoms }\ll M^{o(1)}n^3,\\[1mm]
\textbf{Critical:}&
\mathfrak D_\kappa^{\mathrm{curl}}=0.
\end{array}
}
\tag{24}
\]

On the generic side a bad family is now known to be broad in the **joint**
six-curl variable at the \(U^2/n^2\) scale.

On the critical side the correct next task is to classify/pay the coupled
curl rank-drop carrier while retaining the self-high popular-book
conditions.  A generic scalar moment bound is irrelevant there.

---

## 9. Updated successor

The highest-value generic successor is now a three-anchor joint
face-label/curl theorem, not three independent one-curl estimates.

A sufficient target is any estimate that gains one fixed power on a family
whose complete six-curl support exceeds

\[
U^2/n^2
\]

and whose six scalar edges lie in the self-high popular core.

Natural inputs already present in the repository are:

1. the three rooted face-label convolution formulas;
2. the \(M^{o(1)}\) fibre of one exact face label \((H,K)\);
3. the six high-compatible rooted books;
4. the three high switched levels;
5. the actual twelve-root hollow/missing-cell incidence pattern.

The critical successor is independent:

> classify irreducible components of
> \(\mathfrak D_\kappa^{\mathrm{curl}}\) that can carry a power-rich
> self-high hollow family, and route every other component to the existing
> bounded-degree exact-carrier payments.

**Main scalar eighth remains OPEN.**
