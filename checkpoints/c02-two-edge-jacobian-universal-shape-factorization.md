# C02 checkpoint — the length-two composite Jacobian exception is a universal pure-shape hypersurface

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED exact structural factorization of the C01 two-edge Jacobian. Scalar eighth remains OPEN.

C01 proves that for two consecutive all-unity B04 edge germs at one fixed nonzero exact level, the four-jet map
\[
(B_1,L_1,B_2,L_2)\mapsto(c_2,c_5,c_8,c_{11})
\]
has nonzero Jacobian, and every positive-dimensional exact two-edge factorization family lies on the Jacobian exceptional locus \(\Delta_2=0\).

This checkpoint sharpens that exceptional locus.

Write
\[
K=9a^2t\ne0,\qquad D_c=3ac-b^2,
\]
and \(B_i=\alpha_i-1\). The exact composed coefficients satisfy
\[
\boxed{c_8=c_8^{(0)}-D_c^3c_2,\qquad
c_{11}=c_{11}^{(0)}-10D_c^3c_5,}
\tag{1}
\]
where superscript \((0)\) means evaluation at \(D_c=0\) with all shape variables and \(K\) unchanged.

Therefore the Jacobian determinant is exactly independent of \(D_c\): add \(D_c^3\) times the \(c_2\)-row to the \(c_8\)-row and \(10D_c^3\) times the \(c_5\)-row to the \(c_{11}\)-row. These are determinant-preserving row operations and reduce the Jacobian to its \(D_c=0\) form.

At \(D_c=0\),
\[
c_2=Kf_2,\qquad c_5=K^2f_5,\qquad
c_8=K^3f_8,\qquad c_{11}=K^4f_{11},
\]
with \(f_j\) rational functions only of \((B_1,L_1,B_2,L_2)\). Hence
\[
\det D(c_2,c_5,c_8,c_{11})
=
K^{10}\det D(f_2,f_5,f_8,f_{11}).
\tag{2}
\]

Exact symbolic simplification of the pure-shape determinant gives
\[
\boxed{
\det D(c_2,c_5,c_8,c_{11})
=
\frac{4K^{10}(B_1+1)(B_2+1)
F(B_1,L_1,B_2,L_2)}
{B_1^{13}B_2^{13}},
}
\tag{3}
\]
where \(F\in\mathbf Z[B_1,L_1,B_2,L_2]\) is nonzero and
\[
\deg F=16,\qquad
\deg_{B_i}F=8,\qquad
\deg_{L_i}F=4.
\tag{4}
\]

On the live B04 chart
\[
B_i\ne0,\qquad \alpha_i=B_i+1\ne0,
\]
so all live rank drop is carried by the single universal equation
\[
\boxed{F(B_1,L_1,B_2,L_2)=0.}
\tag{5}
\]

This hypersurface does not depend on \(D_c\), on the nonzero exact level except for the harmless scalar \(K^{10}\), or on the physical root set.

## 1. Exact origin of the \(D_c\)-cancellation

For one edge,
\[
d_2=\frac K B,\qquad
d_5=-A_1\frac{K^2}{B^3},
\]
\[
d_8=
2A_1^2\frac{K^3}{B^5}
-\frac{A_2K^3}{3B^4}
-D_c^3\frac K B,
\]
and
\[
d_{11}
=
\frac{5A_1K^2}{3B^7}
\left(-3A_1^2K^2+A_2BK^2+6B^4D_c^3\right).
\]
Direct Laurent composition of two tangent-to-identity germs yields exactly (1). Thus the \(D_c\)-independence is structural rather than a special cancellation at C01's sample point.

## 2. The displayed prefactors are nonlive gap factors

The numerator factors \(B_i+1=\alpha_i\) are companion-gap / graph-gap ratios. On the clean live B04 chart both gaps are nonzero, so \(\alpha_i\ne0\). The denominator factors \(B_i=\alpha_i-1\) are already excluded by the nonreflection chart.

Hence none of the rational prefactors in (3) is a live exceptional family; the only live exceptional surface is \(F=0\).

## 3. Same-shape specialization

Set
\[
(B_2,L_2)=(B_1,L_1)=(B,L).
\]
Then the universal polynomial specializes exactly to
\[
\boxed{
F(B,L,B,L)
=
-6B^{11}\left(3L^2+3BL-B\right).
}
\tag{6}
\]

Thus two identical live shapes are not automatically Jacobian-exceptional. Since \(B\ne0\), repeated-shape rank drop is confined to the explicit conic
\[
\boxed{3L^2+3BL-B=0.}
\tag{7}
\]

So \(\Delta_2=0\) is not merely the diagonal relation “two edges have the same shape”.

## 4. Consequence for the shortest theta

C02 already proves on the same fixed-boundary length-two theta:

1. one exact nonzero turn difference \(D\) supports only \(M^{o(1)}\) physical arms;
2. the exact composite germ is two-sided locally \(M^{o(1)}\)-bounded on \(\Delta_2\ne0\);
3. every prescribed two-edge B04 voltage is a proper bounded-degree condition in the augmented turn code.

The only local exact-germ branch not covered by those results is now the single universal surface \(F=0\). It may therefore be inserted into any B03/A05 bounded-degree conflict or hypersurface-avoidance argument without changing when the cubic or exact level changes.

## 5. Successor

Pull \(F=0\) through the fixed-boundary exact-\(D\) decoder.

The immediate falsifiable target is:

> for fixed common boundaries and signed levels, classify the clean root-private components on which \(F=0\); show they are already-paid identity/reflection/zero-gap lanes, or prove a weighted bound for their exact-\(D\) image.

Because one exact \(D\) already has only \(M^{o(1)}\) physical lifts, any such classification would complete the local shortest-theta exact-germ route.

No global STATUS.md or HANDOFF.md edit is made.
