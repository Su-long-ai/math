# C02 checkpoint — exact-score small doubling transfers losslessly to the canonical CRT lift graph

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED exact additive bridge for synchronized strips. Scalar eighth remains OPEN at incompatibility between the low-doubling lift graph and the physical one-port label map.

Let one synchronized strip have \(K\) actual columns \(C\), with exact upper pair scores \(S_C\).

Put

\[
Q=pq.
\]

For every column use the **canonical** CRT decomposition

\[
\boxed{
S_C=\rho_C+Q L_C,
\qquad
0\le \rho_C<Q,
\qquad
L_C\in\mathbf Z.
}
\tag{1}
\]

The fixed p-row and distinct q-columns imply that the residues \(\rho_C\) are pairwise distinct.

Define the exact lift graph

\[
\boxed{
\Gamma
=
\{(\rho_C,L_C):C\in\mathcal B\}
\subset\mathbf Z^2.
}
\tag{2}
\]

Then the linear map

\[
\Phi(\rho,L)=\rho+QL
\tag{3}
\]

is one-to-one on \(\Gamma\), and at most two-to-one on both \(\Gamma+\Gamma\) and \(\Gamma-\Gamma\).

Consequently

\[
\boxed{
|\Gamma+\Gamma|
\le
2|\mathcal S+\mathcal S|,
\qquad
|\Gamma-\Gamma|
\le
2|\mathcal S-\mathcal S|,
}
\tag{4}
\]

where

\[
\mathcal S=\{S_C:C\in\mathcal B\}.
\]

In particular, any all-level inverse of the form

\[
|\mathcal S-\mathcal S|
=
K^{1+o(1)}
\tag{5}
\]

or

\[
|\mathcal S+\mathcal S|
=
K^{1+o(1)}
\tag{6}
\]

immediately gives

\[
\boxed{
|\Gamma-\Gamma|
=
K^{1+o(1)}
\quad\text{or}\quad
|\Gamma+\Gamma|
=
K^{1+o(1)}
}
\tag{7}
\]

with no power loss.

Hence the canonical integer lift graph contains

\[
\boxed{
K^{3-o(1)}
}
\tag{8}
\]

exact additive parallelograms

\[
(\rho_1,L_1)+(\rho_2,L_2)
=
(\rho_3,L_3)+(\rho_4,L_4).
\tag{9}
\]

Equivalently,

\[
\boxed{
\rho_1+\rho_2=\rho_3+\rho_4,
\qquad
L_1+L_2=L_3+L_4.
}
\tag{10}
\]

These are literal characteristic-zero no-wrap relations in the integer lift coordinates.

This is stronger than merely having many exact-score additive relations, because the residue carry has been removed completely.

---

## 1. Distinct columns give a genuine graph

The canonical residue satisfies

\[
\rho_C\equiv S_C\pmod q.
\]

Different synchronized q-columns have different q-score residues. Therefore

\[
C\ne C'
\Longrightarrow
\rho_C\not\equiv\rho_{C'}\pmod q
\Longrightarrow
\rho_C\ne\rho_{C'}.
\tag{11}
\]

So the projection

\[
(\rho_C,L_C)\mapsto\rho_C
\]

is injective.

Thus \(\Gamma\) is literally the graph of an integer-valued lift function over the selected CRT residues.

Also \(\Phi\) is injective on \(\Gamma\) by the uniqueness of the Euclidean decomposition (1), and

\[
\Phi(\Gamma)=\mathcal S.
\]

Hence

\[
|\Gamma|=|\mathcal S|=K.
\tag{12}
\]

---

## 2. Two-to-one property on the sumset

Take

\[
(\rho_1+\rho_2,L_1+L_2),
\qquad
(\rho_3+\rho_4,L_3+L_4)
\in
\Gamma+\Gamma
\]

with the same \(\Phi\)-value.

Then

\[
(\rho_1+\rho_2)-(\rho_3+\rho_4)
=
-Q\bigl((L_1+L_2)-(L_3+L_4)\bigr).
\tag{13}
\]

Each residue sum belongs to

\[
[0,2Q-2].
\]

For a fixed integer value

\[
T=\rho+Q L,
\qquad
0\le \rho\le2Q-2,
\]

there are at most two possible \(\rho\)'s in this interval that are congruent to \(T\) modulo \(Q\): one in \([0,Q-1]\) and possibly one shifted by \(+Q\).

Once \(\rho\) is fixed, \(L=(T-\rho)/Q\) is fixed.

Therefore every fibre of

\[
\Phi:\Gamma+\Gamma\to\mathcal S+\mathcal S
\]

has size at most two.

So

\[
\boxed{
|\Gamma+\Gamma|
\le
2|\mathcal S+\mathcal S|.
}
\tag{14}
\]

The reverse inequality

\[
|\mathcal S+\mathcal S|
\le
|\Gamma+\Gamma|
\]

is automatic because \(\Phi\) maps the latter onto the former.

Thus the two sumset sizes are comparable within an absolute factor two.

---

## 3. Two-to-one property on the difference set

Now a residue difference lies in

\[
[-(Q-1),Q-1].
\]

For a fixed value

\[
T=\delta+Qm
\]

there are at most two possible \(\delta\)'s in that interval with the required residue modulo \(Q\).

Hence

\[
\boxed{
|\Gamma-\Gamma|
\le
2|\mathcal S-\mathcal S|.
}
\tag{15}
\]

Again \(\Phi(\Gamma-\Gamma)=\mathcal S-\mathcal S\), so the sizes are comparable within factor two.

---

## 4. Exact no-wrap parallelograms

Assume, for example,

\[
|\mathcal S+\mathcal S|
\le
K^{1+o(1)}.
\]

By (14),

\[
|\Gamma+\Gamma|
\le
K^{1+o(1)}.
\]

Let

\[
r_\Gamma(z)
=
\#\{(\gamma_1,\gamma_2)\in\Gamma^2:
\gamma_1+\gamma_2=z\}.
\]

Then

\[
\sum_z r_\Gamma(z)=K^2.
\]

Cauchy gives

\[
E_+(\Gamma)
:=
\sum_z r_\Gamma(z)^2
\ge
\frac{K^4}{|\Gamma+\Gamma|}
=
\boxed{
K^{3-o(1)}
}.
\tag{16}
\]

Every counted quadruple is an exact vector equality in \(\mathbf Z^2\):

\[
(\rho_1,L_1)+(\rho_2,L_2)
=
(\rho_3,L_3)+(\rho_4,L_4).
\]

Therefore both coordinates agree separately, giving (10).

No modular-to-exact promotion is involved.

The same argument works from a small difference set.

---

## 5. Relation to ordinary exact-score relations

An exact score relation

\[
S_1+S_2=S_3+S_4
\]

only implies

\[
\rho_1+\rho_2-\rho_3-\rho_4
=
-Q(L_1+L_2-L_3-L_4).
\]

The residue side can be \(-Q,0,Q\), so the lift curvature can have a one-unit wrap.

The vector-energy conclusion (10) is stronger:

\[
\boxed{
\text{a }K^{3-o(1)}\text{-sized subfamily has zero residue wrap and zero lift curvature simultaneously.}
}
\]

This strengthening is obtained automatically from the small size of the entire lift-graph sumset, not by pigeonholing one modular carry inside each score relation.

---

## 6. Projection consequences

Because coordinate projections cannot increase a sumset,

\[
|\{\rho_C\}+\{\rho_C\}|
\le
|\Gamma+\Gamma|
\]

and

\[
|\{L_C\}+\{L_C\}|
\le
|\Gamma+\Gamma|.
\]

Thus both the canonical residue support and the literal integer-lift support are nonexpanding on the same strip, although either projection may have substantial multiplicity.

The important object is the joint graph \(\Gamma\), which retains the pairing between residue and lift.

---

## 7. Interface with the current P0

The integrator has two independent inverse inputs:

1. the all-level carry/score route can produce a near-linear exact-score set with subpower additive doubling and no exceptional reflection bucket;
2. the CP73 broad-shift route produces exponent-full low-doubling one-port label carriers in
   \[
   G_q=\mathbf F_q\times\mathbf F_q^\times.
   \]

The present checkpoint converts input 1 into the exact strip object actually needed by CP87:

\[
\boxed{
\text{low-doubling exact score set}
\Longrightarrow
\text{low-doubling canonical CRT lift graph }(\rho_C,L_C).
}
\tag{17}
\]

So a simultaneous terminal obstruction may now be formulated as:

> the same synchronized physical strip has a nonexpanding integer lift graph in \(\mathbf Z^2\) and a nonexpanding physical one-port label image in \(G_q\).

A successful closure must use the cubic pullback to show that this simultaneous nonexpansion forces a bounded-degree characteristic-zero carrier, or else one of the two images expands by a fixed power.

This checkpoint does **not** claim that arbitrary low-doubling subsets of the two ambient groups are incompatible. The physical one-port map and exact cubic record equations remain essential.

No global STATUS.md / HANDOFF.md edit is made.
