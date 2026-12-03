# C02 checkpoint — fixed-word rainbow cycles do not transport an absolute one-port label

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED operator-typing / holonomy no-go. Scalar eighth remains OPEN at a genuine cross-center same-target exact-lift elimination.

The rainbow multicarry branch has an even boundary cycle whose every edge lies in one fixed physical word-label cell

\[
g_*=(H_*,\nu_*)\in G_q,
\qquad
G_q=\mathbf F_q\times\mathbf F_q^\times,
\]

while the edge carries \(D_e\) are pairwise distinct and may have nonzero exact CRT holonomy

\[
\Omega=\sum_e \pm D_e=pq\,m,\qquad m\ne0.
\]

A tempting continuation is:

> fix one absolute one-port label on one edge and transport it around the cycle; perhaps the nonzero exact carry holonomy prevents it from closing.

That continuation is false without one further cross-center same-target theorem.

The cycle equations only imply a vertex-local **relative-ratio telescoping identity**. The identity contains no exact carry and no \(\Omega\). Fixing one absolute one-port label leaves one free group ratio at essentially every shared boundary vertex.

Therefore:

\[
\boxed{
\text{fixed word label + closed boundary cycle}
\not\Rightarrow
\text{absolute one-port transport}.
}
\]

To exploit \(m\ne0\), one must use the explicit physical formulas relating **two different center pairs evaluated on the same target chord**, together with their exact score/carry difference. The cycle alone supplies no connection.

---

## 1. Canonical bipartite indexing of the cycle

Write the \(2k\)-cycle as alternating left and right outer vertices

\[
S_0,U_0,S_1,U_1,\ldots,S_{k-1},U_{k-1},S_0.
\]

For each \(i\), let

- \(A_i\) be the center edge joining \(S_i\) to \(U_i\);
- \(B_i\) be the center edge joining \(S_{i+1}\) to \(U_i\),

with indices modulo \(k\).

The selected physical word on a center edge \(e\) and outer pair \((S,U)\) has label

\[
W_e(S,U)=\ell_e(S)\rho_e(U)\in G_q.
\]

Every cycle edge was selected from the same literal word cell, so

\[
\boxed{
\ell_{A_i}(S_i)\rho_{A_i}(U_i)=g_*
}
\tag{1}
\]

and

\[
\boxed{
\ell_{B_i}(S_{i+1})\rho_{B_i}(U_i)=g_*.
}
\tag{2}
\]

These are the complete group equations carried by the fixed word label.

---

## 2. Divide the two equations at each right vertex

Divide (1) by (2):

\[
\rho_{A_i}(U_i)\rho_{B_i}(U_i)^{-1}
=
\ell_{B_i}(S_{i+1})\ell_{A_i}(S_i)^{-1}.
\tag{3}
\]

Multiply (3) over all \(i\). Reindex the left factors by \(S_i\):

\[
\prod_i
\rho_{A_i}(U_i)\rho_{B_i}(U_i)^{-1}
=
\prod_i
\ell_{B_{i-1}}(S_i)\ell_{A_i}(S_i)^{-1}.
\tag{4}
\]

Equivalently,

\[
\boxed{
\prod_i
\Bigl[
\ell_{B_{i-1}}(S_i)\ell_{A_i}(S_i)^{-1}
\Bigr]
\,
\prod_i
\Bigl[
\rho_{B_i}(U_i)\rho_{A_i}(U_i)^{-1}
\Bigr]
=1.
}
\tag{5}
\]

This is the only cycle-level one-port ratio holonomy forced by (1)--(2).

It is exactly the fixed-word identity rewritten at the shared vertices.

---

## 3. The identity is independent of exact carries

No \(D_{A_i}\), \(D_{B_i}\), exact score, CRT lift, or carry jump occurs in (1)--(5).

Consequently (5) holds identically whether

\[
\Omega
=
\sum_i(D_{A_i}-D_{B_i})
\]

is zero or nonzero.

In particular,

\[
\boxed{
\Omega=pq\,m\ne0
}
\]

does not modify the group closure relation (5).

So there is no implication of the form

\[
\text{nonzero carry holonomy}
\Longrightarrow
\text{nontrivial word-label holonomy}.
\]

The two invariants live in different layers until an explicit physical cross-center formula couples them.

---

## 4. Fixing one absolute one-port label does not propagate

Suppose, for example, that we fix

\[
b_0:=\ell_{A_0}(S_0).
\]

Equation (1) then fixes

\[
\rho_{A_0}(U_0)=g_*b_0^{-1}.
\]

But the next edge through the same right vertex uses a **different center pair** \(B_0\):

\[
\ell_{B_0}(S_1)\rho_{B_0}(U_0)=g_*.
\]

There is no word-label equation relating

\[
\rho_{B_0}(U_0)
\]

to the already known

\[
\rho_{A_0}(U_0).
\]

Their quotient

\[
\boxed{
r_{U_0}
:=
\rho_{B_0}(U_0)\rho_{A_0}(U_0)^{-1}
}
\tag{6}
\]

is a new cross-center same-target ratio.

Choosing \(r_{U_0}\) determines the next left absolute label through (3), but at \(S_1\) another free ratio appears:

\[
\boxed{
r_{S_1}
:=
\ell_{B_0}(S_1)\ell_{A_1}(S_1)^{-1}.
}
\tag{7}
\]

Proceeding around the cycle produces one such local ratio at every shared vertex.

The only global constraint among them is (5).

Thus fixing one absolute label removes one group degree of freedom, but the cycle still has a positive-dimensional menu of absolute factorizations.

There is no canonical parallel transport.

---

## 5. Why root privacy does not repair this

Root privacy makes each shared boundary root belong to one unique physical outer record.

That is essential for identifying the same literal target record in the two adjacent edge equations.

But it does **not** identify the two center-dependent one-port maps

\[
\rho_{A_i}(\,\cdot\,),
\qquad
\rho_{B_i}(\,\cdot\,),
\]

or

\[
\ell_{B_{i-1}}(\,\cdot\,),
\qquad
\ell_{A_i}(\,\cdot\,).
\]

Their ratio at the common target is precisely the missing physical observable.

So root privacy turns (6)--(7) into genuine same-target cross-center quantities; it does not make them equal to \(1\).

---

## 6. Correct use of nonzero exact holonomy

The nonzero-holonomy branch remains valuable because each local ratio in (6)--(7) has an explicit bounded-degree rational formula in:

- the two adjacent center source chords;
- the one shared literal target chord.

At the same time the adjacent centers have exact score/carry data, and around the cycle

\[
\sum_i(D_{A_i}-D_{B_i})=pq\,m\ne0.
\tag{8}
\]

Therefore the legal next elimination object is not a transported absolute label. It is the **joint incidence variety**

\[
\boxed{
\begin{cases}
\text{same-target cross-center one-port ratio equations at every shared vertex},\\
\text{fixed exact level }h,\\
\text{fixed native shift / p-row provenance},\\
\text{nonzero exact carry holonomy }pq\,m.
\end{cases}
}
\tag{9}
\]

A successful theorem must show that a power-rich family of such bounded cycles either

1. lies on a bounded-degree characteristic-zero exact carrier;
2. forces a strict strip-incidence expansion;
3. or has only subpower physical realizations.

Once a one-dimensional exact carrier is extracted, the existing cross-prime / Bombieri--Pila payments apply.

---

## 7. Relation to CP87

C04 CP87 proves that for one pair of centers and one group shift, the ambient translated one-port correspondence is generically two-dimensional.

The present cycle no-go is the compatible multi-edge statement:

> merely gluing several such translated correspondences along shared physical targets does not create an absolute connection, because the center changes at every edge.

The possible gain must come from the **exact-lift constraints shared across the glued system**, not from the abstract group equations.

Thus the nonzero rainbow branch should now be attacked as a synchronized strip-incidence/elimination problem, not a holonomy-phase problem.

No global STATUS.md / HANDOFF.md edit is made.
