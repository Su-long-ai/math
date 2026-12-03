# C02 checkpoint 02 — nonzero potential-difference slices are fourth-scale

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED. The scalar eighth remains open.

This strengthens the earlier zero-\(J\) resonance cleanup on main.  The key
point is that the four-point resultant identity collapses one apparently
four-root invariant to a quartic potential of the ordinary defect.  For
\(J\neq0\), its difference also forces a divisor relation, improving a fixed
\(J\)-slice all the way to the fourth scale at critical density.

Throughout use the depressed cubic
\[
P_\kappa(x)=x^3+\kappa x
\]
after the standard fixed affine change.

## 1. Same-score block coordinates and the quartic potential

For an ordered signed block
\[
q=(x_1,x_2;y_1,y_2)
\]
put
\[
D(q)=P_\kappa(x_1)+P_\kappa(x_2)
     -P_\kappa(y_1)-P_\kappa(y_2),
\]
\[
h(q)=x_1+x_2-y_1-y_2,\qquad
k(q)=x_1^2+x_2^2-y_1^2-y_2^2,
\]
and
\[
R(q)=
(x_1-y_1)(x_1-y_2)(x_2-y_1)(x_2-y_2).
\]

For fixed \(D,h\), let
\[
c_D(h)=
\#\{q:D(q)=D,\ h(q)=h,\ q\text{ in the retained block class}\}.
\]
Endpoint-distinctness and any further C02 deletions only decrease the
positive counts below.

The exact four-point identity is
\[
12R=h^4+4\kappa h^2+3k^2-4Dh.
\tag{1}
\]
Define
\[
\Psi(q):=4R(q)-k(q)^2.
\]
Then
\[
\boxed{
\Psi(q)=\psi_D(h)
:=\frac{h^4+4\kappa h^2-4Dh}{3}.
}
\tag{2}
\]
Thus on one scalar score \(D\), \(\Psi\) depends only on the ordinary defect
\(h\).

For a same-\(D\) pair \(q,q'\), write
\[
J(q,q'):=\Psi(q)-\Psi(q').
\tag{3}
\]

## 2. The \((D,h)\)-diagonal has the Lai--Wu saving

Put
\[
\mathcal D_2:=\sum_{D,h}c_D(h)^2.
\tag{4}
\]
A pair counted in \(c_D(h)^2\) rearranges to a genuine
four-versus-four equality of first moments and cubic moments:
\[
x_1+x_2+y'_1+y'_2
=
x'_1+x'_2+y_1+y_2,
\]
\[
x_1^3+x_2^3+(y'_1)^3+(y'_2)^3
=
(x'_1)^3+(x'_2)^3+y_1^3+y_2^3.
\]
Hence \(\mathcal D_2\) is a subcount of the 2D cubic \(L^8\) moment.  At the
current critical scale \(M=n^{2+o(1)}\),
\[
\boxed{
\mathcal D_2\ll n^{5-\sigma+o(1)},
\qquad
\sigma=\frac1{23750}.
}
\tag{5}
\]

As a first consequence, for any prescribed integer \(J_0\), the directed
defect graph
\[
h\to h'
\iff
h\ne h',\qquad
\psi_D(h)-\psi_D(h')=J_0
\]
has in- and out-degree at most four, because for fixed \(D,h,J_0\) the
equation in \(h'\) is quartic.  Therefore
\[
A(J_0):=
\sum_D\sum_{\psi_D(h)-\psi_D(h')=J_0\atop h\ne h'}
c_D(h)c_D(h')
\le 4\mathcal D_2
\ll n^{5-\sigma+o(1)}.
\tag{6}
\]
For \(J_0=0\), after removing \(h'=h\), the degree is at most three.
This already reproves the old zero-\(J\) payment with a fixed-power saving.

## 3. Nonzero \(J\) forces a divisor-many defect-shift menu

Now assume \(J\ne0\) and put
\[
\delta=h-h'\ne0.
\]
Subtracting (2) at \(h,h'\) gives
\[
\boxed{
3J
=
\delta\Big(
(h+h')(h^2+h'^2+4\kappa)-4D
\Big).
}
\tag{7}
\]
In particular,
\[
\boxed{\delta\mid 3J.}
\tag{8}
\]

Conversely, for fixed nonzero \(J\), one divisor
\(\delta\mid3J\), and one value of \(h\) (so \(h'=h-\delta\)), equation
(7) determines the common scalar score uniquely:
\[
\boxed{
4D
=
(h+h')(h^2+h'^2+4\kappa)-\frac{3J}{\delta}.
}
\tag{9}
\]

The polynomial height of \(J\) is \(M^{O(1)}\), so
\[
\tau(3|J|)=M^{o(1)}.
\tag{10}
\]

## 4. A fixed \((J,\delta)\) slice is fourth-scale

The fixed-\((D,h)\) block bound from the direct C02 divisor factorization is
\[
c_D(h)\ll M^{o(1)}n
\tag{11}
\]
except at the single thick cell \((D,h)=(0,0)\), where
\[
c_0(0)\le n^2+M^{o(1)}n.
\tag{12}
\]

Fix \(J\ne0\) and one divisor \(\delta\mid3J\).
There are only \(O(M)\) possible physical values of \(h\).  For each \(h\),
equation (9) fixes \(D\), and the generic product is
\[
c_D(h)c_D(h-\delta)\ll M^{o(1)}n^2.
\]
Therefore
\[
\boxed{
A(J,\delta)
:=
\sum_h
c_{D(h)}(h)c_{D(h)}(h-\delta)
\ll M^{1+o(1)}n^2.
}
\tag{13}
\]
If one of the two cells is \((0,0)\), the other is nonexceptional because
\(\delta\ne0\); the exceptional contribution is only
\(M^{o(1)}n^3\), which is smaller than (13) at critical density.

Since \(M=n^{2+o(1)}\),
\[
\boxed{
A(J,\delta)\ll n^{4+o(1)}.
}
\tag{14}
\]

## 5. Every fixed nonzero \(J\)-slice is fourth-scale

Sum (13) over the divisor-many choices (10):
\[
\boxed{
A(J)
\ll
M^{1+o(1)}n^2
=
n^{4+o(1)}
\qquad(J\ne0).
}
\tag{15}
\]

This is a full power stronger than the generic fixed-\(J\) consequence (6).
It is also stronger than the old \(J=0\) theorem, although the divisor step
does not apply at \(J=0\).

Hence for any finite nonzero menu \(\mathcal J\),
\[
\boxed{
\sum_{J\in\mathcal J}A(J)
\ll
|\mathcal J|\,n^{4+o(1)}.
}
\tag{16}
\]
In particular **any \(n^{1-o(1)}\)-size menu of nonzero \(J\)-values is
already at the scalar fifth scale**.

If for some fixed \(\eta>0\)
\[
E_8^{\rm proj,off}\ge n^{5+\eta},
\]
then, after the paid \(J=0\), diagonal, and degenerate pieces are removed,
the survivor must realize
\[
\boxed{
\#\{J\ne0:A(J)>0\}
\ge n^{1+\eta-o(1)}.
}
\tag{17}
\]

Thus the true counterexample regime is not merely “many \(J\)'s”: it is
**superlinear exact potential-difference support**.

## 6. Compatibility with the effective-support checkpoint

Checkpoint 01 writes each scalar fiber as
\[
F_D=\sum_hc_D(h),\qquad
D_D=\sum_hc_D(h)^2,\qquad
m_{\rm eff}(D)=F_D^2/D_D,
\]
so
\[
E_8^{\rm proj,off}
=
\sum_D(m_{\rm eff}(D)-1)D_D.
\]
The Lai--Wu bound pays \(m_{\rm eff}(D)\le n^\sigma\), and a fixed-power
excess \(n^{5+\eta}\) forces a dyadic class with
\[
m_{\rm eff}(D)\ge n^{\sigma+\eta-o(1)}.
\]

The present theorem is an independent orthogonal breadth requirement:
the same excess must also occupy \(n^{1+\eta-o(1)}\) distinct nonzero
\(J\)-values globally.  Linear B08 matching controls are compatible with
both conclusions; they do not approach the required superlinear
\(J\)-support.

## 7. Relation to A02/B03

A02 gives another fourth-scale slice:
\[
N(\Delta\Sigma,\Delta\Tau)\ll n^{4+o(1)}
\]
for every prescribed natural-coordinate shift.  Consequently a power
counterexample also needs \(n^{1+\eta-o(1)}\) such exact shifts unless that
sector has already been paid.

B03 gives \(M^{o(1)}\) physical lifts for a fixed-length clean path once its
full exact turn vector is fixed.  The next useful bridge is therefore not a
pointwise fixed-label theorem.  It is an aggregate statement showing that
the simultaneous superlinear spread in \(J\) and in A02 natural shifts
forces many distinct B03 turn vectors on one root-private cycle/theta
carrier, or else creates a bounded-degree code collision already covered by
A02.

## 8. Successor

Attack the **superlinear-\(J\) aggregate**, retaining first-prime and row
weights when importing A01/A05 structure.

A sharp falsifiable target is:

> In one endpoint-disjoint first-prime cell, if the row-normalized mass uses
> \(n^{1+\eta}\) different nonzero \(J\)-values, then either its contribution
> is already \(n^{3+o(1)}\) before the outer \(n^{-4}\) covariance
> normalization, or a root-private fixed-length path family carries
> \(n^{\eta-o(1)}\) distinct exact B03 turn vectors with a nonconstant A02
> code.

No such aggregate theorem is claimed here.  Fixed \(J\), fixed
\((J,\delta)\), and \(J=0\) are now closed and should not be revisited.
