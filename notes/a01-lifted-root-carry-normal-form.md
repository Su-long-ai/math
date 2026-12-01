# A01 — exact p-adic lifted-root normal form for the final carry cell

Status: **PROVED exact reduction.**  The normalized zero-mode theorem remains
OPEN.

This note makes the surviving \((G,p,k)\) quotient-lift information completely
explicit at the root level.

Fix one genuine first prime \(p\) and use the standard representatives
\[
0\le \rho_x<p,
\qquad
\rho_x\equiv P(x)\pmod p.
\]
Define the exact first quotient digit
\[
\boxed{
L_x=\frac{P(x)-\rho_x}{p}\in\mathbf Z.
}
\tag{1}
\]

## 1. One chord = horizontal residue difference + a vertex-label difference

For an oriented chord \(c=(x,y)\), let its score row be the standard residue
\[
G(c)\in\{0,\ldots,p-1\},
\qquad
G(c)\equiv P(x)-P(y)\pmod p.
\]
There is a unique borrow bit
\[
\epsilon(c)\in\{-1,0\}
\]
such that
\[
\boxed{
\rho_x-\rho_y=G(c)+p\epsilon(c).
}
\tag{2}
\]

Write the exact chord score as
\[
P(x)-P(y)=G(c)+p\,k(c).
\]
Using (1)--(2),
\[
\boxed{
k(c)=L_x-L_y+\epsilon(c).
}
\tag{3}
\]

Thus the hard quotient lift is not an independent chord label: it is a
difference of the \(n\) common vertex labels \(L_x\), plus one binary borrow.

This is the multirow physical provenance absent from the abstract A08
two-point-row model.

## 2. Same row + fixed exact carry = one shifted parallelogram in the lifted root plane

Take two chords in the same row,
\[
c_1=(x,y),\qquad c_2=(z,w),
\qquad
G(c_1)=G(c_2)=G.
\]
Suppose their exact score difference is the fixed nonzero carry
\[
t=P(x)-P(y)-P(z)+P(w)=pK.
\tag{4}
\]
Put
\[
\eta
=
\epsilon(c_1)-\epsilon(c_2)
\in\{-1,0,1\}.
\tag{5}
\]

Subtracting (2) for the two chords gives the exact integer identity
\[
\boxed{
\rho_x+\rho_w-\rho_y-\rho_z
=
p\eta.
}
\tag{6}
\]
Subtracting (3) gives
\[
\boxed{
L_x+L_w-L_y-L_z
=
K-\eta.
}
\tag{7}
\]

Define the lifted root point
\[
\boxed{
V_p(x)=(\rho_x,L_x)\in\mathbf Z^2.
}
\tag{8}
\]
Then every record in the exact cell \((p,t)\) satisfies
\[
\boxed{
V_p(x)+V_p(w)-V_p(y)-V_p(z)
=
(p\eta,K-\eta),
\qquad
\eta\in\{-1,0,1\}.
}
\tag{9}
\]

The row color remains visible:
\[
\boxed{
G=\rho_x-\rho_y-p\epsilon(c_1)
=\rho_z-\rho_w-p\epsilon(c_2).
}
\tag{10}
\]

So the final common-carry problem is a shifted additive-quadruple problem on
the \(n\) common lifted root vertices, with the first coordinate difference
retained as a color.

## 3. A bad cell has one common lifted shift on superlinearly many colors

Use the latest A01 bad-cell theorem.  On a maximal excess band there is one
genuine \((p,t)\) and one tiny row scale \(R\) with
\[
|G_{p,t,R}|
\ge
n^{1+\delta/2-o(1)},
\qquad
R\le n^{\delta/4+o(1)}.
\tag{11}
\]

Choose one actual \(t\)-record in every active row.  Its borrow difference
\(\eta\) takes only three values.  By pigeonhole, there is one
\[
\eta_\ast\in\{-1,0,1\}
\]
and a subfamily of distinct rows of size
\[
\boxed{
n^{1+\delta/2-o(1)}
}
\tag{12}
\]
(up to the harmless factor \(3\)) such that every selected record satisfies
the **same exact lifted shift**
\[
\boxed{
V_p(x)+V_p(w)-V_p(y)-V_p(z)
=
(p\eta_\ast,K-\eta_\ast).
}
\tag{13}
\]

In particular the abstract active-row obstruction can be sharpened to:

> superlinearly many distinct horizontal difference colors of one
> \(n\)-point lifted-root set participate in the same nonzero translated
> additive quadruple equation.

## 4. Why eliminating the lift returns the known group exception

The linear map
\[
\Lambda_p(\rho,L)=\rho+pL
\]
satisfies
\[
\Lambda_p(V_p(x))=P(x).
\]
Applying it to (9) gives exactly
\[
P(x)+P(w)-P(y)-P(z)=pK=t.
\]
Thus forgetting either coordinate of \(V_p\), or eliminating the lift
variables algebraically, returns the additive-group carry hypersurface
identified by A09's Elekes--Szabó audit.

The useful information is not the eliminated equation.  It is the
simultaneous package:

- \(V_p(x)\) comes from the same \(n\) physical roots;
- the first coordinate is the genuine \(P(x)\bmod p\);
- the second is the exact quotient lift;
- \(n^{1+\delta/2-o(1)}\) **distinct horizontal difference colors** realize
  one common shifted parallelogram vector.

## 5. Relation to the normalized row energy

For one row \(G\), let
\[
\mathcal K_G
=
\{k(c):c\in\mathcal R_G\}
\]
with the actual chord multiplicities retained.  Equation (3) gives
\[
C_G(pK)
=
\sum_k m_G(k)m_G(k-K).
\tag{14}
\]
Hence
\[
\boxed{
W_p(pK)
=
\frac1{n^2}
\sum_G
\frac1{N_G}
\sum_k m_G(k)m_G(k-K).
}
\tag{15}
\]

This is the exact quotient-lift autocorrelation form of the final A01
endpoint.

The bad-cell self-bootstrap further allows
\[
N_G\le n^{\delta/4+o(1)}
\]
on the relevant row layer.

## 6. Smallest viable arithmetic theorem

A theorem which only sees the eliminated cubic equation cannot help.
A theorem which only sees the finite-field rows also cannot distinguish
\(K\).

The arithmetic successor must control shifted parallelograms of the actual
lifted-root graph
\[
\boxed{
\mathcal V_p
=
\left\{
\left(
P(x)\bmod p,\,
\frac{P(x)-(P(x)\bmod p)}p
\right):
x\in A
\right\}.
}
\tag{16}
\]

At the exact required scale it should exploit that more than
\(n^{1+\delta/2}\) distinct horizontal difference colors share one vector
shift, not merely bound the total number of additive quadruples.

This is the precise input to test against determinant-method or
finite-valuation-ring incidence theorems.
