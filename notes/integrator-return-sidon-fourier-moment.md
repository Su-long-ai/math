# Integrator checkpoint — exact nontrivial-frequency fourth moment on a return-Sidon theta

**Status: PROVED finite-field Fourier lemma on the C01 return-Sidon subtheta; operator placement remains OPEN.**

C01's fixed-order return-Sidon checkpoint produces a common-boundary subtheta whose order-\(m\) arm coefficients
\[
A=\{a_i\}\subset\mathbf F_p
\]
have the directed-difference Sidon property:
\[
a_j-a_i=a_\ell-a_k,\quad i\ne j,\ k\ne\ell
\Longrightarrow
(i,j)=(k,\ell).
\tag{1}
\]

Equivalently, every nontrivial additive parallelogram in \(A\) is one of the two trivial pairings.

This immediately gives the exact Fourier fourth-moment estimate needed by any legitimate additive spectral insertion of the return coordinate.

## 1. Weighted Sidon fourth moment

Let \(c_a\in\mathbf C\) be arbitrary coefficients on \(A\), and define
\[
F(\xi)=\sum_{a\in A}c_a e_p(\xi a).
\tag{2}
\]

Finite-field orthogonality gives
\[
\frac1p\sum_{\xi\in\mathbf F_p}|F(\xi)|^4
=
\sum_{a+b=c+d}
c_ac_b\overline{c_cc_d}.
\tag{3}
\]

By (1), every solution of
\[
a+b=c+d
\]
is trivial:
\[
(a,b)=(c,d)
\quad\text{or}\quad
(a,b)=(d,c).
\]

Therefore
\[
\boxed{
\frac1p\sum_{\xi}|F(\xi)|^4
=
2\left(\sum_a|c_a|^2\right)^2
-
\sum_a|c_a|^4
\le
2\left(\sum_a|c_a|^2\right)^2.
}
\tag{4}
\]

This is exact and allows arbitrary unequal physical coefficients.

## 2. Nontrivial frequencies

The zero frequency contributes
\[
\frac1p\left|\sum_ac_a\right|^4.
\tag{5}
\]

Hence
\[
\boxed{
\frac1p\sum_{\xi\ne0}|F(\xi)|^4
\le
2\left(\sum_a|c_a|^2\right)^2.
}
\tag{6}
\]

No support-cardinality factor appears.

Thus once the trivial frequency is split off, a return-Sidon support has precisely the desired fourth-moment behaviour.

This matches C04's current spectral frontier:
- the joint trivial frequency is already paid separately;
- the missing term is only the nontrivial same-frequency contribution.

## 3. Physical return interpretation

For two arms \(i,j\) in the C01/C08 theta,
\[
R_{ij}=F_i^{-1}\circ F_j
\]
has first nonzero return order \(m\) and coefficient
\[
\Delta_{ij}=a_j-a_i.
\tag{7}
\]

The Sidon property says the physical two-arm cycles have multiplicity \(O(1)\) in every nonzero \(\Delta\)-colour.

Equation (6) is stronger than a fixed-\(\Delta\) fibre statement: it controls the entire nontrivial additive spectrum of this return coordinate at once.

## 4. What this does and does not close

If the current native two-port spectral operator already contains the additive character
\[
e_p(\xi\Delta_{ij})
\]
or an algebraically equivalent existing physical frequency, then (6) immediately removes the remaining \(p\)-scale same-frequency loss on this theta branch.

However one must **not** introduce a new Fourier projector in \(\Delta\) and count its \(1/p\) normalization as a saving. The return coefficient must be shown to be:
- an existing physical additive frequency;
- or a deterministic function of an already-retained spectral label with bounded fibres;
- or inserted through an exact unitary change of variables.

Until that placement is proved, (6) is a ready-made analytic endpoint, not a scalar-eighth closure.

## 5. Exact successor

The live branch-B question is now purely an operator-identification problem:

> identify the order-\(m\) return coefficient \(\Delta\) with the current nontrivial C04/C07 additive spectral coordinate, or prove a bounded-multiplicity algebraic transfer between them.

If such a transfer exists, no additional additive-energy theorem is needed on the theta branch.

If no such transfer exists, \(\Delta\) remains only a deterministic conflict colour and cannot supply a new projector.

This should be checked before any further return-fibre or additive-energy work.
