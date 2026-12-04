# Integrator checkpoint — CRT heavy-strip pair atoms are native covariance states and their additive mode is the full-frequency three-code C mode

**Branch:** research/main-three-record-primitive-determinant-20261204  
**Date:** 2026-12-04  
**Status:** CORRECTED and PROVED state-space / additive-frequency identification. The unrestricted scalar eighth remains **OPEN**.

This note reconciles the canonical CRT heavy strip with the C01 root-scale all-\(\delta\) operator.

The precise statement is:

\[
\boxed{
\text{an ordered pair of distinct heavy-strip leaves is already a genuine
q-native covariance state,}
}
\]

and the heavy-strip additive coordinate

\[
\tau=C(R_k)-C(R_j)
\]

is exactly the difference of the genuine A01/C01 three-code \(C\)-coordinates. Therefore the Fourier variable \(\gamma\) in the heavy-strip joint Parseval lower is the **same additive \(\gamma\)** used in the C01 full-frequency transform.

Important correction: \(C\) is **not** the C01 original-row label, and
\(\tau\) is **not** the row difference \(\delta=g-h\).  The all-\(\delta\)
theorem still unions over the separate physical row difference \(\delta\).
The identification below is through the complete three-code \(C\)-phase.

So the remaining placement problem does not need a new covariance-state lift
or a new additive three-code Fourier coordinate. It is the still-unperformed
shared potential-frequency \((r,s)\) Gram on this already-correct covariance
state.

## 1. One heavy-strip leaf is a genuine q-conditional state

Fix the canonical CRT array at one typical prime pair \((p,q)\), and fix
two distinct \(p\)-rows \(i,i'\).

For every occupied common \(q\)-column \(j\), the physical leaf is

\[
R_j=(U_{ij},U_{i'j}),
\tag{1}
\]

where \(U_{ij}\) and \(U_{i'j}\) are the actual binary pairs in the two
cells. Let their exact integer scores be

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

Thus modulo \(q\) the two physical binary pairs lie in the same score row.
The column matching makes their four roots distinct. Therefore \(R_j\) is
one clean four-root q-native conditional state of the type used by C01.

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
- distinct q-native three-code points;
- endpoint-disjoint four-root records.

This is exactly the clean covariance-state type used by the q-native
A01/C01 difference-state and root-scale all-\(\delta\) analysis.

No two-port walk, copied edge, or cycle-prefix lift is needed merely to put
(4) in the correct physical state space.

## 3. The heavy-strip \(\tau\) is the genuine three-code C difference

For each vertical record \(R_j\), write its q-native three-code as

\[
(C_j,A_j,B_j).
\]

The dual-prime transpose theorem proves that, under the fixed CRT
orientation/lift convention,

\[
\boxed{
C_j=j
}
\tag{5}
\]

where \(j\) is the q-column coordinate.

For the ordered covariance state (4), the native additive difference is

\[
\boxed{
\tau_{jk}
=
C_k-C_j.
}
\tag{6}
\]

This is the exact \(\tau\) used in the A01 nonprincipal variance identity

\[
e_q\!\bigl(-\gamma(C_j-C_k)\bigr)
\chi\!\bigl((A_j-A_k)(B_j-B_k)\bigr).
\tag{7}
\]

Thus the heavy-strip phase

\[
e_q(\gamma\tau_{jk})
\tag{8}
\]

is, up to the harmless orientation sign \(\gamma\mapsto-\gamma\), the
same physical three-code additive character.

## 4. Why this is also the C01 full-frequency gamma

For one conditional record in original score row \(g\), write its two
binary chords as

\[
(x,y),\qquad (z,w),
\]

so that

\[
P(x)-P(y)=P(z)-P(w)=g.
\tag{9}
\]

The genuine three-code coordinate is

\[
C=P(x)+P(w)=P(y)+P(z).
\tag{10}
\]

In the C01 row-state kernel, the two \(L_g\)-factors contribute the
\(\gamma\)-phase

\[
e_q\!\bigl(-\gamma(P(x)+P(z))\bigr),
\]

while the genuine row Fourier factor contributes

\[
e_q(\gamma g).
\]

Using (9),

\[
g-P(x)-P(z)
=
-P(y)-P(z)
=
-C.
\]

Therefore the complete per-state additive phase is exactly

\[
\boxed{
e_q(-\gamma C).
}
\tag{11}
\]

Comparing two conditional states \(R_j,R_k\) gives

\[
e_q\!\bigl(-\gamma(C_j-C_k)\bigr),
\tag{12}
\]

which is precisely the heavy-strip \(\tau\)-phase from (6)--(8).

So the heavy-strip \(\gamma\) is not merely an analogous additive mode:
it is the literal full-frequency three-code \(\gamma\).

## 5. Correction: row difference delta remains a separate physical parameter

In the all-\(\delta\) theorem, \(\delta\) denotes the difference of the
**original score-row labels** of two conditional states:

\[
\delta=g-g'.
\tag{13}
\]

Equation (13) is independent of the three-code difference

\[
\tau=C-C'.
\tag{14}
\]

The full-frequency theorem unions over all physical \(\delta\)'s only after
the \((\gamma,r,s)\) Gram has imposed the alternate pair-score and potential
relations.

Therefore one must **not** identify

\[
\tau=-\delta.
\]

The correct relation is instead:

\[
\boxed{
\tau
\text{ is the observable Fourier-dual to the same }\gamma
\text{ used in the full C01 Gram, while }\delta
\text{ is a separate row-provenance parameter.}
}
\tag{15}
\]

This correction leaves the useful state-space and additive-frequency
identification intact.

## 6. What the newest heavy-strip lower already places

The canonical heavy-strip signed refinement uses

\[
e_q(\gamma\tau_{jk}+\xi H_{jk})
\chi(c_{jk})
\eta(\mathcal S_\Lambda(s_{jk})).
\tag{16}
\]

By Sections 2--4, this is a coefficient on the genuine covariance-state
space, and its \(\gamma\)-coordinate is already the physical three-code
additive frequency used by the full-frequency C01 construction.

The remaining factors

- relative graph voltage \(H\);
- native multiplicative product \(c\);
- exact secant Haar;

are lawful unit-modulus decorations / Hilbert coordinates on the same
state by the existing spectral and secant-Haar placement theorems.

Thus the lower is no longer missing either

1. the physical covariance state; or
2. the additive three-code Fourier coordinate.

## 7. The actual remaining full-frequency coordinates

The C01 all-\(\delta\) degree theorem becomes target-strong only after the
complete shared

\[
(\gamma,r,s)
\]

Gram is taken.

The \(\gamma\) part is already the literal coordinate in (16).

What is **not** supplied by the heavy-strip joint Parseval theorem is the
shared pair of potential frequencies \(r,s\). Their orthogonality forces

\[
\Phi(U_0)=\lambda\Phi(V_1),
\qquad
\Phi(U_1)=\lambda^{-1}\Phi(V_0),
\tag{17}
\]

while the already-present \(\gamma\) simultaneously supplies the alternate
pair-score equation. Together these yield the genuine all-\(\delta\)
relations

\[
T(U_0)=T(V_0)=T(U_1)=T(V_1),
\tag{18}
\]

\[
\Phi(U_1)\Phi(V_1)=\Phi(U_0)\Phi(V_0).
\tag{19}
\]

Therefore the placement frontier is now

\[
\boxed{
\text{heavy-strip covariance source with genuine three-code }\gamma
\longrightarrow
\text{shared }(r,s)\text{ potential Gram before positive collapse}.
}
\tag{20}
\]

## 8. Why the old native-gamma gauge no-go is not contradicted

The older two-port wedge theorem shows that after a centerwise Cauchy the
native additive phase becomes an outer-pair gauge and loses center
sensitivity.

That statement remains correct.

The present identification occurs **before** that wedge: the ordered
heavy-strip pair is already the covariance state and (12) is its genuine
three-code Fourier phase.

Thus the correct proof order is to keep (16) on covariance states and try to
apply the shared potential Gram there. Sending the source back through the
legacy centerwise wedge would recreate the gauge cancellation and is
unnecessary.

## 9. Consequence

The current canonical heavy-strip route has closed the following interfaces:

- CRT leaf \(\leftrightarrow\) genuine q-native conditional state;
- ordered leaf pair \(\leftrightarrow\) clean covariance-state type;
- heavy-strip \(\tau\leftrightarrow\Delta C\) exactly;
- heavy-strip \(\gamma\leftrightarrow\) C01 full-frequency three-code
  additive character exactly;
- q-native nonprincipal and secant-Haar decorations on the same atoms.

It has **not** identified \(\tau\) with the original-row difference
\(\delta\).

The only full-frequency placement coordinates still absent from the
heavy-strip joint lower are the genuine shared potential-frequency pair
\((r,s)\).

A useful next theorem must therefore either

1. refine the heavy-strip covariance lower by the actual \((r,s)\) Gram
   without losing the pair-\(\ell^2\) scale; or
2. prove that failure of such a refinement forces a bounded-degree
   potential/score carrier already paid by the exact-carrier ledger.

No new covariance-state construction or additive three-code frequency is
needed.
