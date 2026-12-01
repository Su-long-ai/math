# A01 × A04 checkpoint — near-\(n^2\) good modulus forces half-depth ramification

**CLAIM — PROVED refinement; main theorem OPEN.**

Fix the derivative gcd profile
\[
g=\prod_{\ell^e\Vert D_{\rm good}}\ell^{d_\ell}
\]
on A04's near-linear commensurate root lane.

At each good prime, intersecting the score-fibre lane with the derivative
root class gives physical pitch
\[
\boxed{
\ell^{\max(d_\ell,e-d_\ell)}.
}
\]
Hence globally
\[
Q_{\rm bal}
=
\prod\ell^{\max(d_\ell,e-d_\ell)}.
\]

The near-linear root occupancy at \(M=n^{2+o(1)}\) forces
\[
\boxed{Q_{\rm bal}\le n^{1+o(1)}}.
\]
Therefore
\[
g\le n^{1+o(1)},\qquad
D_{\rm good}/g\le n^{1+o(1)},\qquad
D_{\rm good}\le n^{2+o(1)}.
\]

Moreover
\[
\boxed{
Q_{\rm bal}^2/D_{\rm good}
=
\prod_{\ell^e\Vert D_{\rm good}}
\ell^{|2d_\ell-e|}.
}
\]
So if
\[
D_{\rm good}\ge n^{2-\varepsilon},
\]
the total valuation imbalance is at most \(n^{\varepsilon+o(1)}\); and if
\(D_{\rm good}=n^{2-o(1)}\), it is subpower.

Thus a near-\(n^2\) good-prime common quotient scale is forced into
**balanced half-depth ramification** with
\[
g\sim D_{\rm good}/g\sim Q_{\rm bal}\sim n
\]
up to subpowers, and the actual roots lie on a progression of pitch
\(n^{1+o(1)}\) and index length \(n^{1+o(1)}\).

**NEXT.** Use this near-dense critical-pitch progression in the rich fan;
separately attach fixed-bad-prime cuts to the super-\(n^2\) sector.

**FILES.**
- \`notes/a01-balanced-ramification-lane.md\`
