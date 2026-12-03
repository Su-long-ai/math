# C01 checkpoint — matched product-difference hyperbolas cut every fixed row-score potential curve in O(1)

**Status: PROVED exact matched-\((\tau,c)\) local theorem for the native four-state carrier. Scalar eighth remains OPEN only in the remaining row/coherence aggregation.**

The live C01 owner task is the true four-state difference code
\[
(\tau,c)
=
\bigl(D-C,\ (A'-A)(B'-B)\bigr)
\]
on the thin-original-row / broad-alternate-score remainder.

The previous C01 checkpoint proves that for one fixed original row \(h\) and
one fixed alternate score \(D\), the physical potential pairs
\[
(A',B')
\]
form a bounded-degree graph, not a Cartesian product.

This checkpoint proves the stronger geometric fact needed for a matched
difference label:

> Fix
> \[
> h\ne0,\quad D,\quad A_0,\quad B_0,\quad c.
> \]
> Then the physical conditional records in original row \(h\), alternate
> score \(D\), and satisfying
> \[
> (A'-A_0)(B'-B_0)=c
> \]
> form a zero-dimensional algebraic set of uniformly bounded degree.

For the depressed cubic normalization one may take the explicit residue
bound
\[
\boxed{\#\{\text{geometric target records}\}\le108.}
\tag{1}
\]

Thus, fixing one source physical state \(q\), one target original row \(h\),
and one native matched label \((\tau,c)\) leaves only \(O_P(1)\) target
states.  No Cartesian MPSS envelope is needed inside one original row.

The proof has **no exceptional hyperbola component**: the row-score curve
and a translated multiplicative hyperbola have no common point at infinity.

---

## 1. Depressed-coordinate equations

Work over the algebraic closure of a good first-prime field of
characteristic \(>3\), with
\[
P_\kappa(X)=X^3+\kappa X.
\]

For a target conditional record
\[
r=(x,y,z,w)
\]
fix the original row
\[
P_\kappa(x)-P_\kappa(y)=h,
\qquad
P_\kappa(z)-P_\kappa(w)=h,
\tag{2}
\]
and the alternate pair score
\[
P_\kappa(x)+P_\kappa(w)=D.
\tag{3}
\]

The other alternate pair automatically has the same score:
\[
P_\kappa(y)+P_\kappa(z)
=
P_\kappa(x)-h+P_\kappa(w)+h
=
D.
\tag{4}
\]

After the standard nonzero affine scaling of A01's quadratic pair
potential, write
\[
A'=x^2+w^2,
\qquad
B'=y^2+z^2.
\tag{5}
\]

Fix arbitrary constants
\[
A_0,\ B_0,\ c
\]
and impose
\[
\boxed{
(A'-A_0)(B'-B_0)=c.
}
\tag{6}
\]

Any constant/nonzero scalar in the repository's native \(\Phi\)-normalization
is absorbed into \(A_0,B_0,c\), so (6) is exactly the same geometric
condition.

---

## 2. Homogenization

Introduce projective coordinate \(T\).  The four equations are

\[
F_1
=
x^3-y^3+\kappa(x-y)T^2-hT^3=0,
\tag{7}
\]

\[
F_2
=
z^3-w^3+\kappa(z-w)T^2-hT^3=0,
\tag{8}
\]

\[
F_3
=
x^3+w^3+\kappa(x+w)T^2-DT^3=0,
\tag{9}
\]

and

\[
F_4
=
\bigl(x^2+w^2-A_0T^2\bigr)
\bigl(y^2+z^2-B_0T^2\bigr)
-cT^4
=0.
\tag{10}
\]

Their degrees are
\[
3,\ 3,\ 3,\ 4.
\]

---

## 3. There is no point at infinity

Set
\[
T=0.
\]

Equations (7)--(9) become
\[
x^3=y^3,
\qquad
z^3=w^3,
\qquad
x^3+w^3=0.
\tag{11}
\]

A projective solution cannot have \(x=0\): then \(y=w=z=0\), impossible.
Thus
\[
x,w\ne0.
\]

Put
\[
r=\frac wx.
\]
Then
\[
r^3=-1.
\tag{12}
\]

Suppose the first quadratic factor of (10) vanished:
\[
x^2+w^2=0.
\]
Then
\[
r^2=-1.
\]
Combining with (12),
\[
r^3=r\,r^2=-r=-1,
\]
hence
\[
r=1,
\]
contradicting
\[
r^2=-1
\]
in odd characteristic.

Therefore
\[
\boxed{x^2+w^2\ne0.}
\tag{13}
\]

Likewise, from
\[
y^3=x^3,\qquad z^3=w^3,
\]
the ratio
\[
z/y
\]
also has cube \(-1\).  The same argument gives
\[
\boxed{y^2+z^2\ne0.}
\tag{14}
\]

But the leading homogeneous part of (10) is
\[
(x^2+w^2)(y^2+z^2)=0,
\]
contradicting (13)--(14).

Hence
\[
\boxed{
V(F_1,F_2,F_3,F_4)\cap\{T=0\}
=
\varnothing.
}
\tag{15}
\]

This holds for every \(A_0,B_0,c\), including \(c=0\).

---

## 4. Zero-dimensionality and Bézout

If the affine intersection had a positive-dimensional component, its
projective closure would be a positive-dimensional projective variety inside
the affine chart \(T\ne0\).

A positive-dimensional projective subvariety cannot be contained in an
affine open set; equivalently, its projective closure must meet the
hyperplane at infinity.

Equation (15) rules this out.

Therefore the intersection is zero-dimensional.

By the projective Bézout degree bound,
\[
\deg V(F_1,F_2,F_3,F_4)
\le
3\cdot3\cdot3\cdot4
=
\boxed{108}.
\tag{16}
\]

So the number of geometric residue records, counted without multiplicity, is
at most 108.

All endpoint-disjoint, exact-level, first-prime, A02/B03/B09, orientation
and root-core restrictions only delete points.

At the usual critical-scale literal-lift resolution the bound becomes
\[
\boxed{
M^{o(1)}
}
\tag{17}
\]
physical records.

---

## 5. Native matched-(tau,c) interpretation

Fix one source conditional state
\[
q
\]
with alternate score
\[
C(q)=C
\]
and potentials
\[
(A(q),B(q))=(A_0,B_0).
\]

Fix a target original row \(h\) and the native score difference
\[
\tau.
\]

Then the target alternate score is fixed:
\[
D=C+\tau.
\tag{18}
\]

Fix also the native potential-product difference
\[
c
=
(A(r)-A(q))(B(r)-B(q)).
\tag{19}
\]

Sections 1--4 apply with exactly these constants.  Hence
\[
\boxed{
\#\{r\in\text{row }h:
\operatorname{label}(q,r)=(\tau,c)\}
\le
108M^{o(1)}.
}
\tag{20}
\]

The same statement holds after interchanging source and target.

This is the exact matched-label local theorem requested by the current C01
owner routing.

---

## 6. Fixed row-pair weighted operator

Restrict source rows to one fixed row \(g\) of size
\[
N_g=G
\]
and target rows to one fixed row \(h\) of size
\[
N_h=H.
\]

Every conditional state in row \(g\) has the original positive A01 atom
weight
\[
b_q=\frac1{n^2G},
\]
and every target state has
\[
b_r=\frac1{n^2H}.
\]

For arbitrary unit phases \(u_{q,r}\), define the matched-label operator
\[
K_{\tau,c}^{g,h}(q,r)
=
1_{\{\operatorname{label}(q,r)=(\tau,c)\}}
u_{q,r}\sqrt{b_qb_r}.
\tag{21}
\]

By (20), the support matrix has row and column degree
\[
O_P(M^{o(1)}).
\]

Every nonzero entry has modulus
\[
\frac1{n^2\sqrt{GH}}.
\]

Schur gives
\[
\boxed{
\|K_{\tau,c}^{g,h}\|_{2\to2}
\ll
\frac{M^{o(1)}}{n^2\sqrt{GH}}.
}
\tag{22}
\]

Thus one fixed original row-pair and one genuine native difference label are
already much smaller than the Cartesian positive envelope.

No phase cancellation is needed for (22).

---

## 7. All target rows in one dyadic bin

Now keep one source state \(q\), but allow every target row with
\[
N_h\asymp H.
\]

Since
\[
\sum_hN_h\le n^2,
\]
the number of such target rows is at most
\[
O(n^2/H).
\tag{23}
\]

By (20), each target row contributes only \(O_P(M^{o(1)})\) target states for
fixed \((q,\tau,c)\).

Hence the row \(\ell^1\)-sum of the square-root-weighted kernel is at most
\[
\frac{M^{o(1)}}{H\sqrt{GH}}.
\tag{24}
\]

The reverse column sum, allowing all source rows with size \(\asymp G\), is
at most
\[
\frac{M^{o(1)}}{G\sqrt{GH}}.
\tag{25}
\]

Therefore the complete matched-\((\tau,c)\) operator between the two dyadic
original-row bins obeys
\[
\boxed{
\|K_{\tau,c}^{G,H}\|_{2\to2}
\ll
\frac{M^{o(1)}}{GH}.
}
\tag{26}
\]

Again, arbitrary physical phases are allowed.

---

## 8. Exact limitation

Equation (26) is a theorem for **one matched native difference label**.

The full native four-state variance sums many \((\tau,c)\) labels after the
physical state has already been duplicated into its possible partners.

Therefore one may not direct-sum (26) for free: doing so would repeat the
same endpoint-replication mistake identified earlier for exact \(J\), exact
carry, and Mellin labels.

This checkpoint closes the local matched-label geometry.

The remaining C01 task is exactly the owner-routed one:

> retain the matched-\((\tau,c)\) signed structure before coherence across
> different labels is lost.

The row-conditioned cofactor/Jacobi phase is the natural next coordinate;
another positive fixed-fibre theorem is no longer needed.

No global STATUS/HANDOFF edit is made.
