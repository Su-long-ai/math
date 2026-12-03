# C01 checkpoint 28 — the two exceptional lanes of the generic Mellin-\(J\) fibre are endpoint-mass paid

**Status: PROVED exceptional-lane payment at the normalized target scale. Scalar eighth remains OPEN only through the generic operator integration.**  
Branch: research/c01-global-endpoint-sum  
Issue: #22

Checkpoint 27 reduces the generic gamma-zero shared-frequency problem to a
subpower Mellin-to-\(J\) copy operator, but removes two explicit compressed
endpoint resonances from the Bézout argument:

1. the pair-potential resonance
   \[
   Q(V_0)=\pm Q(V_1);
   \]
2. the double-zero pair-score resonance
   \[
   T(V_0)=T(V_1)=0.
   \]

Both are already paid by the true rank-one endpoint mass.

## 1. Endpoint normalization

Use the normalized root coefficients
\[
w_x=u_x/\sqrt n,\qquad |u_x|\le1,\qquad \sum_x|w_x|^2\le1.
\]
For an ordered pair \(V_0=(a,b)\), put
\[
B(V_0)=w_aw_b.
\]
For a compressed alternate inner endpoint
\[
V=(V_0,V_1),
\]
its physical rank-one coefficient is
\[
B(V_0)B(V_1).
\]

Hence pointwise
\[
\boxed{
|B(V_0)B(V_1)|^2\le n^{-4}.
}
\tag{1}
\]

Any original reciprocal row factor
\[
1/(N_gN_h)\le1
\]
and every endpoint-disjoint/generic deletion only decreases the positive
endpoint mass below.

## 2. The \(Q(V_0)=\pm Q(V_1)\) resonance

After depressing the cubic, the pair potential is a nonzero scalar
multiple of
\[
Q(a,b)=a^2+b^2\pmod p.
\]

For one prescribed residue \(q\), let
\[
m(q)=\#\{(a,b)\in A^2:Q(a,b)=q\}.
\]
Fixing \(a\), the equation
\[
b^2=q-a^2
\]
has at most two residue solutions. On the first-prime root core each
residue has only \(M^{o(1)}\) physical lifts, so
\[
\boxed{
m(q)\le M^{o(1)}n.
}
\tag{2}
\]
Also
\[
\sum_qm(q)=n^2.
\]

Therefore
\[
\sum_qm(q)^2
\le
(\max_qm(q))\sum_qm(q)
\le
M^{o(1)}n^3.
\tag{3}
\]
The same estimate holds for
\[
Q(V_1)=-Q(V_0)
\]
after replacing \(q\) by \(-q\).

Thus the total number of compressed pair-pair endpoints in the resonant
set is
\[
\boxed{
\#\{V:Q(V_0)=\pm Q(V_1)\}
\le
M^{o(1)}n^3.
}
\tag{4}
\]

Using (1),
\[
\boxed{
\sum_{V:\,Q(V_0)=\pm Q(V_1)}
|B(V_0)B(V_1)|^2
\le
M^{o(1)}n^{-1}.
}
\tag{5}
\]

This is exactly the normalized C01 target scale before any additional row
weight is used.

## 3. The double-zero pair-score resonance

Let
\[
T(a,b)=P(a)+P(b)\pmod p.
\]
On the injective first-prime root core, fixing \(a\) and the equation
\[
T(a,b)=0
\]
determines the residue \(P(b)=-P(a)\), hence at most \(M^{o(1)}\)
physical choices of \(b\).

Therefore
\[
\boxed{
\#\{V_0\in A^2:T(V_0)=0\}
\le
M^{o(1)}n.
}
\tag{6}
\]

The compressed double-zero set satisfies
\[
\boxed{
\#\{V=(V_0,V_1):T(V_0)=T(V_1)=0\}
\le
M^{o(1)}n^2.
}
\tag{7}
\]

Consequently
\[
\boxed{
\sum_{V:\,T(V_0)=T(V_1)=0}
|B(V_0)B(V_1)|^2
\le
M^{o(1)}n^{-2}.
}
\tag{8}
\]

The additional condition from the generic joint-fibre theorem that only one
residue class of \(J\bmod p\) is compatible with \(X=Y=0\) only thins this
set.

Thus the point where the Mellin scaling ceases to be determined is already
one full power below the required target.

## 4. Stability under physical refinements

Equations (5) and (8) remain valid after:
- restoring the original \(1/(N_gN_h)\);
- retaining exact nonzero carry;
- imposing B09/A02 phase/code labels;
- restricting to endpoint-disjoint atoms;
- dyadically localizing the original score rows;
- taking any subset of the physical support.

No crossed-row population estimate is used.

## 5. Impact

Both exceptional lanes removed from the generic Mellin-\(J\) copy theorem
are now paid at or below
\[
n^{-1+o(1)}
\]
in normalized endpoint mass.

Therefore they do not need a separate Mellin-scaling argument.

The only remaining task in this route is the **generic operator identity**
from checkpoint 27:
\[
\mathcal G_{\gamma=0}^{\rm gen}
\stackrel{?}{=}
\mathcal I^\ast
\left(\bigoplus_JK_J\right)
\mathcal I
\]
with the true physical coefficient and row normalization.

No global STATUS.md or HANDOFF.md edit is made.
