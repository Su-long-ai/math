# C01 checkpoint 30 — distinct cofactor slopes have only absolute common support on one Jacobi-neutral plane

**Status: PROVED common-component exclusion for the cross-slope neutral-plane curves. Scalar eighth remains OPEN.**  
Branch: research/c01-global-endpoint-sum  
Issue: #22

Checkpoint 24 associates to one fixed generic cofactor slope \(a\) on the
beta-zero Jacobi-neutral plane
\[
k-c\Tau=d
\]
the physical curve
\[
C_a:\qquad E_a(y,w,r)=L_{a,c,d}(y,w,r)=0,
\]
where
\[
x=y+ar,\qquad z=w+r,\qquad r\ne0.
\]

Checkpoint 25 pays the same-cofactor-phase diagonal, so the live branch has
two genuinely distinct slopes
\[
a\ne b.
\]

This checkpoint settles the first part of the proposed cross-phase
successor:

> on the live non-square-neutral branch \(c^2\ne1\), two distinct slope
> curves \(C_a,C_b\) have at most four common residue points.  In the pure
> cubic case \(\kappa=0\), they have no common point at all.

In particular they cannot share a positive-dimensional component.

The theorem is a **common-support** statement.  It does not yet bound
rectangles formed by four different physical records lying on the two
different curves.

## 1. The two neutral-plane equations

For the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
checkpoint 24 gives
\[
\begin{aligned}
E_a(y,w,r)
={}&
3a y^2-3w^2
+3a^2ry-3rw\\
&+(a^3-1)r^2+(a-1)\kappa,
\end{aligned}
\tag{1}
\]
and
\[
\begin{aligned}
L_a(y,w,r)
={}&
-2c(y^2+w^2)
+2a(1-c)ry
-2(1+c)rw\\
&+\bigl((1-c)a^2-(1+c)\bigr)r^2-d.
\end{aligned}
\tag{2}
\]

Write \(L_a=L_{a,c,d}\).

Take a common point of \(C_a\) and \(C_b\), with
\[
a\ne b,\qquad r\ne0.
\]

## 2. Subtract the neutral-plane quadrics

A direct subtraction gives
\[
\boxed{
L_a-L_b
=
(a-b)(1-c)\,r\,[2y+(a+b)r].
}
\tag{3}
\]

On the live quadratic-character branch the neutral-plane character value is
\[
\chi_2(c^2-1),
\]
so the square-neutral values
\[
c=\pm1
\]
are already separated.  In particular
\[
c\ne1.
\]

Thus (3) forces
\[
\boxed{
y=-\frac{a+b}{2}\,r.
}
\tag{4}
\]

No division by a physical root is used; only \(p>3\), \(a\ne b\),
\(r\ne0\), and \(c\ne1\).

## 3. Subtract the fixed-level secant quadrics

Likewise
\[
\boxed{
E_a-E_b
=
(a-b)
\left[
3y^2+3(a+b)ry+(a^2+ab+b^2)r^2+\kappa
\right].
}
\tag{5}
\]

Insert (4).  Since
\[
a^2+ab+b^2-\frac34(a+b)^2
=
\frac14(a-b)^2,
\]
equation (5) becomes
\[
\boxed{
\frac{(a-b)^2}{4}\,r^2+\kappa=0.
}
\tag{6}
\]

Therefore:

- if \(\kappa=0\), then (6) contradicts
  \[
  a\ne b,\qquad r\ne0,
  \]
  so
  \[
  \boxed{C_a\cap C_b=\varnothing;}
  \]
- if \(\kappa\ne0\), then
  \[
  \boxed{
  r^2=-\frac{4\kappa}{(a-b)^2},
  }
  \tag{7}
  \]
  so there are at most two possible residue values of \(r\).

For each allowed \(r\), equation (4) fixes \(y\).

## 4. The remaining coordinate has at most two values

With \(a,y,r\) fixed, equation \(E_a=0\) is a genuine quadratic in \(w\):
\[
-3w^2-3rw+\text{constant}=0.
\]
Because \(p>3\), its leading coefficient is nonzero.

Hence there are at most two possible \(w\)'s.

Consequently
\[
\boxed{
\#(C_a\cap C_b)(\overline{\mathbf F}_p)
\le4
}
\tag{8}
\]
on the live branch, and the actual physical residue intersection is a
subset of these four points.

At critical height, restoring integer lifts changes this only by
\(M^{o(1)}\).

## 5. No common component

Equation (8) immediately implies
\[
\boxed{
a\ne b,\ c^2\ne1
\Longrightarrow
C_a,\ C_b
\text{ share no positive-dimensional component.}
}
\tag{9}
\]

Thus the common-component alternative proposed in checkpoint 25 is
completely absent on the live cross-phase branch.

This is stronger than a generic Bézout statement: the intersection is at
most \(4\), not merely \(16\), and is empty for the pure cubic.

## 6. Physical interpretation of a common point

A point
\[
(y,w,r)\in C_a\cap C_b
\]
uses the same
\[
y,\qquad w,\qquad z=w+r
\]
for both slope records, while
\[
x_a=y+ar,\qquad x_b=y+br
\]
are different because \(a\ne b\), \(r\ne0\).

Thus the two physical records share three of their four root slots.

Such common-support coincidences are therefore far inside the
already-paid shared-root sector.  They cannot be the endpoint-disjoint
cross-phase obstruction.

This confirms that the live off-diagonal neutral-plane problem is a
**genuine rectangle/cycle problem between disjoint points of distinct
curves**, not hidden overlap of the curves themselves.

## 7. What remains

Checkpoint 30 removes only the identity/common-support possibility.

A physical \(C_4\) may use
\[
q_1,q_2\in C_a,\qquad
q_3,q_4\in C_b
\]
at four different parameter points.  The cross-cofactor phase can still be
coherent on such a sparse rectangle family.

The next theorem must therefore use the paired determinant / trace
relation itself.

The cleanest successor is:

> fix two distinct slopes \(a\ne b\) and one neutral plane.  Write the
> first nontrivial paired trace in the physical parameters of \(C_a\) and
> \(C_b\).  Classify its identity components.  Any identity component
> forced by shared physical roots is already paid by the present theorem
> and A05; the remaining endpoint-disjoint component should be
> zero-dimensional or carry a nonconstant Jacobi/cofactor phase.

No global STATUS.md or HANDOFF.md edit is made.
