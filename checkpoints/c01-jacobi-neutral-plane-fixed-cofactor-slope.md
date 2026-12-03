# C01 checkpoint 24 — affine Jacobi-neutral planes have only linear mass at one fixed cofactor slope

**Status: PROVED two-phase sparsity theorem. Scalar eighth remains OPEN.**

The beta-zero quadratic Jacobi factor is neutral on any affine natural-code
plane
\[
k\equiv c\Tau+d\pmod p,
\tag{1}
\]
because for two records in the same plane
\[
\Delta k=c\,\Delta\Tau
\]
and hence
\[
\chi_p\!\left((\Delta k)^2-(\Delta\Tau)^2\right)
=
\chi_p(c^2-1)
\]
off the square-neutral values.

This checkpoint proves that such a neutral plane cannot also concentrate on
one A01/B01 cofactor direction.

Work in depressed coordinates
\[
P_\kappa(X)=X^3+\kappa X.
\]
Fix a good first prime \(p>3\) dividing the common nonzero exact level \(D\),
and work on the standard generic chart
\[
j=x-y\ne0,\qquad
j'=z-w\ne0.
\]

Fix
\[
\boxed{
a=\frac{j}{j'}\pmod p
}
\tag{2}
\]
and the neutral-plane data
\[
\boxed{
k-c\Tau\equiv d\pmod p.
}
\tag{3}
\]

Assume
\[
a\notin\{0,\pm1\},
\qquad
a^3\ne1.
\tag{4}
\]
The current prime pool may impose \(p\equiv11\pmod{12}\), in which case
the only cube root of \(1\) is \(1\), so (4) is automatic from the generic
slope cleanup.

Then the number of cleaned physical records in one fixed
\[
(p,D,a,c,d)
\]
cell is
\[
\boxed{O(n)}
\tag{5}
\]
with an absolute constant depending only on the fixed cubic degree.

Since every conditional record carries base mass at most \(n^{-2}\), one
such joint neutral-plane / cofactor-slope cell has total physical mass
\[
\boxed{O(n^{-1}).}
\tag{6}
\]

Equivalently, any beta-zero Jacobi-neutral plane with fixed-power excess
must be broad in the genuine cofactor slope, and therefore broad in
\[
a-a^{-1}
\]
up to the usual two-to-one fibres.

---

## 1. Parameterize by the second chord gap

Put
\[
r=z-w\ne0.
\]
The fixed cofactor slope gives
\[
x-y=ar.
\]
Thus
\[
\boxed{
x=y+ar,\qquad z=w+r.
}
\tag{7}
\]

Because \(p\mid D\), the exact level equation reduces modulo \(p\) to
\[
P_\kappa(y+ar)-P_\kappa(y)
=
P_\kappa(w+r)-P_\kappa(w).
\]

Divide by \(r\ne0\).  After multiplying by \(1\) to clear the harmless
normalization, the fixed-level secant surface is the affine quadric
\[
\boxed{
\begin{aligned}
E_a(y,w,r)
={}&
3a y^2-3w^2
+3a^2ry-3rw\\
&+(a^3-1)r^2
+(a-1)\kappa
=0.
\end{aligned}
}
\tag{8}
\]

This is the exact modular fixed-level equation after the slope has been
fixed.

---

## 2. The affine neutral plane is a second quadric

The natural coordinates are
\[
\Tau=x^2+y^2+z^2+w^2,
\]
\[
k=x^2-y^2-z^2+w^2.
\]

Substitute (7) into
\[
k-c\Tau=d.
\]
One obtains
\[
\boxed{
\begin{aligned}
L_{a,c,d}(y,w,r)
={}&
-2c(y^2+w^2)\\
&+2a(1-c)ry
-2(1+c)rw\\
&+\bigl((1-c)a^2-(1+c)\bigr)r^2-d
=0.
\end{aligned}
}
\tag{9}
\]

So a record in one joint cell lies on
\[
E_a=L_{a,c,d}=0
\]
inside \(\mathbb A^3_{y,w,r}\).

---

## 3. The fixed-level secant quadric is irreducible

Homogenize (8) in a variable \(t\).  The symmetric matrix of the quadratic
form in \((y,w,r,t)\) has determinant
\[
\boxed{
-\frac94\,
a\kappa\,
(a-1)^2
(a^2+a+1).
}
\tag{10}
\]

When \(\kappa\ne0\), assumptions (4) make this determinant nonzero, so the
projective quadric has rank four and is irreducible.

When
\[
\kappa=0
\]
(the pure-cubic case), the \(3\times3\) homogeneous block in
\((y,w,r)\) has determinant
\[
\boxed{
-\frac94\,
a(a-1)(a^2+a+1).
}
\tag{11}
\]
Under (4) this has rank three.  A quadratic polynomial factoring into two
affine linear factors has homogenized rank at most two.  Hence the pure
cubic secant quadric is also irreducible.

Therefore
\[
\boxed{
E_a\text{ is irreducible under (4).}
}
\tag{12}
\]

---

## 4. The neutral-plane quadric cannot contain the secant surface

If the common zero set of \(E_a\) and \(L_{a,c,d}\) had a two-dimensional
component, irreducibility of \(E_a\) would force
\[
L_{a,c,d}=\gamma E_a
\]
for some scalar \(\gamma\).

Compare the \(y^2\) and \(w^2\) coefficients.

For \(E_a\), their ratio is
\[
\frac{3a}{-3}=-a.
\]
For \(L_{a,c,d}\), the two coefficients are equal:
\[
-2c,\qquad -2c.
\]

If
\[
c\ne0,
\]
proportionality therefore forces
\[
-a=1,
\]
i.e.
\[
a=-1,
\]
excluded by (4).

If
\[
c=0,
\]
both \(y^2,w^2\) coefficients of \(L\) vanish while those of \(E_a\) do not,
so proportionality is impossible.

Thus
\[
\boxed{
E_a\not\mid L_{a,c,d}.
}
\tag{13}
\]

Consequently their intersection has dimension at most one.

By Bézout, its projective degree is at most
\[
\boxed{2\cdot2=4.}
\tag{14}
\]

---

## 5. Intersect the algebraic curve with the physical root set

Let
\[
A_p\subset\mathbf F_p
\]
be the retained physical root-residue set.  The score-injective first-prime
cleanup implies
\[
|A_p|=n
\]
up to already-paid deletions, and in particular one retained root residue
corresponds to only one physical root.

Every physical solution of (8)--(9) also satisfies
\[
y,w,x=y+ar,z=w+r\in A_p.
\tag{15}
\]

Decompose the degree-\(\le4\) curve
\[
E_a\cap L_{a,c,d}
\]
into irreducible components.

On any one-dimensional component, at least one of the four physical root
coordinate functions
\[
y,\quad w,\quad x=y+ar,\quad z=w+r
\]
is nonconstant.  Otherwise all four roots would be constant and the
component would be zero-dimensional.

Choose one nonconstant physical root coordinate \(X\) on that component.
For every fixed value
\[
X=\xi,
\]
the component is not contained in the hyperplane \(X=\xi\), so Bézout
bounds the fibre by the degree of the component, at most four.

Since
\[
\xi\in A_p
\]
has only \(n\) choices, that component contributes at most
\[
4n
\]
physical residue points.

There are at most four components in total.  Hence
\[
\boxed{
\#\{\text{physical residue records in one }(a,c,d)\text{ cell}\}
\le16n+O(1).
}
\tag{16}
\]

On the retained score-injective root core, residue tuples lift uniquely to
physical root tuples.  Under the looser repository convention one may
replace the absolute constant by \(M^{o(1)}\); either way
\[
\boxed{
\#\text{records}\ll n\,M^{o(1)}.
}
\tag{17}
\]

This proves (5).

---

## 6. Convert slope breadth to cofactor-phase breadth

On the original equal-row first-prime cell, the cofactor phase is
\[
\lambda_{\rm cof}=a-a^{-1}.
\tag{18}
\]

For fixed \(\lambda_{\rm cof}\), the slope satisfies
\[
a^2-\lambda_{\rm cof}a-1=0,
\]
so
\[
\boxed{
a\mapsto a-a^{-1}
\text{ has fibres of size at most two.}
}
\tag{19}
\]

Therefore one fixed Jacobi-neutral plane and one fixed cofactor phase carry
only
\[
O(nM^{o(1)})
\]
physical records, hence only target-scale conditional mass.

A neutral plane with mass
\[
n^{-\!1+\delta}
\]
for fixed \(\delta>0\) must realize
\[
n^{\delta-o(1)}
\]
distinct cofactor phases.

This is a genuine **two-phase dichotomy**:

- beta-zero quadratic Jacobi phase may become constant on an affine
  \((\Tau,k)\) plane;
- but then any fixed cofactor phase is already sparse at the target scale.

---

## 7. Sharpness / controls

The A08 critical affine fixed-level family has one fixed cofactor slope
\[
a
\]
and linearly many active records, so the \(O(n)\) scale in (17) is sharp.

That family does **not** lie in one affine Jacobi-neutral
\[
k-c\Tau=d
\]
plane: its \(\Tau\) coordinate is quadratic in the family parameter while
\(k\) is linear.

Thus it does not contradict checkpoint 24 and confirms why the neutral-plane
condition is essential.

Likewise A08.20 remains a mandatory control: broad cofactor phase by itself
is not cancellation.  The theorem here only proves that the two signed
degeneracies cannot concentrate simultaneously in one heavy cell.

---

## 8. What remains

Checkpoint 24 does not yet sum over many slopes \(a\).

A heavy neutral plane may distribute its mass among
\[
n^{\delta}
\]
or more cofactor phases, and arbitrary physical weights can in principle
select one character sign.

The next signed target is therefore narrower than either old obstruction:

> estimate the cofactor-phase operator **restricted to one beta-zero
> Jacobi-neutral affine plane**, using the fact that every phase fibre has
> target-scale mass \(O(n^{-1+o(1)})\).

Possible routes:

1. combine this fibre cap with the existing C01 determinant-phase / even-trace
   operator;
2. use the exact canonical determinant formula
   \[
   \Omega
   =
   aUh(3T+6Vh+3UVp-h^2)+Vp(6T+6Vh+3UVp-h^2)
   \]
   to show a phase-aligned heavy subset forces a bounded-degree determinant
   collision;
3. square the restricted operator and use the neutral-plane quadrics
   (8)--(9) as the first genuine \(C_4\) relation.

No global STATUS.md or HANDOFF.md edit is made.
