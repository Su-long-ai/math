# Support — a genuine regular implicit gap-direction forecast

This extends the
[two native gap projection](support-native-relative-two-gap-projection-b02.md)
from affine lines to regular bounded-degree curves. It is an
upper on the actual coherent relative \(H,W\) rectangle, not a
new signed lower or a different character. It concerns the two
genuine chord gaps at the **same native prime** as the \(H,W\)
tests, not displacements at a new small prime-power.

Use the actual live nonzero exact-carry and good inert-prime
setup, raw residue injectivity and the same old weights.
Write \(r=x-y,\ t=z-w\) on the closing record. Fix \(D\).
A forward forecast is a short menu of degree-at-most-\(D\)
polynomials \(F(r,t)\) readable after fixing the three actual
vertices \(q,q_0,d\). For the exception payment a second short
menu must be readable after fixing just \(q,d_0\); the same actual
certificate \(F\) must appear in both. Scalar normalization can
be ignored. This permits real adaptive information, but not
recovery of a direction curve from a missing record.

Here are sufficient regularity conditions, not an assumption that
every singular curve obeys the same upper.
* At infinity \(F_D(a,1)\) has only simple nonzero roots and
  \(F_D(1,0)\ne0\), where \(F_D\) is the top homogeneous part
  (use the degree of the chosen nonconstant polynomial).
  For either \(\rho^2=-1\) and for \(a\) and its reciprocal,
  require the leading cubic
  \[
    P_{a,\rho}(\gamma)=1+
        ((\rho+a^{-1})\gamma-a^{-1})^3-(1-\rho)\gamma^3
  \]
  to have degree three and simple roots. Require
  \(a\ne-1,\ a^3\ne1\), and at every nonbase root
  \(\gamma\ne0,\ \gamma^3\ne1,\
  \eta=(\rho+a^{-1})\gamma-a^{-1}\ne0\).
  These omit a constant set of directions over the algebraic
  closure (use the discriminant and leading identities in
  the two-gap note). The root \(a\) can be algebraic over
  the native field; the exclusions are over the closure.
* The bounded-gap line test \(F(R,-R)\) is nonzero, has only
  simple roots and none equal zero. At each such root
  \(F_r,F_t\) are nonzero and \((-F_t/F_r)^2\ne-1\).
  These restrictions remain true on the reversed signed swap
  of the two gaps. A product of generic distinct affine
  lines with distinct nonzero anti-diagonal intersections
  gives a nonempty family of examples.

## 1. Fixed true gaps leave finitely many live midpoints

Pay the affine Mellin chart using its coefficient plane.
For a fixed nonaffine actual \(M=M_D\), the surface of native
records with \(B=M(A)\) has uniformly bounded fibres over
\((r,t)\), for live nonzero gaps. For fixed gaps the native
score condition in actual midpoints \(u,v\) is
\[
    3r u^2-3t v^2+(r^3-t^3)/4+\kappa(r-t)=0 .
\]
If \(r+t\ne0\), on any nonconstant component of this conic
both \(A,B\) have poles with the same nonzero quadratic
leading term \(3(u^2+v^2)\). This contradicts the nonaffine
Möbius relation. If \(r+t=0\), the conic fixes \(u^2+v^2\),
hence \(A+B\); a line and a nonaffine graph then fix both
potentials up to a finite menu. Now \(A-B=6r(u+v)\)
fixes the sum of midpoints, hence the individual values
up to finite order choices. There is no one-dimensional
live fixed-gap fibre and bounded-degree Bézout applies.
Thus \(F(r,t)=0\) leaves a curve in the actual native
record variables.

Components with constant potentials that contain live physical
points use the [fixed-potential relative 84 proof](support-native-inert-all-potential-fibres-including-equality.md).
On any remaining component choose a pole of \(A\), with
\(B\) finite. Orient at the dominating positive root \(x\)
(using true reversal and swap if required). This is a
geometric branch argument, not an alteration of the observable.

## 2. Long gaps only need the first affine asymptote

If a native gap diverges, the infinity conditions force
both gaps to diverge with finite nonzero ratio \(a\).
Simplicity gives
\[
 r=a t+\mu_F+O(t^{-1}),\qquad
 \mu_F=-F_{D-1}(a,1)/\partial_aF_D(a,1).
\]
Divide \(F(t\xi,t)\) by \(t^D\) and solve at the simple
root \(\xi=a\). This uses the actual gap, not a conic
parametrization mistaken for a gap. If the gaps are
both \(o(x)\), the true native score equality would give
\(r/t\to-1\), excluded. Thus the gaps have order \(x\).
The exact native row and \(B=M(A)\) now give the same
leading and constant orders as in Sections 1–2 of the
two-gap note, since the \(O(t^{-1})\) term cannot affect
these orders. Its first two relative bracket coefficients
give a bounded-degree proper source potential curve that
depends only on the actual \(q\), \(F\), and the finite
asymptote menu. The source-curve proof uses \(a^3\ne1\)
and \(\gamma^3\ne1\), enforced over the closure, not any
assumption that \(a\) is field-rational.

## 3. Bounded gaps use the finite anti-diagonal tangent

If both gaps are bounded at this \(A\)-pole, the exact
native score equality gives limits \(R,-R\). These obey
\(F(R,-R)=0\) and \(R\ne0\). The true native expansion
and the first forecast derivative give
\[
 r=R+r_1/x+O(x^{-2}),\quad t=-R+t_1/x+O(x^{-2}),\qquad
 r_1+t_1=-R^2(1+\rho),\quad F_r r_1+F_t t_1=0 .
\]
The correction equations are independent because
\(F_t-F_r\ne0\). Equivalently solve the forecast locally
for \(t(r)\) and use the native equality for the first
correction in \(r+t\). Both corrections are nonzero.
Their ratio \(r_1/t_1=-F_t/F_r\) is not \(\pm\rho\).
This is the precise finite-gap setup of Section 3 of the
two-gap note: unique or crossed vanishing denominators
cannot cancel at leading order; matched single-port
poles force a curve; otherwise the two real bracket
coefficients give \(U=K+\rho V\) and the proper source
curve. These deductions there depend only on the
displayed orders and on the native quadratic relation
in the actual source midpoints. They do not require an
exact long affine relation among the target's gaps.

## 4. Charges and exact scope

Freeze the actual \(q,d_0\) and enumerate its reverse
forecast menu on the exceptional branch. Each source
curve above gives a proper matrix hypersurface by
crossed potential substitution. It cannot contain
the plane of maps through \(d_0\): a generic \(q_0\)
potential supplies two distinct crossed evaluations
which, together with the actual \(d_0\), determine a
unique map in that plane. Thus the legal
[coefficient-surface payment](support-native-mobius-algebraic-fans-and-fractional-fixed-score.md)
never releases either vertex used in selecting the
forecast. On the complementary branch use the forward
menu. The native cubic, cleared quartic graph relation,
degree-\(D\) gap curve and relative voltage level of
degree at most seven have at most \(84D\) isolated
residue completions. Raw injectivity gives this bound
on actual physical records with their original weights.
The two respective list lengths are the only menu
multipliers in these upper charges.

A [finite regression](../experiments/check_support_native_relative_gap_direction_curve.js)
checks a genuine non-affine implicit quadratic forecast
on actual pure and non-pure residue records, both its
affine-asymptote and finite-tangent branches. No
supplier of a small shared forecast menu is asserted.
In particular an adaptive direction condition on
small-prime **root displacements**, even one genuinely
paid for in the positive starting mass, is not this
\(F(r,t)\) in the old native prime. No translation from
that source, same-literal-carry finite-field fixture or
signed scalar lower is inferred. The scalar eighth is
open.
