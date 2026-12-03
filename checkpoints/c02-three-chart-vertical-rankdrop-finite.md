# C02 checkpoint — three Jacobian charts leave only finitely many first shapes with a vertical rank-drop component

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact vertical-component reduction for the shortest two-edge germ map. Scalar eighth remains OPEN.

This continues:

- \`c02-explicit-two-edge-jacobian-factorization.md\`;
- \`c02-five-coefficient-two-edge-rank-cover.md\`.

The old four-coefficient chart used
\[
(c_2,c_5,c_8,c_{11}).
\]
The five-coefficient checkpoint added \(c_{14}\) and showed that the two
corresponding \(4\times4\) Jacobian minors have no common **divisor** on the
live shape chart.

Here we add \(c_{17}\) and prove a stronger projection statement:

> Apart from an absolute finite menu of first-edge shapes, the simultaneous
> rank-drop set of the three natural Jacobian charts contains no
> positive-dimensional family in the second-edge shape.

So a shortest-theta obstruction cannot have one fixed first shape and a
curve's worth of second shapes, except at finitely many explicit algebraic
first shapes.

This does **not** yet rule out a graph-like critical curve whose two shape
projections both move.  That is the remaining local germ frontier.

---

## 1. Three Jacobian minors

Work first in the pure-cube slice \(D_c=0\), \(K=1\).  This is sufficient
for the divisorial/top-degree calculation because the first checkpoint proved
that the original \((c_2,c_5,c_8,c_{11})\) Jacobian is independent of
\(D_c\), and every coefficient is a fixed bounded-degree rational function
for a general cubic.

Let
\[
\Delta_{11}
=
\det
\frac{\partial(c_2,c_5,c_8,c_{11})}
{\partial(B_1,L_1,B_2,L_2)},
\]
\[
\Delta_{14}
=
\det
\frac{\partial(c_2,c_5,c_8,c_{14})}
{\partial(B_1,L_1,B_2,L_2)},
\]
\[
\Delta_{17}
=
\det
\frac{\partial(c_2,c_5,c_8,c_{17})}
{\partial(B_1,L_1,B_2,L_2)}.
\]

After clearing the standard \(B_1B_2\) denominator powers and taking primitive
numerators, their total degrees are respectively
\[
18,\qquad22,\qquad26.
\]

Exact multivariate gcd gives, pairwise,
\[
\boxed{
\gcd(\Delta_{11},\Delta_{14})
=
\gcd(\Delta_{11},\Delta_{17})
=
\gcd(\Delta_{14},\Delta_{17})
=
(B_1+1)(B_2+1)
}
\tag{1}
\]
up to nonzero scalars and the already-cleared \(B_i\) denominator factors.

Since
\[
B_i+1=\alpha_i=\frac{j_i}{r_i},
\]
these common factors are precisely the already-deleted zero-companion-gap
lanes \(j_i=0\).

Thus the six-coefficient exact germ map
\[
(B_1,L_1,B_2,L_2)
\longmapsto
(c_2,c_5,c_8,c_{11},c_{14},c_{17})
\]
has no rank-drop divisor on the live shape chart.

---

## 2. Leading binary forms in the second shape

Remove the factors
\[
(B_1+1)(B_2+1)
\]
and denote the resulting primitive minors by
\[
H_{11},H_{14},H_{17}.
\]

View them as polynomials in the second shape
\[
(B_2,L_2)
\]
with coefficients in
\[
\mathbf Q[B_1,L_1].
\]

Their maximal total degrees in \((B_2,L_2)\) are
\[
8,\qquad10,\qquad12.
\]

Set
\[
L_2=zB_2
\]
and divide by the corresponding highest power of \(B_2\).  This gives binary
top forms
\[
q_{11}(z),\qquad q_{14}(z),\qquad q_{17}(z)
\]
of degrees
\[
4,\qquad5,\qquad6.
\]

If, for one fixed first shape \((B_1,L_1)\), two specialized plane curves
\(H_a=0,H_b=0\) share a positive-degree second-shape component, then the
highest homogeneous part of that common component divides both top forms.
Therefore the corresponding one-variable resultant must vanish.

---

## 3. Exact top-resultant factorization

Exact symbolic factorization gives
\[
\boxed{
\operatorname{Res}_z(q_{11},q_{14})
=
7\,B_1^{40}(B_1+L_1)^2
E_3(B_1,L_1)\,
R_{29}(B_1,L_1),
}
\tag{2}
\]
and
\[
\boxed{
\operatorname{Res}_z(q_{11},q_{17})
=
441\,B_1^{48}(B_1+L_1)^2
E_3(B_1,L_1)\,
R_{37}(B_1,L_1),
}
\tag{3}
\]
where
\[
\boxed{
E_3(B,L)
=
56B^2L-3B^2+56BL^2+20BL+32L^2,
}
\tag{4}
\]
while \(R_{29}\) and \(R_{37}\) are primitive nonzero polynomials of total
degrees \(29\) and \(37\).

Moreover
\[
\boxed{
\gcd(R_{29},R_{37})=1.
}
\tag{5}
\]

The factors
\[
B_1=0
\]
and
\[
B_1+L_1=0
\]
are already outside the live root-clean chart:
\[
B_1=0\iff h_1=0,
\]
while
\[
B_1+L_1
=
\frac{A_1-C_1}{C_1-D_1},
\]
so
\[
B_1+L_1=0\iff A_1=C_1.
\]

Thus, away from the cubic \(E_3=0\), any first shape that can support a
positive-dimensional common zero set of all three minors must lie in
\[
R_{29}=R_{37}=0.
\]

By (5) and Bézout, this is an absolute finite set (at most \(29\cdot37\)
projective intersection points, counting multiplicity).

---

## 4. The cubic \(E_3\) is not an actual common-component family

The remaining possible one-dimensional first-shape locus from the top forms
is \(E_3=0\).

First, \(E_3\) is absolutely irreducible.  Regard (4) as a quadratic in
\(L\).  Its discriminant is
\[
\boxed{
\operatorname{disc}_L(E_3)
=
112B^2(28B^2+26B+7).
}
\tag{6}
\]
The quadratic
\[
28B^2+26B+7
\]
has discriminant \(-108\ne0\), hence is not a square in
\(\overline{\mathbf Q}(B)\).  Therefore \(E_3\) is irreducible over the
algebraic closure.

Second, take the exact live point
\[
\boxed{
B_1=L_1=-\frac7{16}.
}
\tag{7}
\]
It satisfies \(E_3=0\), while
\[
B_1\ne0,-1,\qquad B_1+L_1\ne0.
\]

At this specialization, exact bivariate gcd in
\[
\mathbf Q[B_2,L_2]
\]
gives
\[
\boxed{
\gcd\!\left(
H_{11}\!\left(-\tfrac7{16},-\tfrac7{16},B_2,L_2\right),
H_{14}\!\left(-\tfrac7{16},-\tfrac7{16},B_2,L_2\right)
\right)
=1.
}
\tag{8}
\]

The condition that two bounded-degree plane polynomials share a component is
a Zariski-closed condition on their coefficients (equivalently, it is cut
out by the appropriate multivariate subresultant/Macaulay minors).
Equation (8) therefore proves that the entire irreducible curve \(E_3=0\)
is **not** contained in the actual common-component locus.

Hence only an absolute finite subset of \(E_3=0\) can support a
positive-dimensional common second-shape component.

---

## 5. Physical meaning of the cubic exceptional direction

Although \(E_3\) is not an actual common-component family, its physical form
is useful.

Write
\[
r=C-D,\qquad
h=A-B-C+D,\qquad
s=B-D.
\]
Then
\[
B=\frac hr,\qquad L=\frac sr.
\]

Multiplying \(E_3(B,L)=0\) by \(r^3\) gives the exact homogeneous identity
\[
56h^2s+56hs^2+r(-3h^2+20hs+32s^2)=0.
\]
Since
\[
-3h^2+20hs+32s^2
=-(h-8s)(3h+4s),
\]
the cubic is
\[
\boxed{
r(h-8s)(3h+4s)
=
56hs(h+s).
}
\tag{9}
\]
Also
\[
h+s=A-C,
\]
so the already-excluded factor \(B+L=0\) is exactly the collision
\(A=C\).

The curve is rational: putting
\[
\tau=L/B=s/h
\]
gives, on \(Bh\tau(1+\tau)\ne0\),
\[
\boxed{
B
=
\frac{3-20\tau-32\tau^2}
{56\tau(1+\tau)}.
}
\tag{10}
\]

Thus the top-degree degeneracy itself is only a one-parameter exact direction
lane, not a hidden two-dimensional shape family.

---

## 6. Vertical-component theorem

Combine Sections 3--4.

There exists an absolute finite set
\[
\mathcal E_{\rm first}
\]
of live first-edge shapes such that for every
\[
(B_1,L_1)\notin\mathcal E_{\rm first},
\]
the simultaneous second-shape system
\[
\boxed{
H_{11}=H_{14}=H_{17}=0
}
\tag{11}
\]
has no positive-dimensional component in
\[
(B_2,L_2).
\]

Equivalently:
\[
\boxed{
\text{outside finitely many first shapes, the simultaneous rank-drop
fibre in the second shape is zero-dimensional.}
}
\tag{12}
\]

All degrees are absolute, so the number of isolated second-shape solutions
is also bounded by an absolute constant.

For any exceptional first shape, fixing one physical graph boundary and the
nonzero exact edge level leaves only \(O_P(1)\) physical first-edge
realizations by the existing exact-shape completion theorem.  Hence the
finite menu itself cannot create an unbounded rooted first-edge fibre.

---

## 7. Scope and successor

This checkpoint removes:

- a vertical rank-drop surface;
- the old interpretation of \(\Delta_2=0\) as a broad second-edge
  factorization freedom;
- the low-degree top-form cubic as a genuine common-component family.

It does **not** yet rule out a graph-like critical curve
\[
(B_1,L_1)\longmapsto(B_2,L_2)
\]
on which both shape projections move.

That is now the exact shortest-theta residual.

The highest-value successor is to add the already-proved exact turn colour
\(D\) to this critical correspondence and prove one of:

1. every graph-like simultaneous-rank-drop component has nonconstant \(D\),
   with bounded \(D\)-fibres; or
2. the exact composite germ is nonconstant on every such component.

Either statement, combined with the fixed-boundary exact-\(D\)
\(M^{o(1)}\) decoder, would make the full shortest-theta arm colour locally
subpower even on the critical locus.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
