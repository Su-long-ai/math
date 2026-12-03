# C01 checkpoint 03 — fixed-level reverse fibres are subpower; only weighted t-aggregation remains

**Status: PROVED refinement of the reverse-degree target. Scalar eighth remains OPEN.**

Use the checkpoint-11 alternate matching
\[
T(U_0)-T(V_0)=t,\qquad T(U_1)-T(V_1)=-t.
\]
Here \(U=(U_0,U_1)\) is the alternate outer endpoint and \(V=(V_0,V_1)\) the alternate inner endpoint.

## 1. Fixed inner endpoint and fixed exact level

Fix \(V_0,V_1\) and an exact nonzero \(t\). Then
\[
T(U_0)=T(V_0)+t,\qquad
T(U_1)=T(V_1)-t.
\]
The positive cubic two-sum fibre theorem used already in B09 checkpoint 11 gives
\[
\#\{U_i\in A^2:T(U_i)=c\}=M^{o(1)}
\]
uniformly in the exact pair-score \(c\). Therefore
\[
\boxed{
\#\{(U_0,U_1):T(U_0)-T(V_0)=t,\ T(U_1)-T(V_1)=-t\}
=M^{o(1)}.
}
\tag{1}
\]
All B09 phase, A02 code, lift, endpoint-disjointness and row conditions only thin this fibre. Since \(1/(N_gN_h)\le1\), the same fixed-\(t\) reverse weighted degree is \(M^{o(1)}\).

Thus there is no reverse-codegree problem at one exact level.

## 2. Where the missing factor actually sits

The A01 target is a sum of squares over exact levels:
\[
\sum_{p,t}W_p(t)^2.
\]
For a fixed outer anchor, keeping \(t\) as a Hilbert coordinate is harmless and the one-anchor prime-color large sieve gives the desired row-side factor \(n^{1+o(1)}\).

But when the outer anchor is summed coherently through the B09/A04 bilinear form, the **same inner endpoint \(V\)** may be connected to different outer endpoints at many different exact levels \(t\). Equation (1) only says each individual \(t\)-slice has subpower reverse degree. It does not bound
\[
\boxed{
D(V)
=
\sum_t
\sum_{U:\,T(U_0)-T(V_0)=t\atop T(U_1)-T(V_1)=-t}
\frac{\mathbf 1_{\rm live}(U,V,t)}
{N_{g(U,V)}N_{h(U,V)}}.
}
\tag{2}
\]

Without the row weights, \(t\) can range over as many as \(n^{2+o(1)}\) pair-score differences, so summing the fixed-level bound trivially loses the two powers that checkpoint 11 could not recover.

Therefore the precise C01 residual is now:

> prove \(D(V)\le M^{o(1)}\) (or an operator-equivalent dyadic average) using the original reciprocal row populations.

This is a **weighted exact-level aggregation theorem**, not a phase-slice theorem and not a fixed-level codegree theorem.

## 3. Why A02's eight-fibre theorem is not enough

A02 proves bounded fibres after fixing an outer pair and a transition code. That controls multiplicity inside one exact transition geometry. Equation (1) gives the reverse analogue once \(t\) is fixed. Neither controls the number of different exact \(t\)'s incident to one inner endpoint after the outer anchor varies.

So the remaining saving must use at least one of:
1. the reciprocal row weights \(1/(N_gN_h)\);
2. a restriction on how many different row pairs can hit one fixed inner endpoint across exact levels;
3. cancellation/orthogonality across the \(t\)-family before absolute values.

## 4. Immediate successor

Dyadically decompose the original rows by
\[
N_g\asymp G,\qquad N_h\asymp H.
\]
On one \((G,H)\) block, (2) becomes
\[
D_{G,H}(V)
\asymp
\frac{\#\{(U,t):U\leftrightarrow V,\ N_g\asymp G,\ N_h\asymp H\}}{GH}.
\]
A01 already pays \(G\) or \(H\ge n^{1-o(1)}\). Hence only \(2\le G,H<n^{1-o(1)}\) need treatment.

The next falsifiable target is
\[
\#\{(U,t):U\leftrightarrow V,\ N_g\asymp G,\ N_h\asymp H\}
\ll M^{o(1)}GH
\tag{3}
\]
uniformly on the generic endpoint-disjoint branch, or an averaged substitute strong enough for Schur. A growing violation of (3) would be the exact countermodel C01 needs to hand to C04/C06.

No closure is claimed.
