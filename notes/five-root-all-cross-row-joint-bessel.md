# All-cross-row joint voltage/quotient Bessel at target scale

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved Hilbert-valued all-cross-row Bessel theorem from the current rooted joint-label fibre and fixed-colour cross-row degree.  It uses the existing physical \((\zeta,\nu)\) Fourier/Mellin state, not a new spectral coordinate.  Scalar eighth remains OPEN at coefficient placement.

The broad-\(\tau\) padded route was reduced to synthesis across original row
pairs.  A power-large synthesis produces a rooted multi-row fan, and the
previous checkpoint proves that one genuine
\[
                         (\zeta,\nu)
\]
cell contains only \(M^{o(1)}\) **complete conditional states**.

There is a direct Hilbert-valued consequence which does not require first
extracting one fan.

After applying the existing physical additive voltage Fourier transform and
the actual single B09 character **before** summing the opposite rows, the
whole all-cross-row relation has the target \(n^{-1}\) operator scale in
mean square.

## 1. Physical state spaces and weights

Let
\[
                         \mathcal X,\mathcal Y
\]
be the current C01 conditional-state spaces.

Each state carries its true positive base weight
\[
                         0<\omega_x,\omega_y\le n^{-2}.
\tag{1}
\]

Let
\[
                         E\subset\mathcal X\times\mathcal Y
\]
be any retained physical relation after arbitrary endpoint-disjoint,
exact-carry, A02/B03, broad-\(\tau\), padded-composite, row-dyadic, or
other already-legal restrictions.

For each physical edge \((x,y)\), choose one fixed source-chord role inside
\(x\) and the corresponding target-chord role inside \(y\).  Put
\[
                         \lambda(x,y)
       =(\zeta(x,y),\nu(x,y))
       \in G:=\mathbf F_p\times\mathbf F_p^\times,
\tag{2}
\]
where

* \(\zeta\) is the genuine level-weighted B04 voltage;
* \(\nu\) is the actual B09 quotient phase.

These are precisely the existing physical coordinates already used in the
C08/C01 joint transform.

## 2. Complete joint-label fibre at one rooted input

Fix \(x\in\mathcal X\) and one label
\[
                         \lambda=(z,q)\in G.
\]

The rooted chord theorem gives at most 32 possibilities for the selected
target chord with this \((\zeta,\nu)\).

That target chord fixes its original target score row \(h\), hence the
cross-row colour
\[
                         \delta=g(x)-h.
\]

For the current corrected full-frequency relation, fixing \(x\) and
\(\delta\) leaves at most 108 output conditional states.

Therefore
\[
 \boxed{
 \#\{y:(x,y)\in E,\ \lambda(x,y)=\lambda\}
 \le
 D\,M^{o(1)},
 \qquad D=32\cdot108.
 }
\tag{3}
\]

The same statement holds after every physical thinning used below.

## 3. Reverse total weight is bounded

Fix \(y\in\mathcal Y\).

For one crossed row colour \(\delta\), the reverse degree is also at most
108.  There are at most \(p\) possible row colours.

Hence
\[
 \sum_{\substack{x:(x,y)\in E}}\omega_x
 \le
 108\,p\,n^{-2}.
\tag{4}
\]

On the critical first-prime scale used by this C01 state,
\[
                         p=n^{2+o(1)}.
\]
Thus
\[
 \boxed{
 \sup_y
 \sum_{x:(x,y)\in E}\omega_x
 \le M^{o(1)}.
 }
\tag{5}
\]

No orthogonality in the row colour \(\delta\) is being claimed; this is
only the true weighted reverse-degree ledger.

## 4. Existing joint physical transform

Let \(\mathcal H\) be any auxiliary Hilbert space carrying all remaining
exact physical data.

For \(f:\mathcal Y\to\mathcal H\), define
\[
 (\mathcal A_{\xi,\chi}f)(x)
 =
 \sum_{\substack{y:(x,y)\in E}}
 u_{xy}\,
 \sqrt{\omega_x\omega_y}\,
 e_p(\xi\zeta(x,y))\,
 \chi(\nu(x,y))\,
 f(y),
\tag{6}
\]
where \(|u_{xy}|\le1\) may contain every other already-typed unit phase.

The pair \((\xi,\chi)\) is the **existing**
voltage-frequency / B09-character state.  No second character or fresh
projector is introduced.

## 5. Orthogonality by the actual joint label

Average (6) over the normalized dual group:
\[
 {1\over p(p-1)}
 \sum_{\xi,\chi}
 \|\mathcal A_{\xi,\chi}f\|_{\ell^2_x(\mathcal H)}^2.
\]

For one fixed input \(x\), additive and multiplicative orthogonality retain
only pairs of outputs with the same physical joint label:
\[
\begin{aligned}
&{1\over p(p-1)}
 \sum_{\xi,\chi}
 \left\|
 \sum_y
 u_{xy}\sqrt{\omega_x\omega_y}
 e_p(\xi\zeta_{xy})\chi(\nu_{xy})f(y)
 \right\|^2
\\
&\qquad =
 \sum_{\lambda\in G}
 \left\|
 \sum_{\substack{y:\lambda(x,y)=\lambda}}
 u_{xy}\sqrt{\omega_x\omega_y}f(y)
 \right\|^2.
\end{aligned}
\tag{7}
\]

By Cauchy and the fibre bound (3),
\[
\begin{aligned}
\text{RHS of (7)}
&\le
D\,M^{o(1)}
\sum_y
\omega_x\omega_y\|f(y)\|^2 .
\end{aligned}
\tag{8}
\]

Sum in \(x\):
\[
\begin{aligned}
{1\over p(p-1)}
 \sum_{\xi,\chi}
 \|\mathcal A_{\xi,\chi}f\|_2^2
&\le
D\,M^{o(1)}
\sum_y
\omega_y\|f(y)\|^2
\sum_{x:(x,y)\in E}\omega_x.
\end{aligned}
\tag{9}
\]

Use (5) and \(\omega_y\le n^{-2}\):
\[
 \boxed{
 {1\over p(p-1)}
 \sum_{\xi,\chi}
 \|\mathcal A_{\xi,\chi}f\|_2^2
 \le
 M^{o(1)}n^{-2}
 \|f\|_2^2.
 }
\tag{10}
\]

Thus the all-cross-row joint physical transform has the target
\[
                         n^{-1+o(1)}
\]
operator scale in normalized mean square.

## 6. Why this does not double-count the first-prime saving

Equation (10) is **not**
\[
\text{row-colour Fourier saving}
\times
\text{voltage saving}
\times
\text{character saving}.
\]

The row colours were used only in the absolute reverse-weight bound (4).
The sole orthogonality in (7) is the already-existing physical
\[
                         (\zeta,\nu)
\]
transform.

Likewise the multiplicative coordinate is the one actual B09 character,
not two independent Mellin indices.

So (10) respects all current projector/gauge no-goes.

## 7. Broad exact \(\tau\) is harmless once placement is legal

The relation \(E\) in (6) may already be restricted to the generic
broad-\(\tau\) residual.

Neither (3) nor (5) gets worse under this deletion.

Therefore the all-cross-row Bessel theorem does not require a short
\(\tau\)-menu.

This upgrades the routing in
\`five-root-padded-tau-dispersion-dichotomy.md\`:

* short \(\tau\) — exact/five-root payment;
* broad \(\tau\) — the row synthesis itself has a target-scale
  \((\zeta,\nu)\) Bessel theorem, **provided the physical coefficients are
  placed before this transform**.

## 8. Exact remaining gap

The theorem is an operator statement for coefficients which are independent
of the joint frequency pair \((\xi,\chi)\) before (6) is evaluated.

Therefore the remaining audit is purely about the original padded / C01
coefficient order:

> can the same broad-\(\tau\), fixed-carry, padded-composite physical atom
> be represented as the coefficient \(u_{xy}\sqrt{\omega_x\omega_y}f(y)\)
> in (6), with all original reciprocal-row factors retained exactly once
> and without first summing a target-dependent quantity over
> \((\xi,\chi)\)?

If yes, (10) closes the cross-row synthesis at the desired scale.

If not, the first frequency-dependent coefficient or copy map is the exact
remaining obstruction.  No additional local fibre, prime supplier or
short-shift theorem is needed before that placement is identified.
