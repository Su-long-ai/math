# Integrator checkpoint — near-max derivative collisions force one near-linear constant physical derivative fibre

**Status: PROVED consequence of C01's popular-lift-direction derivative checkpoint. Scalar eighth remains OPEN only at exact-carrier extraction for one fixed physical derivative fibre.**

C01 proves that on the doubly-nonexpanding structured branch there are

- two fixed physical center states \(e_0,f\);
- one fixed nonzero canonical CRT lift direction
  \[
  d_*\ne0;
  \]
- \(K^{1-o(1)}\) distinct exact translations \(v\);
- for each such \(v\), \(K^{1-o(1)}\) base states \(s\);

such that
\[
s,\ s+d_*,\ s+v,\ s+d_*+v\in\mathcal B
\]
and
\[
\partial_{d_*}F_{e_0}(s)
=
\partial_{d_*}F_f(s+v),
\tag{1}
\]
where
\[
\partial_dF_e(x)
=
F_e(x+d)F_e(x)^{-1}
\in
G_q=\mathbf F_q\times\mathbf F_q^\times.
\]

Because different ordered pairs \((s,t)\) determine different translations
\[
v=t-s,
\]
the selected parallelograms give
\[
\boxed{
K^{2-o(1)}
}
\tag{2}
\]
distinct ordered pairs
\[
(s,t)\in\mathcal B^2
\]
satisfying
\[
\partial_{d_*}F_{e_0}(s)
=
\partial_{d_*}F_f(t).
\tag{3}
\]

This near-maximal cross-collision forces a common derivative value with near-linear fibres on **both** centers.

## 1. Derivative value multiplicities

Let
\[
D_{e_0}
=
\{s\in\mathcal B:s+d_*\in\mathcal B\},
\]
\[
D_f
=
\{t\in\mathcal B:t+d_*\in\mathcal B\}.
\]

For
\[
b\in G_q
\]
put
\[
n_0(b)
=
\#\{s\in D_{e_0}:
\partial_{d_*}F_{e_0}(s)=b\},
\]
\[
n_f(b)
=
\#\{t\in D_f:
\partial_{d_*}F_f(t)=b\}.
\]

Then
\[
\sum_b n_0(b)\le K,
\qquad
\sum_b n_f(b)\le K.
\tag{4}
\]

Every selected pair from (2) contributes to one common derivative bucket, hence
\[
\boxed{
\sum_b n_0(b)n_f(b)
\ge
\frac{K^2}{L}
}
\tag{5}
\]
for one
\[
L=K^{o(1)}.
\]

## 2. A common heavy derivative bucket

Define
\[
B_{\rm hi}
=
\left\{
b:
n_f(b)\ge \frac K{2L}
\right\}.
\]

The contribution of
\[
b\notin B_{\rm hi}
\]
to (5) is at most
\[
\frac K{2L}\sum_b n_0(b)
\le
\frac{K^2}{2L}.
\]

Therefore
\[
\sum_{b\in B_{\rm hi}}n_0(b)n_f(b)
\ge
\frac{K^2}{2L}.
\tag{6}
\]

Since
\[
\sum_b n_f(b)\le K,
\]
we have
\[
|B_{\rm hi}|\le2L.
\tag{7}
\]

Also
\[
n_f(b)\le K.
\]
Thus (6) gives
\[
\sum_{b\in B_{\rm hi}}n_0(b)
\ge
\frac K{2L}.
\]

By (7), some
\[
\boxed{b_*}
\]
satisfies
\[
\boxed{
n_0(b_*)
\ge
\frac K{4L^2}
=
K^{1-o(1)}
}
\tag{8}
\]
and by membership in \(B_{\rm hi}\),
\[
\boxed{
n_f(b_*)
\ge
\frac K{2L}
=
K^{1-o(1)}.
}
\tag{9}
\]

Hence:
\[
\boxed{
\partial_{d_*}F_{e_0}(s)=b_*
}
\]
on \(K^{1-o(1)}\) physical strip states \(s\), and simultaneously
\[
\boxed{
\partial_{d_*}F_f(t)=b_*
}
\]
on \(K^{1-o(1)}\) physical strip states \(t\).

No approximate-group classification is needed for this conclusion.

## 3. Physical meaning

Write
\[
d_*=(\Delta\rho_*,\Delta L_*)
\]
in canonical CRT coordinates. Then \(d_*\ne0\) fixes a literal exact score translation
\[
U_*=
\Delta\rho_*+pq\,\Delta L_*
\ne0,
\]
together with the q-column displacement, p-row congruence and exact lift jump.

For one center \(e\), the equation
\[
\partial_{d_*}F_e(s)=b_*
\tag{10}
\]
means:
\[
s,\ s+d_*\in\mathcal B,
\]
and the genuine physical one-port labels obey the fixed ratio/difference
\[
F_e(s+d_*)F_e(s)^{-1}=b_*.
\]

Thus the structured branch has reduced to the following local object:

> one fixed physical center, one fixed nonzero exact CRT translation, and one fixed genuine \((\zeta,\nu)\)-derivative value, realized on a near-linear number of root-private physical strip pairs.

The same \((d_*,b_*)\) occurs for two different fixed center states \(e_0,f\).

## 4. Why this is sharper than the preceding approximate-group frontier

The earlier formulation retained
\[
K^{1-o(1)}
\]
shift colours and exact translations.

Equation (8)--(9) removes all of those existential indices. The only variables left are the actual physical strip records.

The terminal theorem can therefore be stated without BSG or Freiman language:

\[
\boxed{
\#\left\{
s\in\mathcal B:
s+d\in\mathcal B,\ 
F_e(s+d)F_e(s)^{-1}=b
\right\}
\le
K^{1-c}
}
\tag{11}
\]
outside already-paid bounded-degree exact carriers, for some fixed \(c>0\).

Any such estimate contradicts (8) immediately.

Alternatively, if a near-linear fibre in (10) forces one bounded-degree characteristic-zero relation among the two outer records, the existing terminal-curve / cross-prime theorem pays it.

## 5. Exact successor

Fix
\[
(e,d,b)
\]
and write the genuine one-port formulas
\[
F_e=(\zeta_e,\nu_e)
\]
for two physical outer records
\[
s,\ s+d
\]
in the synchronized exact-\(h\), fixed-p-row strip.

Eliminate the outer roots subject to:

1. the two exact level equations;
2. the literal exact score/lift translation \(d\);
3. the two physical derivative equations
   \[
   \zeta_e(s+d)-\zeta_e(s)=b_{\rm add},
   \]
   \[
   \nu_e(s+d)/\nu_e(s)=b_{\rm mult}.
   \]

The desired output is:

- a bounded-degree exact curve/carrier containing every positive-dimensional component; or
- a uniform fixed-power incidence saving for the physical integer strip points; or
- an explicit positive-dimensional symmetry family, which becomes the true terminal countermodel.

Because the same \((d_*,b_*)\) occurs for both \(e_0\) and \(f\), any exceptional identity component must survive for two distinct center states; this extra compatibility should be retained in the final classification.
