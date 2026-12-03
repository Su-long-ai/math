# Support — lifted point-line incidence for the actual joint relative H and native W agreement

**Quantitative bound on the genuine good-potential part, not a scalar
proof or a new lower.** Combine the physical
[native Mellin point-line chart](support-true-native-mellin-frame-point-line-incidence.md)
with the two-sided relative-voltage fibres in
[the inert-prime extension](support-native-inert-all-potential-fibres-including-equality.md).
The physical multiplicities of the potential classes do **not**
multiply the point-line incidence: within each line/point class pair
the actual additive-relative condition gives bounded degree on
both shores. This upgrades the purely combinatorial
[weighted frame estimate](support-relative-native-ttstar-weighted-frame-cost.md)
on its real native carrier. It does not assume any fresh
absolute voltage, Fourier support, or score-plane projector.

## 1. The line and point are functions of the genuine earlier frame

Fix the actual live frame \((q_0,d_0)\) and abbreviate
\(A_0=A_{q_0}, B_0=B_{q_0}, A_*=A_{d_0}, B_*=B_{d_0}\).
On the off-axis chart the actual relative multiplicative equation
for \(W(q,d)=(A_d-A_q)(B_d-B_q)\) is
\[
 \mathrm{CR}_A\,\mathrm{CR}_B=1,\qquad
 \mathrm{CR}_A=\frac{(A_d-A_q)(A_*-A_0)}
                    {(A_d-A_0)(A_*-A_q)} .
\]
Put
\[
 U=\frac{A_q-A_0}{A_*-A_q},\quad
 V=\frac{B_q-B_0}{B_*-B_q},\quad
 X=\frac{A_d-A_*}{A_d-A_0},\quad
 Y=\frac{B_d-B_*}{B_d-B_0}.
\]
The identities \(\mathrm{CR}_A=1+UX,\ \mathrm{CR}_B=1+VY\)
give the exact transformed incidence
\[
                  U^{-1}X^{-1}+V^{-1}Y^{-1}=-1.              \tag{1}
\]
Distinct ordered source potentials give distinct lines, since
the constant right side is nonzero and the Möbius charts are
injective. Distinct ordered target potentials give distinct
points. Physical records with the same potentials are **not**
identified in the original mass.

For one incident line \(\ell\) and point \(P\), let \(Q_\ell,D_P\)
be their classes of true records and write
\(a_\ell=|Q_\ell|,\ c_P=|D_P|\).
Within this class pair impose exactly the original additive
equation from the same physical frame,
\[
 H(q,d)-H(q_0,d)=H(q,d_0)-H(q_0,d_0).                         \tag{2}
\]
At its fixed ordered target potentials the inert-prime fibre
theorem bounds each \(q\)'s actual ordered targets by \(K\le84\)
on the good chart. The converse is not an independent unrelated
upper: native \(H\) changes sign when its physical source and
target are interchanged, while the product \(W\) is symmetric.
Consequently (2) rewritten as
\[
 H(d,q)-H(d_0,q)=H(d,q_0)-H(d_0,q_0)
\]
is exactly the other ordered relative equation on the same four
edges. Applying the same fibre theorem to the good source
potential class bounds each \(d\)'s actual ordered sources by
\(K\). This uses the same true nonzero exact-carry block, physical
ordering/live charts, and residue-injective lifts as the fibre
theorem on **both** shores. Offanchor records are actually
different from the corresponding frame records.

It follows that the number of actual compatible edges inside
one potential incidence is at most \(K\min(a_\ell,c_P)\).
If the genuine native vertex weights have
\(\beta_Q=\max b_q,\ \beta_D=\max b_d\), the actual positive
contribution of this class pair is thus at most
\[
                         K\beta_Q\beta_D\min(a_\ell,c_P).       \tag{3}
\]
There is also the finer direct bound
\(K\min(\beta_D\sum_{Q_\ell}b_q,\beta_Q\sum_{D_P}b_d)\).
In particular (3) is not the product of the two physical
potential-class multiplicities.

## 2. Integrate the actual class loads, not their product

Write \(N_Q=\sum_\ell a_\ell,\ N_D=\sum_P c_P\) for the total
actual vertex counts (enlarging to the live good sets of records
is allowed for the upper). At level \(z\ge0\), retain the distinct
lines with \(a_\ell\ge z\) and the distinct points with \(c_P\ge z\).
Denote the sizes of these two finite sets by \(l(z),m(z)\). Then
\[
 \sum_{\ell\sim P}\min(a_\ell,c_P)=
       \int_0^\infty I(\mathcal P_z,\mathcal L_z)\,dz,
\quad
 l(z)\le\frac{N_Q}{\max(1,z)},\quad
 m(z)\le\frac{N_D}{\max(1,z)},\quad
 \int l=N_Q,\ \int m=N_D.                                     \tag{4}
\]
For clarity, values at individual discontinuities of this
integer-level integral are immaterial.

Use [Stevens--de Zeeuw, Theorem 3, arXiv:1609.06284v4](https://arxiv.org/pdf/1609.06284)
when \(m^{7/8}<l<m^{8/7}\) and \(m^{-2}l^{13}\ll p^{15}\).
It gives \(I\ll(ml)^{11/15}\). In the imbalanced ranges no such
characteristic hypothesis is needed: for example, when
\(l\le m^{7/8}\), elementary line-pair counting gives
\(I\ll l\sqrt m+m\) and \(l\sqrt m\le(ml)^{11/15}\);
the dual argument covers the other side. Thus a sufficient
uniform condition for the levels in (4) is
\(\max(N_Q,N_D)\ll p^{15/13}\), or more generally the displayed
characteristic inequality on all balanced levels of those
distinct class sets. In the original \(p\asymp n^2\) native bank
with actual inventories \(N_Q,N_D\le n^{2+o(1)}\), it holds.
It must not be inferred on a substantially smaller prime bank
solely from \(N_Q,N_D\le n^{2+o(1)}\).

Putting (3)--(4) together and integrating
\(\int_1^\infty z^{-22/15}dz<\infty\) gives the actual rooted
good off-axis relative agreement mass bound
\[
 \boxed{\displaystyle
 \mu_{q_0,d_0}^{\rm good}
      \ll K\beta_Q\beta_D
          \big[(N_QN_D)^{11/15}+N_Q+N_D\big].}                 \tag{5}
\]
There is no dyadic cost and no factor for the largest physical
multiplicity at a potential. In the normalized uniform
\(N_Q,N_D\asymp N,\ \beta_Q,\beta_D\ll1/N\) regime this is
\(O(KN^{-8/15})\), improving both the square-root codegree
bound and the unlifted point-line bound with repeated
potential classes. Actual frame weights \(b_{q_0}b_{d_0}\)
multiply this bound in the global relative trace; no change
of endpoint coefficients is required.

**An alternative without the Stevens--de Zeeuw characteristic
range.** In \(\mathbb F_p^2\) the ordinary point-line incidence
estimate \(I\le ml/p+\sqrt{pml}\) follows by Cauchy--Schwarz
from the point Gram matrix \(p I+J\) of the full affine
incidence matrix, after subtracting the constant point vector.
In (4) one has \(\int ml\le N_Q N_D\) and
\(\int\sqrt{ml}\le\sqrt{N_QN_D}\) by Cauchy--Schwarz.
Hence the *same lifted calculation* gives
\[
 \mu_{q_0,d_0}^{\rm good}
   \ \ll K\beta_Q\beta_D
       \big[N_QN_D/p+\sqrt{pN_QN_D}\big].                       \tag{6}
\]
This alternative bypasses the incidence characteristic restriction
in (5), but still requires the characteristic and actual
source conditions of the physical relative-voltage fibre.
For comparable shores in the normalized regime, it is
\(O(K(1/p+\sqrt p/N))\), stronger than (5) in some smaller-prime
ranges.

## 3. Axes, actual exclusions, and the remaining norm

The separately meaningful diagonal of ordered potentials is
covered by the inert-prime physical fibre theorem. If an
offanchor \(q\) has **both** potentials equal to those of \(q_0\),
then for each fixed \(d\ne d_0\) the reversed additive equation
bounds these agreeing sources by \(K\) on their one good potential
fibre, with mass at most \(K\beta_Q B_D\) over the shore. The
symmetric target identity gives \(K\beta_D B_Q\).
For the single-coordinate cross axes, e.g. \(A_q=A_0\),
\(B_q\ne B_0\), the actual native Mellin equation forces
\(B_d=B_*\) by the nonconstant Möbius function in \(B_d\).
The other axis cases are symmetric. If the same exact-carry
support has one-coordinate physical multiplicity \(O(nD_0)\)
as in the native frame lemma, these simple axes cost at most
\(O((nD_0)^2\beta_Q\beta_D)\); this may be larger than the
generic term on smaller inventories. Equation (5) on its
off-axis chart is not a bound that silently absorbs these terms.

The good-potential condition excludes the finite **single-coordinate**
menu specified in the inert-prime fibre theorem on both shores.
Its per-block \(O(nD_0)\) record cap does not certify any unpriced
global signed lower. On the pure \(\kappa=0\) branch the menu
reduces to the zero potential, which is absent at \(p\equiv11\bmod12\)
on genuine nonzero raw roots (the sum of two squares cannot vanish
there). This conditional simplification requires a real supplier
in that bank. For nonpure cubics do not silently drop the finite
slices; if not already paid, (5)--(6) bound only the retained
good charts. If a physical orbit has more than one allowed
fixed ordering, carry the actual bounded ordering multiplicity
through the two-sided fibre bounds.

[The exact arithmetic regression](../experiments/check_support_relative_native_ttstar_lifted_incidence.js)
uses actual pure cubic conditional records at \(p=47\):
4792 records, 50 live frames, 182531 checked native product
comparisons, and 88 joint relative agreements, with real
repeated potential classes. It separately checks the exact
physical dual relative-H equation and the integrated
min-load identity; it is not an asymptotic test of the large
characteristic fibre theorem.

A signed lower on the actual coherent source at the needed
scale, or sufficient sparsity of the source pairs admitting
a common nonframe target, is still open. Neither (5) nor
(6) says that a chosen fixed-\(H\) operator is the original
global relative TT* norm.
