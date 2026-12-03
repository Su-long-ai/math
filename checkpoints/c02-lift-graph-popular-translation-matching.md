# C02 checkpoint — low-doubling CRT lift graph forces a near-linear fixed exact-translation matching

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED bridge from exact-score/lift small doubling to the existing repeated-\(T_*\) synchronized-star geometry. Scalar eighth remains OPEN at absolute-shift / translated-strip incidence.

Continue from c02-score-doubling-to-crt-lift-graph.md.

Let

\[
\Gamma
=
\{(\rho_C,L_C):C\in\mathcal B\}
\subset\mathbf Z^2,
\qquad
|\Gamma|=K,
\]

be the canonical CRT lift graph of one synchronized strip:

\[
S_C=\rho_C+Q L_C,
\qquad
Q=pq,
\qquad
0\le\rho_C<Q.
\]

Assume

\[
\boxed{
|\Gamma-\Gamma|=K^{1+o(1)}.
}
\tag{1}
\]

Then there exists one nonzero vector

\[
\boxed{
v_*=(\Delta\rho_*,\Delta L_*)\ne(0,0)
}
\tag{2}
\]

with

\[
\boxed{
r_{\Gamma-\Gamma}(v_*)
=
\#\{(C,C'):
(\rho_{C'}-\rho_C,L_{C'}-L_C)=v_*\}
=
K^{1-o(1)}.
}
\tag{3}
\]

Because \(\Gamma\) is a graph over the canonical residue coordinate, the pairs realizing \(v_*\) form a directed matching.

All those pairs have the same literal exact score translation

\[
\boxed{
T_*
=
S_{C'}-S_C
=
\Delta\rho_*+pq\,\Delta L_*.
}
\tag{4}
\]

Moreover on a fixed p-row / distinct q-column strip,

\[
\boxed{
p\mid\Delta\rho_*,
\qquad
q\nmid\Delta\rho_*.
}
\tag{5}
\]

Thus the low-doubling lift graph automatically supplies a near-linear root-private matching with simultaneously fixed

- exact translation \(T_*\);
- native q-shift \(\tau_*=\Delta\rho_*\bmod q\ne0\);
- canonical CRT residue jump \(\Delta\rho_*\);
- integer lift jump \(\Delta L_*\).

This is precisely the arithmetic state used by the repeated-\(T_*\) CP79/83 frontier, now obtained directly from the all-level exact-score inverse.

---

## 1. A popular nonzero vector difference

For \(v\in\Gamma-\Gamma\), write

\[
r(v)
=
\#\{(\gamma,\gamma')\in\Gamma^2:
\gamma'-\gamma=v\}.
\]

Then

\[
\sum_v r(v)=K^2.
\tag{6}
\]

The zero vector contributes exactly

\[
r(0)=K.
\]

Hence

\[
\sum_{v\ne0}r(v)=K(K-1).
\tag{7}
\]

By (1), there are at most \(K^{1+o(1)}\) nonzero differences. Therefore one nonzero \(v_*\) satisfies

\[
r(v_*)
\ge
\frac{K(K-1)}{K^{1+o(1)}}
=
\boxed{
K^{1-o(1)}.
}
\tag{8}
\]

This proves (3).

---

## 2. Fixed vector translation is automatically a matching

Fix

\[
v_*=(a,b).
\]

If

\[
(\rho,L)\in\Gamma,
\]

there is at most one possible target point

\[
(\rho+a,L+b).
\]

Likewise every target has at most one predecessor.

Thus the directed pairs

\[
\gamma\longmapsto\gamma+v_*
\]

form a matching on \(\Gamma\).

Since the synchronized book is globally root-private, distinct graph vertices correspond to physically disjoint four-root records. Therefore the matching in (3) is already a physical root-private record matching; no graph-theoretic matching extraction loses another power.

---

## 3. Exact score translation and lift jump are fixed simultaneously

For every matched pair,

\[
S_C=\rho_C+Q L_C
\]

and

\[
S_{C'}=(\rho_C+\Delta\rho_*)+Q(L_C+\Delta L_*).
\]

Subtract:

\[
S_{C'}-S_C
=
\Delta\rho_*+Q\Delta L_*.
\]

So the exact integer translation is one fixed value \(T_*\), proving (4).

The two terms are separately fixed, not merely their sum.

Thus this is stronger than fixing an exact score difference alone: the canonical residue wrap and the literal integer lift jump have already been resolved.

---

## 4. Transversality of the residue jump

All records in the strip lie on one fixed original p-row. Hence

\[
S_C\equiv a_*\pmod p
\]

for one fixed residue \(a_*\).

Because

\[
\rho_C\equiv S_C\pmod{pq},
\]

in particular

\[
\rho_C\equiv a_*\pmod p.
\]

Therefore for every matched pair

\[
\boxed{
p\mid\Delta\rho_*.
}
\tag{9}
\]

On the other hand the synchronized columns are pairwise distinct q-columns. Hence

\[
C\ne C'
\Longrightarrow
S_C\not\equiv S_{C'}\pmod q.
\]

Since \(\rho_C\equiv S_C\pmod q\),

\[
\boxed{
q\nmid\Delta\rho_*.
}
\tag{10}
\]

So the induced q-native shift

\[
\tau_*:=\Delta\rho_*\bmod q
\]

is nonzero.

This is the same transverse arithmetic orientation required by the two-prime frontier:

\[
p\mid\Delta\rho_*,
\qquad
q\nmid\Delta\rho_*.
\]

---

## 5. Relation to the CP79 repeated-translation branch

C04 CP79 reaches, after a different combinatorial route, a repeated exact-translation branch with fixed

\[
(T_*,\tau_*,\beta_*,d_*).
\]

The present theorem shows that whenever the all-level exact-score/carry inverse first produces

\[
|\mathcal S-\mathcal S|=K^{1+o(1)},
\]

the canonical lift-graph checkpoint gives

\[
|\Gamma-\Gamma|=K^{1+o(1)},
\]

and then Sections 1--4 directly produce a matching of size

\[
K^{1-o(1)}
\]

with the full exact translation state already frozen.

Therefore:

\[
\boxed{
\text{all-level score BSG}
\Longrightarrow
\text{repeated-}T_*\text{ synchronized matching}
}
\tag{11}
\]

with only subpower loss.

No exceptional score branch remains, by the uniform C08 pair-score fibre theorem.

---

## 6. Exact base-score breadth survives

Every fixed exact base score \(S_C=S\) supports only \(M^{o(1)}\) physical records on the fixed nonzero level.

Hence the \(K^{1-o(1)}\) matched source records in (3) use

\[
\boxed{
K^{1-o(1)}
}
\tag{12}
\]

distinct exact base scores, up to subpower multiplicity.

Their translated partners use the correspondingly shifted scores

\[
S+T_*.
\]

Thus the popular vector-difference matching does not collapse the absolute score variable; it puts the terminal problem exactly in the C08/C01 normal form:

\[
\boxed{
\text{broad exact base score }S
\quad\text{with fixed }T_*,\tau_*,\Delta L_*.
}
\tag{13}
\]

The missing datum remains the broad absolute one-port shift / translated-label strip incidence.

---

## 7. Updated interface

This bridge means the two principal inverse routes are not separate endpoints.

If the score/carry side becomes near-maximally additive, it automatically feeds the same repeated-\(T_*\) physical geometry that the C04 critical-star route had isolated independently.

So the common P0 may be stated more sharply:

> on a \(K^{1-o(1)}\)-sized root-private exact-translation matching with fixed
> \[
> T_*,\tau_*,\Delta\rho_*,\Delta L_*,
> \]
> and broad exact base score \(S\), prove that the simultaneous low-doubling one-port label incidence either expands or lifts to one bounded-degree characteristic-zero carrier.

Any power-rich exact curve produced at that stage is already paid by the cross-prime / Bombieri--Pila checkpoints.

No global STATUS.md / HANDOFF.md edit is made.
