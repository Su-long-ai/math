# C03 checkpoint 121 — the derivative grid forces same-center two-direction flat physical parallelograms

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED second-order compression of the C01 discrete-derivative inverse. Scalar eighth remains OPEN at cubic rigidity / exact-carrier extraction for the resulting flat physical parallelograms.

C01 checkpoint c01-popular-lift-direction-discrete-label-derivative.md
reduces the doubly-nonexpanding terminal branch to one fixed nonzero canonical
lift direction
\[
d_*
\]
and near-linearly many distinct exact translations \(v\), each supporting a
near-linear base set \(S_v\) on which
\[
\partial_{d_*}F_{e_0}(s)
=
\partial_{d_*}F_f(s+v).
\tag{1}
\]

Here \(F_e=(\zeta_e,\nu_e)\) is the genuine physical one-port label and
\[
\partial_dF(x)=F(x+d)F(x)^{-1}
\]
in
\[
G_q=\mathbf F_q\times\mathbf F_q^\times.
\]

Pair two translation classes with a large common base domain.  The anchor
derivative cancels completely.

There exist two distinct exact translations
\[
v\ne w
\]
with
\[
\delta:=v-w\ne0,\pm d_*,
\tag{2}
\]
and a set of
\[
\boxed{K^{1-o(1)}}
\]
base records \(s\) such that, putting
\[
y=s+w,
\]
all four physical strip records
\[
\boxed{
y,\quad y+d_*,\quad y+\delta,\quad y+d_*+\delta
}
\tag{3}
\]
are present, globally root-private, and satisfy the same-center identity
\[
\boxed{
\partial_{d_*}F_f(y+\delta)
=
\partial_{d_*}F_f(y).
}
\tag{4}
\]

Equivalently, on every retained physical parallelogram,

### exact score curvature
because the canonical lift state is affine in the exact score,
\[
\boxed{
S(y+d_*+\delta)-S(y+\delta)-S(y+d_*)+S(y)=0
}
\tag{5}
\]
literally over the integers;

### additive physical-label curvature
\[
\boxed{
\zeta_f(y+d_*+\delta)-\zeta_f(y+\delta)
-\zeta_f(y+d_*)+\zeta_f(y)=0
}
\tag{6}
\]
in \(\mathbf F_q\);

### multiplicative physical-label curvature
\[
\boxed{
\frac{
\nu_f(y+d_*+\delta)\nu_f(y)
}{
\nu_f(y+\delta)\nu_f(y+d_*)
}
=1
}
\tag{7}
\]
in \(\mathbf F_q^\times\).

Thus the terminal structured branch contains a near-linear family of
literal exact-score parallelograms on which the full genuine cubic
one-port label is also flat to second order.

This is strictly more canonical than the original existential critical
shift, and it no longer contains the anchor center \(e_0\).

---

## 1. Input from C01

For the fixed nonzero direction \(d_*\), C01 produces a family
\[
\mathcal V
\]
of distinct exact translations \(v\) with
\[
|\mathcal V|=K^{1-o(1)}
\tag{8}
\]
and, for each \(v\in\mathcal V\), a base set
\[
S_v
\]
of size
\[
|S_v|=K^{1-o(1)}
\tag{9}
\]
such that
\[
s,\ s+d_*,\ s+v,\ s+d_*+v
\]
are retained physical strip records and (1) holds.

The base universe has only
\[
K^{1+o(1)}
\]
records.

---

## 2. Two translations have a near-linear overlap

For a base record \(s\), put
\[
r(s)=\#\{v\in\mathcal V:s\in S_v\}.
\]

Then
\[
\sum_s r(s)
=
\sum_v|S_v|
=
K^{2-o(1)}.
\tag{10}
\]

Cauchy over a \(K^{1+o(1)}\)-point base universe gives
\[
\sum_s r(s)^2
\ge
K^{3-o(1)}.
\tag{11}
\]

But
\[
\sum_{v,w}|S_v\cap S_w|
=
\sum_s r(s)^2.
\tag{12}
\]

The diagonal \(v=w\) contributes only
\[
\sum_v|S_v|
=
K^{2+o(1)}.
\tag{13}
\]

Hence
\[
\sum_{v\ne w}|S_v\cap S_w|
=
K^{3-o(1)}.
\tag{14}
\]

There are only \(K^{2+o(1)}\) ordered translation pairs, so some
\[
v\ne w
\]
has
\[
\boxed{
|S_v\cap S_w|
=
K^{1-o(1)}.
}
\tag{15}
\]

---

## 3. Remove the finitely many degenerate translation pairs

We also need
\[
\delta=v-w\ne\pm d_*.
\]

For each fixed \(w\), there are at most two translations
\[
v=w\pm d_*
\]
which violate this.

Thus all pairs with
\[
v-w\in\{0,\pm d_*\}
\]
contribute at most
\[
O(K)\cdot K
=
K^{2+o(1)}
\]
to the intersection sum.

This is negligible compared with (14).

Therefore the pair in (15) may be chosen with (2).

For such a pair, the four lift states in (3) are distinct.

Global strip root privacy then makes the corresponding four physical
records pairwise root-disjoint.

---

## 4. Anchor cancellation

Take
\[
s\in S_v\cap S_w.
\]

Equation (1) for \(v\) and \(w\) gives
\[
\partial_{d_*}F_{e_0}(s)
=
\partial_{d_*}F_f(s+v),
\tag{16}
\]
\[
\partial_{d_*}F_{e_0}(s)
=
\partial_{d_*}F_f(s+w).
\tag{17}
\]

Hence
\[
\boxed{
\partial_{d_*}F_f(s+v)
=
\partial_{d_*}F_f(s+w).
}
\tag{18}
\]

Put
\[
y=s+w,\qquad \delta=v-w.
\]

Then (18) is exactly (4).

No anchor label, absolute shift, or correspondence colour survives.

---

## 5. Expand the physical group identity

Write
\[
F_f=(\zeta_f,\nu_f)
\]
with group law
\[
(Z,Q)(Z',Q')=(Z+Z',QQ').
\]

Then
\[
\partial_{d_*}F_f(y)
=
\left(
\zeta_f(y+d_*)-\zeta_f(y),
\frac{\nu_f(y+d_*)}{\nu_f(y)}
\right).
\tag{19}
\]

Equality (4) gives simultaneously (6) and (7).

So the new object retains both genuine physical coordinates.  It is not a
voltage-only or character-only relation.

---

## 6. Exact integer score parallelogram

Let the canonical lift state of a strip record be
\[
\Gamma(y)=(\rho_y,L_y)
\]
with exact score
\[
S(y)=\rho_y+pqL_y.
\tag{20}
\]

The four states in (3) are a literal affine parallelogram in the canonical
lift lattice:
\[
\Gamma(y+d_*+\delta)-\Gamma(y+\delta)
-\Gamma(y+d_*)+\Gamma(y)=0.
\]

Since (20) is linear in \(\Gamma\), (5) follows exactly over \(\mathbf Z\).

Thus each retained physical four-record configuration is flat in both

- the characteristic-zero score coordinate; and
- the true finite-field one-port label.

The second condition is the new cubic restriction.

---

## 7. Relation to the C02 same-center autocorrelation successor

C02 checkpoint c02-two-port-lift-shift-autocorrelation.md reaches
\[
F_f(y+d)F_f(y)^{-1}=b
\]
on a near-linear matching for one fixed nonzero lift direction and one fixed
group value \(b\), simultaneously on both physical ports.

Checkpoint 121 is complementary.

It does not fix the first derivative value.  Instead it proves that one
first derivative is periodic along a second fixed exact direction on a
near-linear physical set.

Equivalently,
\[
\boxed{
\partial_\delta\partial_{d_*}F_f(y)=1.
}
\tag{21}
\]

So the two current terminal local objects are:

1. a power-rich fibre of \(\partial_dF_f\) from C02;
2. a power-rich zero fibre of the mixed second derivative
   \(\partial_\delta\partial_dF_f\) from C01+C03.

Either one is enough if it can be lifted to a bounded-degree exact carrier.

---

## 8. Why the polynomial-height Latin--Sidon model does not dispose of this branch

C01's repaired polynomial-height formal sharpness model has exact score
differences that are Sidon.

A four-distinct exact-score parallelogram such as (5) cannot occur inside a
Sidon score set.

Therefore checkpoint 121 lies specifically on the score/lift
nonexpanding branch, not on the formal score-Sidon curved branch.

This cleanly separates the two surviving terminal mechanisms:

### Flat score/lift branch
Many exact score parallelograms + zero physical label curvature:
\[
\Delta_d\Delta_\delta S=0,
\qquad
\partial_\delta\partial_dF=1.
\]

### Curved branch
C01's low-doubling critical-shift core with superlinear joint
\[
(a,\omega\ne0)
\]
incidence.

The formal Latin--Sidon model is relevant only as a sharpness warning for
the latter.

---

## 9. Exact successor

On the flat branch, stop doing abstract additive combinatorics.

Use the actual cubic formulas for the four physical outer records in (3)
and the fixed center \(f\).

A sufficient theorem is:

> for fixed nonzero exact lift directions \(d,\delta\), a
> \(K^{1/2+\eta}\)-rich family of root-private synchronized exact-\(h\)
> parallelograms satisfying both (6) and (7) lies on a bounded-degree
> characteristic-zero carrier.

Such a carrier is already paid by the cross-prime incidence theorem.

Alternatively, classify a genuine cubic counterfamily with simultaneous
integer-score and full-label flatness.

---

## 10. Verdict

**PROVED:** the doubly-nonexpanding derivative grid contains a near-linear
same-center family with two fixed nonzero exact lift directions and zero
second physical-label curvature.

**PROVED:** the same family has exact integer score curvature zero.

**NEXT:** characteristic-zero carrier extraction / cubic rigidity for this
two-direction flat physical parallelogram.
