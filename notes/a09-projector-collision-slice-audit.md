# A09 — projector/Fourier-complexity bounds control the wrong global energy scale

Status: **REJECTED external candidate with exact directional-slice deficit.**

Source audited: Gupta--Ferguson--Iosevich--Iosevich--Tian--Song,
*Additive energy and Fourier complexity of graphs* (2026).

The paper is unusually close in formal language to A01: it studies additive
edge energy and fourth-order Fourier complexity of orthogonal projectors,
including rigidity/stability of near-extremal projectors.  Nevertheless its
global collision invariant is too coarse for the live zero mode.

## 1. Put the first \(p\)-adic digit into a row-normalized matrix

Fix one genuine first prime \(p\).  Let
\[
n_{g,j}
=
\#\{c:\ g(c)=g,\ k(c)\equiv j\pmod p\},
\qquad
N_g=\sum_jn_{g,j}.
\]
Define the row-normalized matrix
\[
\boxed{
B_{g,j}=\frac{n_{g,j}}{\sqrt{N_g}}.
}
\tag{1}
\]

Then the first-digit carry autocorrelation is
\[
A(\kappa)
=
\sum_{g,j}B_{g,j}\overline{B_{g,j+\kappa}},
\tag{2}
\]
and the normalized first-digit zero-mode energy is
\[
\boxed{
\mathcal E_{\rm hor}
=
\frac1{n^4}
\sum_{\kappa\in\mathbf F_p}|A(\kappa)|^2.
}
\tag{3}
\]

Crucially, (3) uses only differences
\[
(\Delta g,\Delta j)=(0,\kappa).
\]
It is one **directional slice** of the full additive energy of \(B\) on
\(\mathbf F_p^2\).

## 2. The graph/projector theorem controls full two-dimensional energy

The 2026 paper proves, for a rank-\(m\) orthogonal projector \(\Pi\),
\[
m\le D_4(\Pi)\le {\rm FR}(\Pi)^2,
\]
with equality characterization and stability at the lower endpoint
\(D_4(\Pi)=m\).  The same Fourier/graph mechanism bounds the full collision
energy obtained after summing over **all** displacement vectors.

For a general matrix \(B\), the corresponding standard spectral estimate is
of the form
\[
E_+(B)
\lesssim
p^2\,{\rm tr}\!\left((BB^\ast)^2\right),
\tag{4}
\]
where \(E_+(B)\) sums every
\[
(\Delta g,\Delta j)\in\mathbf F_p^2.
\]

Since
\[
\mathcal E_{\rm hor}
\le
\frac{E_+(B)}{n^4},
\tag{5}
\]
one may ask whether even the ideal projector situation could reach the
required scale.

## 3. Best-case row orthogonality is still enormously too weak

Grant the strongest possible favorable case:
\[
BB^\ast=I_m
\]
on \(m\) active rows.  Then
\[
{\rm tr}((BB^\ast)^2)=m.
\]
Using
\[
p\asymp n^2,
\]
(4)--(5) give only
\[
\boxed{
\mathcal E_{\rm hor}
\lesssim
\frac{p^2m}{n^4}
\asymp m.
}
\tag{6}
\]

But one bad A01 cell already has
\[
m\ge n^{1+\delta/2-o(1)}
\]
active tiny rows, while the desired per-prime zero-mode scale is
\[
\boxed{n^{-1+o(1)}.}
\tag{7}
\]

Thus the full-energy theorem is short by at least
\[
m\,n
\ge n^{2+\delta/2-o(1)}.
\]
The issue is not a constant or logarithmic loss: summing the unused
\(\Delta g\ne0\) directions destroys the entire endpoint scale.

## 4. Near-circulant projector stability does not trigger

The paper's stability theorem says that a rank-\(m\) projector with
\[
D_4(\Pi)\le(1+\eta)m
\]
is close in Frobenius norm to a circulant rank-\(m\) projector.

This is a sharp and useful inverse theorem near the **global** lower
extremum of \(D_4\).

The A01 obstruction is different.  It asks whether a single directional
slice
\[
\Delta g=0
\]
can be anomalously large while the rest of the Fourier collision mass remains
generic.  A large horizontal slice does not force
\[
D_4(\Pi)\approx m
\]
or any other global near-extremality condition.

Indeed A08's abstract two-point-row model already demonstrates that one
distinguished exact carry can be highly coherent while all pairwise
mutual-Sidon information remains optimal.  So there is no generic implication
from a bad slice to the projector stability regime.

## 5. Consequence for the external search

The 2026 graph/projector theorem does **not** reduce the current residual.

It does, however, clarify the exact missing type of theorem.  A useful
Fourier-complexity result must control a **conditional/directional fourth
energy**
\[
\sum_{\kappa}
\left|
\sum_{g,j}B_{g,j}\overline{B_{g,j+\kappa}}
\right|^2
\]
without first summing the orthogonal \(\Delta g\ne0\) directions.

Equivalently, we need a fibrewise projector theorem for the conditional
expectation onto score rows, not a full-graph additive-energy theorem.

## 6. Direct candidate class to audit next

Search only for results of the following forms:

1. directional or fibrewise additive energy;
2. conditional additive energy for a bipartite/fibred graph;
3. relative Fourier complexity of a conditional expectation;
4. matrix-valued Bessel inequalities that preserve one distinguished
   displacement coordinate.

A result whose first step replaces the horizontal slice by full
\(\mathbf F_p^2\) energy is automatically too weak by the calculation above.
