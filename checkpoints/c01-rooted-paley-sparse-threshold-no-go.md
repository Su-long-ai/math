# C01 audit — rooted chi^2-Paley geometry alone gives no saving on the fixed-power sparse fan scale

**Status: PROVED quantitative route limitation. Scalar eighth remains OPEN.**

The rooted native hyperbola theorem gives an exact petal-petal kernel
[
K_chi(a_i,a_j)=chi^2(a_j-a_i)
]
after harmless diagonal gauges.

For (chi^2
e1), every physical compression has operator norm at most
[
sqrt p=n^{1+o(1)}.
]

The centered-variance inverse, however, forces only
[
mge n^{delta-o(1)}
]
distinct petals/rows/phases in one rooted heavy cell for a fixed-power excess
[
Q_{m np}ge n^{-2+delta-o(1)}.
]

For the relevant arbitrarily small fixed (delta>0), one has
[
mllsqrt p.
]

On an (m)-point physical compression, the trivial Schur bound is
[
|K_chi|_E|le m,
]
which is strictly better than the complete-field Gauss bound (sqrt p).

Therefore the exact (chi^2)-Paley normal form, by itself, gives **no power saving** on the sparse rooted fan forced by the current inverse.

This remains true after summing over all centers: the global heavy-cell edge lower only forces average rooted degree (n^{delta-o(1)}), and the wedge second moment does not push a typical rooted degree past (sqrt p).

So the new rooted character geometry is a structural coordinate, not yet a closing estimate. A successful successor must exploit additional structure of the petal parameter set (for example low doubling / repeated-center coherence / an already-retained second physical coordinate), or use the quadratic/nonquadratic split inside a higher-order carrier that has superlinear rooted degree.

---

## 1. Sparse compression bound

Let
[
Esubsetmathbf F_p^	imes,qquad |E|=m,
]
be the distinct petal parameters in one rooted cell.

For
[
psi=chi^2
e1,
]
the compressed matrix is
[
K_E(a,b)=1_{a,bin E}psi(b-a),
qquad psi(0)=0.
]

Two bounds are immediate:
[
|K_E|_{2	o2}lesqrt p
	ag{1}
]
by compression of the complete Paley convolution, and
[
|K_E|_{2	o2}le m-1
	ag{2}
]
by Schur.

Hence
[
oxed{
|K_E|_{2	o2}le min{m,sqrt p}.
}
	ag{3}
]

The Gauss bound improves the trivial support bound only when
[
m>sqrt p.
	ag{4}
]

At the critical first-prime scale
[
p=n^{2+o(1)},
]
this threshold is
[
m>n^{1+o(1)}.
	ag{5}
]

---

## 2. Current rooted inverse is below the threshold

The centered-variance rooted-fan theorem gives
[
mge n^{delta-o(1)}
	ag{6}
]
for a fixed-power residual exponent (delta>0).

The proof must work for arbitrarily small fixed (delta).

For every fixed
[
0<delta<1,
]
(6) is compatible with
[
mll nasympsqrt p.
	ag{7}
]

In that entire regime, (3) reduces to
[
|K_E|le m,
]
which is exactly the support-size bound and yields no character cancellation.

Thus one cannot close the scalar residual by inserting the complete-field Paley norm immediately after the rooted-cell inverse.

---

## 3. The global edge lower does not repair the threshold

The heavy native cell contains at least
[
E_{m cell}ge n^{2+delta-o(1)}
	ag{8}
]
raw matched physical pairs.

The total physical state set is on the (n^{2+o(1)}) scale. Therefore the average rooted degree is only
[
n^{delta-o(1)}.
	ag{9}
]

Let (d(q)) be the unweighted rooted degree. Cauchy gives
[
sum_q d(q)^2
ge
rac{E_{m cell}^2}{#{q}}
ge
n^{2+2delta-o(1)}.
	ag{10}
]

But (10) is attained, at exponent level, by (n^{2+o(1)}) centers each having degree
[
n^{delta-o(1)}.
]

It does not force any center to have
[
d(q)>n^{1+o(1)}.
	ag{11}
]

So summing the rooted Paley estimates over centers does not automatically enter the Gauss-improving regime.

---

## 4. Quadratic character is even worse locally

For the unique nonprincipal quadratic character
[
chi=chi_2,
]
the rooted kernel is gauge-equivalent to
[
J_m-I_m,
]
with norm
[
m-1.
	ag{12}
]

Thus there is no local character cancellation for any (m).

The quadratic lane is a genuine sharp exception, not merely a failure to reach the (sqrt p) threshold.

---

## 5. What the rooted normal form still buys

Although it does not close the current sparse fan, the hyperbola parameter (a) gives an exact one-dimensional coordinate on every rooted native cell.

Any additional physical theorem may therefore be tested on an explicit set
[
Esubsetmathbf F_p^	imes
]
rather than on four-root records.

The useful successors are precisely those which add information beyond cardinality:

1. **low-doubling / BSG transfer:** show a near-saturating row-pair coherence book forces the petal parameter set (E) to have small additive or multiplicative doubling, then exploit the explicit character-difference kernel;
2. **repeated-center amplification:** show polynomially many row-pair leaves reuse the same center strongly enough to force
   [
   |E|>sqrt p;
   ]
3. **second physical coordinate:** retain an already-present row/cofactor/lift/path label which cuts the sparse Paley support nontrivially;
4. **higher-order cycle restriction:** use the exact Vandermonde cycle factor together with a genuine cycle/return constraint, not the complete-field Paley norm alone.

What is ruled out is the shortcut
[
	ext{rooted fan}
	o
sqrt p	ext{ Paley bound}
	o
	ext{closure}.
]

No global STATUS.md or HANDOFF.md edit is made.
