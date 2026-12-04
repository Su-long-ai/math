# Integrator checkpoint — CRT heavy-strip pair atoms are native covariance states and the additive gamma is the all-delta row-difference frequency

**Branch:** research/main-three-record-primitive-determinant-20261204  
**Date:** 2026-12-04  
**Status:** PROVED state-space and additive-frequency identification. The unrestricted scalar eighth remains **OPEN**.

This note reconciles the canonical CRT heavy strip with the C01 root-scale all-\(\delta\) operator.

The useful correction is stronger than saying the two constructions are "compatible":

\[
\boxed{
\text{an ordered pair of distinct heavy-strip leaves is already a genuine
q-native covariance state.}
}
\]

Moreover the heavy-strip additive coordinate
\[
\tau=C(R_k)-C(R_j)
\]
is, up to the fixed orientation sign, exactly the difference of the two
q-row labels. Hence the Fourier variable \(\gamma\) in the heavy-strip
joint Parseval lower is the same additive cross-row frequency that enters
the C01 full-frequency Gram.

So the remaining placement problem does **not** need a new state-space lift
or a new additive Fourier coordinate. It is the still-unperformed shared
potential-frequency \((r,s)\) Gram on this already-correct covariance state.

## 1. One heavy-strip leaf is a genuine q-conditional state

Fix the canonical CRT array at one typical prime pair \((p,q)\), and fix
two distinct \(p\)-rows \(i,i'\).

For every occupied common \(q\)-column \(j\), the physical leaf is
\[
R_j=(U_{ij},U_{i'j}),
\tag{1}
\]
where \(U_{ij}\) and \(U_{i'j}\) are the actual binary pairs in the two
cells.

Let their exact integer scores be
\[
s_{ij},\qquad s_{i'j}.
\]
The vertical level is
\[
h_j=s_{ij}-s_{i'j}.
\tag{2}
\]

Because both cells lie in the same \(q\)-column,
\[
q\mid h_j.
\tag{3}
\]
Thus modulo \(q\) the two physical binary pairs have the same score row.
The column matching makes their four roots distinct. Therefore \(R_j\) is
exactly one clean four-root q-native conditional state of the type used by
C01.

On a heavy bucket,
\[
h_j=h\ne0
\]
as an exact integer for every retained \(j\).

## 2. Root-private thinning makes every ordered leaf pair a clean covariance state

The corrected heavy-strip inverse extracts a root-private subbook
\[
\mathcal B=\{R_1,\ldots,R_K\}
\]
in which distinct leaves have disjoint physical roots.

Hence for \(j\ne k\),
\[
s_{jk}:=(R_j,R_k)
\tag{4}
\]
is an ordered pair of

- same exact level-\(h\) q-native conditional states;
- distinct q-rows;
- endpoint-disjoint four-root records.

This is precisely the clean covariance-state sector used by the root-scale
all-\(\delta\) theorem.

No two-port walk, cycle prefix, copied edge, or auxiliary state has to be
created before the all-\(\delta\) operator can act on (4).

## 3. The q-row coordinate is the CRT column coordinate

For each vertical record \(R_j\), the genuine q-native three-code has
coordinates
\[
(C_j,A_j,B_j).
\]

The dual-prime transpose theorem proves
\[
\boxed{
C_j=j
}
\tag{5}
\]
up to the fixed global orientation/lift convention, because the two binary
pairs defining \(R_j\) occupy q-column \(j\).

Consequently for the ordered covariance state (4),
\[
\boxed{
\tau_{jk}
=
C_k-C_j
=
k-j
}
\tag{6}
\]
in the chosen q-row coordinates.

Thus \(\tau\) is not an auxiliary difference code layered on top of the
covariance state. It is literally its q-row difference.

## 4. Identification with the all-delta row difference

In the C01 full-frequency Gram, an input conditional state lies in a row
\(g\) and an output/covariance partner lies in a row
\[
g-\delta.
\]
Therefore the physical cross-row parameter is
\[
\delta=g-(g-\delta).
\]

On the CRT-transposed q-native system the row of \(R_j\) is \(C_j\).
Hence for \(s_{jk}=(R_j,R_k)\),
\[
\boxed{
\delta_{jk}
=
C_j-C_k
=
-\tau_{jk},
}
\tag{7}
\]
with the sign depending only on the fixed ordered-pair convention.

The heavy-strip Fourier phase
\[
e_q(\gamma\tau_{jk})
\tag{8}
\]
is therefore exactly the all-\(\delta\) cross-row Fourier phase after the
harmless deterministic reindexing
\[
\gamma\mapsto-\gamma.
\]

There is no second additive projector and no field-size normalization to pay.

## 5. What the newest heavy-strip lower already places

The canonical heavy-strip signed refinement uses
\[
e_q(\gamma\tau_{jk}+\xi H_{jk})
\chi(c_{jk})
\eta(\mathcal S_\Lambda(s_{jk})).
\tag{9}
\]

By (4)--(8), this is a coefficient on the genuine covariance-state space,
and its \(\gamma\)-coordinate is already the physical cross-row frequency
used by the full-frequency C01 construction.

The remaining factors

- relative graph voltage \(H\);
- native multiplicative product \(c\);
- exact secant Haar;

are lawful unit-modulus decorations / Hilbert coordinates on the same
state, by the existing spectral and secant-Haar placement theorems.

Thus the lower is no longer missing either

1. the physical covariance state; or
2. the additive row-difference Fourier coordinate.

## 6. The actual remaining full-frequency coordinates

The C01 all-\(\delta\) degree theorem becomes strong only after the complete
shared
\[
(\gamma,r,s)
\]
Gram is taken.

The \(\gamma\) part is now present by (7)--(9).

What is **not** supplied by the heavy-strip joint Parseval theorem is the
shared pair of potential frequencies \(r,s\) whose orthogonality enforces
\[
\Phi(U_0)=\lambda\Phi(V_1),
\qquad
\Phi(U_1)=\lambda^{-1}\Phi(V_0),
\tag{10}
\]
and, together with \(\gamma\), the exact all-\(\delta\) relations
\[
T(U_0)=T(V_0)=T(U_1)=T(V_1),
\tag{11}
\]
\[
\Phi(U_1)\Phi(V_1)=\Phi(U_0)\Phi(V_0).
\tag{12}
\]

Therefore the placement frontier has reduced to:

\[
\boxed{
\text{heavy-strip covariance source with genuine }\gamma
\longrightarrow
\text{shared }(r,s)\text{ potential Gram before positive collapse}.
}
\tag{13}
\]

## 7. Why the old native-gamma gauge no-go is not contradicted

The older two-port wedge theorem shows that after a centerwise Cauchy,
the native additive phase becomes an outer-pair gauge and loses center
sensitivity.

That statement remains correct.

The present identification occurs **before** that wedge:
the ordered heavy-strip pair itself is already the covariance state, and
\(\gamma\) records its row difference directly.

Thus the correct proof order is to keep (9) on covariance states and try to
apply the shared potential Gram there. Sending the source back through the
legacy centerwise wedge would recreate the gauge cancellation and is
unnecessary.

## 8. Consequence

The current canonical heavy-strip route has now closed the following
interfaces:

- CRT leaf \(\leftrightarrow\) genuine q-native conditional state;
- ordered leaf pair \(\leftrightarrow\) clean covariance state;
- \(\tau\leftrightarrow-\delta\) row difference;
- heavy-strip \(\gamma\leftrightarrow\) C01 additive row frequency;
- q-native nonprincipal and secant-Haar decorations on the same atoms.

The only full-frequency placement coordinate still missing is the genuine
shared potential-frequency pair \((r,s)\).

A useful next theorem must therefore either

1. refine the heavy-strip covariance lower by the actual \((r,s)\) Gram
   without losing the pair-\(\ell^2\) scale; or
2. prove that failure of such a refinement forces a bounded-degree
   potential/score carrier already paid by the exact-carrier ledger.

No new covariance-state construction or additive frequency is needed.
