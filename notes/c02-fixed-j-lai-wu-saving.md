# C02 checkpoint 02 — every fixed nonzero J gains the Lai–Wu power saving

Issue: #23  
Branch: \`research/c02-projected-fiber-energy\`

This checkpoint continues
\`notes/c02-projected-fiber-zero-j-resonance.md\`.

## Statement

Work after the fixed affine normalization
\[
P_\kappa(z)=z^3+\kappa z.
\]
For an ordered four-root signed block \(q\), write
\[
D(q)=P_\kappa(x_1)+P_\kappa(x_2)-P_\kappa(y_1)-P_\kappa(y_2),
\]
\[
h(q)=x_1+x_2-y_1-y_2,\qquad
k(q)=x_1^2+x_2^2-y_1^2-y_2^2,
\]
and
\[
R(q)=(x_1-y_1)(x_1-y_2)(x_2-y_1)(x_2-y_2).
\]

For two same-score blocks \(q,q'\), set
\[
J(q,q')=4(R(q)-R(q'))-(k(q)^2-k(q')^2).
\]

Let
\[
\mathcal E(J_0)
\]
denote the endpoint-disjoint projected-fiber contribution from pairs
\((q,q')\) satisfying
\[
D(q)=D(q'),\qquad h(q)\ne h(q'),\qquad J(q,q')=J_0.
\]

For every fixed nonzero integer \(J_0\) of polynomial height,
\[
\boxed{
\mathcal E(J_0)
\ll_{P,\varepsilon}
M^\varepsilon\,
E_8^{2D}(A),
}
\tag{1}
\]
where
\[
E_8^{2D}(A)=\sum_{D,h} c_D(h)^2
\]
is bounded by the two-dimensional cubic \(L^8\) input. At the current critical scale this gives
\[
\boxed{
\mathcal E(J_0)
\ll n^{5-\sigma+o(1)},
\qquad
\sigma=\frac1{23750},
}
\tag{2}
\]
using the Lai--Wu saving already recorded in the project handoff.

Consequently any set \(\mathcal J\) of nonzero \(J\)-values satisfies
\[
\sum_{J_0\in\mathcal J}\mathcal E(J_0)
\ll
|\mathcal J|\,n^{5-\sigma+o(1)}.
\tag{3}
\]
In particular every nonzero-\(J\) family supported on at most
\[
n^{\sigma-o(1)}
\]
different \(J\)-values is already at the scalar fifth scale.

Equivalently, if a surviving C02 family has size
\[
\ge n^{5+\delta-o(1)},
\]
then after the zero-\(J\) branch from checkpoint 01 is removed it must realize
\[
\boxed{
\#\{J\ne0\}\ge n^{\sigma+\delta-o(1)}.
}
\tag{4}
\]

This is a genuine global dispersion consequence: a scalar counterexample cannot concentrate on a sub-\(n^\sigma\) menu of the resultant--square potential differences.

## 1. Exact divisor reduction for fixed J

Checkpoint 01 proved the exact identity
\[
3J
=(h-h')
\Big(
(h+h')(h^2+h'^2)
+4\kappa(h+h')
-4D
\Big).
\tag{5}
\]

Fix \(J=J_0\ne0\). Because \(h-h'\ne0\),
\[
\boxed{h-h'\mid 3J_0.}
\tag{6}
\]

Thus every pair in \(\mathcal E(J_0)\) belongs to one of only
\[
\tau(|3J_0|)=M^{o(1)}
\tag{7}
\]
exact ordinary-defect shifts
\[
\Delta=h-h'.
\]

The polynomial-height hypothesis is automatic for actual blocks:
\(h,k,R,D\) all have fixed polynomial height in the ambient root height, hence so does \(J\).

## 2. One defect shift is controlled by the two-dimensional diagonal

Let
\[
c_D(h)=
\#\{q:\ D(q)=D,\ h(q)=h,\ q\text{ in the retained block class}\}.
\]

For a fixed nonzero integer shift \(\Delta\), the number of same-score pairs with
\[
h-h'=\Delta
\]
is at most
\[
\sum_D\sum_h c_D(h)c_D(h-\Delta).
\tag{8}
\]

Cauchy--Schwarz and translation invariance in \(h\) give
\[
\sum_D\sum_h c_D(h)c_D(h-\Delta)
\le
\left(\sum_{D,h}c_D(h)^2\right)^{1/2}
\left(\sum_{D,h}c_D(h-\Delta)^2\right)^{1/2}
=
\sum_{D,h}c_D(h)^2.
\tag{9}
\]

No endpoint-disjointness, first-prime color, or A02 code is dropped in the wrong direction here: (8) simply enlarges a positive subfamily before applying the norm bound.

## 3. Identification with the paid 2D cubic moment

Write the pure-cubic part of the scalar score as
\[
\ell(q)=x_1^3+x_2^3-y_1^3-y_2^3.
\]
Since
\[
D=\ell+\kappa h,
\]
the pair \((D,h)\) is equivalent by an invertible shear to \((\ell,h)\). Hence
\[
\sum_{D,h}c_D(h)^2
\le
\sum_{\ell,h}R(h,\ell)^2,
\tag{10}
\]
where \(R(h,\ell)\) is the full ordered four-root representation function for the two-dimensional cubic curve.

The right side is exactly the diagonal term in the project's scalar decomposition
\[
E_8^{\rm scalar}
=
\sum_{h,\ell}R(h,\ell)^2
+
E_8^{\rm proj,off}.
\tag{11}
\]

The latest project handoff records the Lai--Wu input at the critical scale:
\[
\sum_{h,\ell}R(h,\ell)^2
\ll
n^{5-1/23750+o(1)}.
\tag{12}
\]

Combining (6)--(12),
\[
\mathcal E(J_0)
\ll
\tau(|3J_0|)
\sum_{D,h}c_D(h)^2
\ll
n^{5-\sigma+o(1)},
\qquad
\sigma=\frac1{23750}.
\]
This proves (1)--(2).

## 4. Why this is stronger than the zero-J checkpoint

For \(J=0\), divisibility by \(J\) gives no finite shift menu. Checkpoint 01 instead used the resonance cubic
\[
4D=(h+h')(h^2+h'^2+4\kappa)
\]
to get bounded degree in \(h'\) and pay that whole sector at \(n^{5+o(1)}\).

For \(J\ne0\), the new feature is exactly the nonzero integer divisor \(J\):
it converts the scalar projected-fiber pair into divisor-many translates of the already-paid 2D diagonal. This is where the Lai--Wu power saving becomes useful for the scalar projection.

## 5. Quantitative successor

Suppose a dyadic C02 subfamily contributes
\[
n^{5+\delta-o(1)}.
\]
Checkpoint 01 removes \(J=0\) at \(n^{5+o(1)}\). For the rest, (3) gives
\[
n^{5+\delta-o(1)}
\ll
K\,n^{5-\sigma+o(1)},
\]
where \(K\) is the number of distinct nonzero \(J\)-values. Hence
\[
K\ge n^{\delta+\sigma-o(1)}.
\]

So the next C02 target is no longer an arbitrary projected-fiber estimate. It is the following sharper statement:

> **Broad-J successor.** Rule out or pay an endpoint-disjoint same-score family carrying scalar fifth-scale excess while its potential difference
> \[
> J=4\Delta R-\Delta(k^2)
> \]
> occupies at least \(n^{\sigma+\delta-o(1)}\) nonzero values.

The most promising interfaces are now genuinely aggregate:
- A02's bounded-to-one same-level switching code \((b,\Delta_\square R,W_\square)\);
- A02's near-diagonal resultant--potential surface energy;
- B03's exact lift-pair color, whose fixed rooted fibre is constant;
- B01 phase-or-lift spread.

A fixed \(J\) is closed; the live obstruction is simultaneous broad variation of \(J\) with the A02/B03 labels.

No scalar-eighth closure is claimed.
