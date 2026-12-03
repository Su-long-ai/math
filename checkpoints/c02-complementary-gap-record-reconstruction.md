# C02 checkpoint — exact level plus complementary gap coordinates recover a full record with fibre at most two

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED exact finite reconstruction in the complementary-port coordinates used by the current mixed p/q frontier.

Work first with the depressed cubic
\[
P_\kappa(T)=T^3+\kappa T.
\]

Let one exact-level record be
\[
(X,Y;Z,W)
\]
with
\[
\boxed{
P_\kappa(X)+P_\kappa(Y)-P_\kappa(Z)-P_\kappa(W)=h,
\qquad
h\ne0.
}
\tag{1}
\]

Define the lower pair sum
\[
\boxed{\tau=Z+W}
\tag{2}
\]
and the two complementary crossed gaps
\[
\boxed{
r_1=X-Z,\qquad
r_2=Y-W.
}
\tag{3}
\]

Then
\[
\boxed{
r_1+r_2
=
(X+Y)-(Z+W)
=
\sigma-\tau,
}
\tag{4}
\]
which is the exact pair-sum gap used by the complementary-voltage recovery.

The main statement is:

> Fix \(h,\kappa,\tau,r_1,r_2\).  
> Then there are at most two ordered records \((X,Y;Z,W)\) realizing these data.

More precisely, put
\[
s=r_1+r_2.
\]

If \(s\ne0\), the remaining root \(Z\) satisfies one explicit quadratic equation with leading coefficient \(3s\).

If \(s=0\), the equation becomes linear and, since \(h\ne0\), has at most one solution.

Thus
\[
\boxed{
(\tau,r_1,r_2,h)
\Longrightarrow
\#\{(X,Y;Z,W)\}\le2.
}
\tag{5}
\]

This is a characteristic-zero algebraic fibre bound, not a divisor-counting statement.

---

## 1. Eliminate three roots

From
\[
\tau=Z+W
\]
write
\[
W=\tau-Z.
\]

From the crossed gaps,
\[
X=Z+r_1,
\]
\[
Y=W+r_2
=
\tau-Z+r_2.
\]

Therefore all four roots are determined by the single variable \(Z\).

Substitute into the exact level equation.

---

## 2. Exact quadratic

Use
\[
P_\kappa(Z+r)-P_\kappa(Z)
=
3rZ^2+3r^2Z+r^3+\kappa r.
\]

For the second pair,
\[
P_\kappa(W+r_2)-P_\kappa(W)
=
3r_2W^2+3r_2^2W+r_2^3+\kappa r_2,
\]
with
\[
W=\tau-Z.
\]

After expansion,
\[
\boxed{
\begin{aligned}
h
={}&
3s Z^2\\
&+
3\Bigl(
s(r_1-r_2)-2r_2\tau
\Bigr)Z\\
&+
r_1^3+r_2^3
+3r_2\tau^2
+3r_2^2\tau
+\kappa s.
\end{aligned}
}
\tag{6}
\]

If
\[
s\ne0,
\]
this is quadratic in \(Z\), proving the fibre-\(\le2\) statement.

---

## 3. Pair-sum-gap diagonal

If
\[
s=0,
\]
then
\[
r_2=-r_1.
\]

Equation (6) collapses to
\[
\boxed{
h
=
3r_1\tau
\bigl(
2Z+r_1-\tau
\bigr).
}
\tag{7}
\]

Because
\[
h\ne0,
\]
we must have
\[
r_1\ne0,
\qquad
\tau\ne0.
\]

Therefore \(Z\) is uniquely determined:
\[
\boxed{
Z
=
\frac12
\left(
\frac{h}{3r_1\tau}
-r_1+\tau
\right).
}
\tag{8}
\]

So the pair-sum-gap diagonal is not a positive-dimensional completion fibre.

The separate counting issue on that diagonal is only that \(r_1,\tau\) themselves may vary.

---

## 4. Agreement with the integrated degeneracy identity

On
\[
s=0
\]
we have
\[
\sigma=\tau.
\]

Also
\[
X-Z=r_1,
\]
and
\[
X+Z-\sigma
=
2Z+r_1-\tau.
\]

Hence (7) becomes
\[
\boxed{
\sigma
(X-Z)
(X+Z-\sigma)
=
\frac h3.
}
\tag{9}
\]

After undoing the standard affine depression
\[
X=3au+b,
\]
the scaling gives exactly the integrated original-cubic identity
\[
\boxed{
\sigma_{\rm orig}
(X_{\rm orig}-Z_{\rm orig})
(X_{\rm orig}+Z_{\rm orig}-\sigma_{\rm orig})
=
9a^2h
}
\]
up to the repository's fixed normalization of the transformed pair sum.

Thus the present reconstruction theorem is consistent with the absolute divisor payment already used on the \(\sigma=\tau\) lane.

---

## 5. Original cubic

For
\[
P(u)=au^3+bu^2+cu+d,
\qquad
a\ne0,
\]
use
\[
X=3au+b.
\]

The affine map is invertible over characteristic zero.

Therefore the fibre cardinality is unchanged:
\[
\boxed{
(\tau,r_1,r_2,h)
\Longrightarrow
O_P(1)
}
\]
with the explicit bound \(2\) after transformed coordinates are fixed.

All coordinate changes have bounded degree and fixed coefficients depending only on \(P\).

---

## 6. Consequence for the current mixed p/q reduction

The complementary derivative checkpoint
c02-complementary-derivative-absolute-voltage-or-qdiv.md
reduced the native part to:

1. absolute-voltage recovery, or
2. one exact projective-gap relation, or
3. one explicit nonzero q-divisibility polynomial.

The present theorem says the exact physical record itself needs only
\[
\boxed{
(\tau,r_1,r_2)
}
\]
at fixed \(h\), with fibre at most two.

So every subsequent elimination may be performed in these three exact coordinates per record instead of the original four roots.

For two translated records the exact source therefore has six coordinates
\[
(\tau,r_1,r_2;\tau',r_1',r_2')
\]
up to a fixed \(2\times2\) finite cover.

The fixed exact score translation, derivative equations, and projective-collision polynomial can all be pulled back to this six-variable bounded-degree chart.

This is the minimal characteristic-zero chart for the current complementary-port P0.

No global status or handoff file is edited.
