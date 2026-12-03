# C02 checkpoint — adding c14 removes every codimension-one two-edge exact-factorization exception

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED codimension-at-least-two critical locus for the two-edge exact-jet map, uniformly for every fixed cubic and nonzero exact level. Scalar eighth remains OPEN.

C02's previous checkpoint writes the four-coordinate Jacobian
\[
J_{11}:=
\det\frac{\partial(c_2,c_5,c_8,c_{11})}
{\partial(B_1,L_1,B_2,L_2)}
\]
as
\[
\boxed{
J_{11}
=
\frac{4K^{10}(B_1+1)(B_2+1)}
{B_1^{13}B_2^{13}}
\,F(B_1,L_1,B_2,L_2),
}
\tag{1}
\]
where \(K=9a^2t\ne0\) and \(F\) is a degree-16 pure-shape polynomial, independent of
\[
D_c=3ac-b^2.
\]

Exact factorization over
\[
\mathbf Q[B_1,L_1,B_2,L_2]
\]
shows that
\[
\boxed{F\ \text{is irreducible}.}
\tag{2}
\]

Now add one higher exact Laurent coefficient and define
\[
J_{14}:=
\det\frac{\partial(c_2,c_5,c_8,c_{14})}
{\partial(B_1,L_1,B_2,L_2)}.
\]

For every fixed \(D_c\), the two live minors \(J_{11}\) and \(J_{14}\) have no common hypersurface component.

Consequently the five-coordinate exact-jet map
\[
\boxed{
\mathcal J_{2,14}:
(B_1,L_1,B_2,L_2)
\longmapsto
(c_2,c_5,c_8,c_{11},c_{14})
}
\tag{3}
\]
has rank four outside an algebraic set of codimension at least two on the live B04 shape chart.

Thus the old universal hypersurface
\[
F=0
\]
is **not** a genuine codimension-one exact-factorization obstruction. It is only the critical hypersurface of the first four chosen output coordinates.

---

## 1. The only hypersurface factor of \(J_{11}\) is irreducible \(F\)

The displayed factors
\[
B_i+1=\alpha_i
\]
are nonlive zero-companion-gap lanes, and
\[
B_i=\alpha_i-1
\]
are denominator factors already excluded by the nonreflection chart.

After removing them, exact factorization of the numerator of \(J_{11}\) has one remaining factor:
\[
F,
\]
with
\[
\deg F=16,\qquad
\deg_{B_i}F=8,\qquad
\deg_{L_i}F=4,
\]
and \(F\) is irreducible over \(\mathbf Q\).

Therefore any live codimension-one component common to \(J_{11}=0\) and another Jacobian minor must be the whole hypersurface
\[
F=0.
\tag{4}
\]

---

## 2. A live rational point on \(F=0\)

On the repeated-shape diagonal
\[
(B_1,L_1)=(B_2,L_2)=(B,L),
\]
the previous checkpoint gives
\[
F(B,L,B,L)
=
-6B^{11}\left(3L^2+3BL-B\right).
\tag{5}
\]

Choose
\[
\boxed{
B=-\frac32,\qquad L=1.
}
\tag{6}
\]

Then
\[
3L^2+3BL-B
=
3-\frac92+\frac32
=
0,
\]
so (6) lies on \(F=0\).

It is live:
\[
B\ne0,\qquad B+1=-\frac12\ne0.
\tag{7}
\]

Thus (6) is an exact rational live witness on the old Jacobian hypersurface.

---

## 3. The \(c_{14}\) minor is nonzero at that point for every cubic

C02's higher-jet diagonal calculation gives
\[
J_{14}(B,L;B,L)
=
\frac{12K^{11}(B+1)^2}{B^{17}}\,Q(B,L),
\tag{8}
\]
where
\[
\begin{aligned}
Q(B,L)={}&
48B^3L-19B^3
+144B^2L^2+88B^2L-45B^2\\
&+96BL^3+222BL^2-38BL
+96L^3.
\end{aligned}
\tag{9}
\]

Crucially, the diagonal formula (8) is exactly independent of \(D_c\).

At (6),
\[
Q\!\left(-\frac32,1\right)
=
-\frac98.
\tag{10}
\]

Therefore
\[
\boxed{
J_{14}
\left(-\frac32,1;-\frac32,1\right)
=
\frac{16384}{4782969}\,K^{11}
\ne0.
}
\tag{11}
\]

This holds for every fixed cubic and every nonzero exact level.

---

## 4. No common live hypersurface

Suppose for some fixed cubic parameter \(D_c=D_0\) that
\[
J_{11}=J_{14}=0
\]
shared a live hypersurface component.

By Section 1, that component must be
\[
F=0.
\]

Hence \(J_{14}\) would vanish identically on \(F=0\).

But the live point (6) belongs to \(F=0\), while (11) gives
\[
J_{14}\ne0.
\]

Contradiction.

Thus for every \(D_0\),
\[
\boxed{
\gcd_{\rm live}(J_{11},J_{14})=1
}
\tag{12}
\]
in codimension one.

Equivalently,
\[
\boxed{
\operatorname{codim}_{\rm shape}
\{\operatorname{rank}D\mathcal J_{2,14}<4\}
\ge2
}
\tag{13}
\]
on the live four-dimensional shape space.

---

## 5. Exact/full-series consequence

Exact equality of two-edge B04 composites implies equality of every Laurent coefficient, hence in particular of the five coordinates in (3).

A positive-dimensional exact factorization family can therefore lie only in the rank-drop set of (3).

Equation (13) shows that the previously visible codimension-one exceptional hypersurface is gone once \(c_{14}\) is retained.

This is stronger than merely removing the repeated-shape diagonal:

\[
\boxed{
\text{there is no live codimension-one exact-factorization family anywhere in shape space.}
}
\tag{14}
\]

Any surviving exact-factorization family must lie in a codimension-at-least-two critical variety.

---

## 6. Interface with the shortest theta

The five-thirds branch supplies a root-private common-boundary length-two theta with
\[
L=n^{\chi+o(1)}
\]
arms.

C02 already proves:
- fixed exact turn \(D\) has only \(M^{o(1)}\) physical arm lifts;
- generic exact composite germ is two-sided locally \(M^{o(1)}\)-bounded;
- voltage levels are proper bounded-degree conditions in the shortest-path code.

Equation (13) means that the exceptional exact-germ branch now requires **two independent algebraic conditions in the four shape variables**, not one.

So the remaining local task is no longer “avoid one Jacobian hypersurface”. The live critical family has already lost two dimensions before the exact-\(D\) decoder and common-boundary constraints are inserted.

---

## 7. Successor

Add \(c_{17}\) and study the common zero set of
\[
J_{11},\qquad J_{14},\qquad
J_{17}:=
\det\frac{\partial(c_2,c_5,c_8,c_{17})}
{\partial(B_1,L_1,B_2,L_2)}.
\]

The next falsifiable target is:
\[
\boxed{
\operatorname{codim}_{\rm shape}
\{J_{11}=J_{14}=J_{17}=0\}\ge3
}
\tag{15}
\]
on the live chart, or an explicit classification of every codimension-two component.

If (15) holds, the fixed-boundary length-two physical path variety should intersect the exact-factorization critical set only in a finite bounded-degree menu, making the full shortest-theta exact-germ colour locally finite without a generic/exceptional split.

No global STATUS.md or HANDOFF.md edit is made.
