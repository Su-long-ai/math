# C01 checkpoint — low exact-score energy forces the CP88 two-port translation-pair menu to be polynomially broad

**Status: PROVED routing consequence of the simultaneous fixed-shift multicarry theorem. Scalar eighth remains OPEN on the resulting broad translation-pair / exact-carrier branch.**

The preceding checkpoint proves the following dichotomy for one terminal
CP73 anchor/partner pair.

Either the synchronized strip exact-score set has near-maximal energy
\[
E_{\mathbf Z}(S)=K^{3-o(1)},
\]
or there is a fixed \(\eta>0\) and
\[
K^{1-o(1)}
\]
common critical one-port shifts \(a\) for which **both** companion ports
contain root-private same-\(a\) matchings
\[
\mathcal M_a^L,\qquad \mathcal M_a^R
\]
of size
\[
R=K^{\eta/2-o(1)}
\]
whose literal exact outer-score translations are pairwise distinct inside
each matching.

This note observes that the second alternative already rules out C04
checkpoint 88's narrow fixed-\((U_*,V_*)\) translation-pair branch.

For every such \(a\), the Cartesian product
\[
\mathcal M_a^L\times\mathcal M_a^R
\]
contains
\[
\boxed{K^{\eta-o(1)}}
\]
clean physical double-correspondence tuples, with
\[
\boxed{K^{\eta-o(1)}}
\]
distinct literal translation pairs
\[
(U,V).
\]

Thus, away from Branch-I near-maximal exact-score energy, the terminal
CP73 obstruction is automatically **broad in the two-port exact translation
pair** at almost every critical group shift.

No common-boundary word is claimed here: the statement is exactly at the
CP73 double-correspondence level, where the left and right one-port
correspondence edges are independent witnesses using the same group shift.

---

## 1. Fix one good group shift

Fix
\[
a\in\mathcal A_{\rm good}
\]
from the preceding C01 broad-shift/exact-score-energy dichotomy.

Write the left matching as
\[
\mathcal M_a^L
=
\{e_i^L=(s_i,s_i')\}_{i\in I}
\]
and the right matching as
\[
\mathcal M_a^R
=
\{e_j^R=(u_j,u_j')\}_{j\in J},
\]
with
\[
|I|,|J|=R=K^{\eta/2-o(1)}.
\tag{1}
\]

Every left edge satisfies
\[
\ell_{e_0}(s_i)\ell_f(s_i')^{-1}=a,
\tag{2}
\]
and every right edge satisfies
\[
\rho_{e_0}(u_j)\rho_f(u_j')^{-1}=a^{-1}.
\tag{3}
\]

The exact outer-score translations
\[
U_i=S(s_i')-S(s_i)
\]
are pairwise distinct in \(i\), and
\[
V_j=S(u_j')-S(u_j)
\]
are pairwise distinct in \(j\).

---

## 2. Every cross-pair is a double-correspondence witness

For any
\[
(i,j)\in I\times J,
\]
equations (2)--(3) hold with the **same** \(a\). Hence
\[
(s_i,s_i';u_j,u_j')
\]
is a legitimate CP73 simultaneous left/right translated-correspondence
witness.

Multiplying (2) and (3) shows the group shift cancels:
\[
\ell_{e_0}(s_i)\rho_{e_0}(u_j)
=
\ell_f(s_i')\rho_f(u_j').
\tag{4}
\]

Equation (4) is only a complete **group-label** equality. It does not by
itself assert equality of literal ordered graph boundaries, and this note
does not use such an assertion.

The exact translation pair attached to this witness is
\[
\boxed{(U_i,V_j).}
\tag{5}
\]

Because the \(U_i\)'s and \(V_j\)'s are separately injective,
\[
(i,j)\mapsto(U_i,V_j)
\]
is injective.

Therefore the full Cartesian product already realizes
\[
R^2=K^{\eta-o(1)}
\]
distinct exact translation pairs.

---

## 3. Delete the outer-record collisions

A physical four-outer witness should use four distinct strip leaves.

Fix one left matching edge
\[
e_i^L=(s_i,s_i').
\]

Since \(\mathcal M_a^R\) is a matching, each strip record appears in at most
one right edge. Therefore at most four right edges can meet either
\(s_i\) or \(s_i'\).

So the number of non-clean pairs
\[
(i,j)
\]
is at most
\[
4|I|=O(R).
\tag{6}
\]

As
\[
R=K^{\eta/2-o(1)}\to\infty,
\]
we retain
\[
\boxed{
R^2-O(R)
=
K^{\eta-o(1)}
}
\tag{7}
\]
four-record-disjoint double-correspondence witnesses.

The synchronized strip is globally root-private, so every retained
four-record tuple is also completely physical-root-disjoint.

Deleting the \(O(R)\) bad pairs deletes at most \(O(R)\) translation pairs,
since (5) is injective. Hence the clean family still has
\[
\boxed{
K^{\eta-o(1)}
}
\tag{8}
\]
distinct literal \((U,V)\) values.

---

## 4. Consequence for the CP88 split

C04 checkpoint 88 splits the terminal two-port correspondence structure by
the literal translation pair
\[
(U,V).
\]

Its narrow branch seeks one fixed
\[
(U_*,V_*)
\]
supporting a power family of partners/edges, after which checkpoint 89 fixes
literal outer edges and makes the auxiliary group shift intrinsic.

The present theorem shows that this is **not** the exponent-relevant local
picture whenever the synchronized exact-score energy has a fixed-power
deficit from \(K^3\).

Indeed, for
\[
K^{1-o(1)}
\]
critical shifts \(a\), one **single** anchor/partner center-pair already
carries
\[
K^{\eta-o(1)}
\]
clean CP73 witnesses with pairwise distinct translation pairs.

Thus the low-score-energy terminal branch is intrinsically
\[
\boxed{
\text{broad }a
\quad+\quad
\text{broad exact }(U,V).
}
\tag{9}
\]

A fixed-\((U_*,V_*)\) source-recovery argument can only dominate after the
proof has entered the complementary near-maximal exact-score-energy regime,
or after a further independent concentration theorem.

---

## 5. Updated global routing

The terminal no-saving geometry now has a cleaner top-level split.

### A. Near-maximal exact score energy

\[
E_{\mathbf Z}(S)=K^{3-o(1)}.
\]

Use the existing Branch-I exact-score low-doubling / popular literal
translation machinery.

### B. Fixed-power score-energy deficit

For some fixed \(\eta>0\),
\[
E_{\mathbf Z}(S)\le K^{3-\eta}.
\]

Then for
\[
K^{1-o(1)}
\]
critical group shifts \(a\), there are
\[
K^{\eta-o(1)}
\]
clean double-correspondence witnesses with distinct exact translation pairs
\[
(U,V).
\]

This is a genuinely two-dimensional literal-carry menu attached to one
physical one-port group shift.

---

## 6. Exact successor

Do not route Branch B back through a fixed-\((U,V)\) Jacobian.

The useful next theorem should exploit the **joint** broad
\[
(a,U,V)
\]
incidence on the synchronized exact-\(h\), fixed-p-row strip.

Acceptable outcomes are:

1. show that polynomially many \((U,V)\) values at one fixed \(a\) force one
   bounded-degree characteristic-zero carrier in the four outer-record
   coordinates, payable by the existing cross-prime/Bombieri--Pila ledger;

2. prove a fixed-\(a\) expansion theorem: a synchronized strip not lying on
   such a carrier cannot realize \(K^{\eta-o(1)}\) distinct exact translation
   pairs;

3. construct a genuine growing synchronized two-prime countermodel realizing
   (9).

No exact-translation projector, second character, or boundary identification
is introduced.

No global STATUS.md / HANDOFF.md edit is made.
