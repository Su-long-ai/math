# A07 — exact switching-frequency / centered-label code on one bad level

**Status: PROVED by combining A07 pointwise zero-sector bounds with A02's
new fixed-exact-shift linear fibre.**  The generic fixed-level target remains
open.

Let \(\mathcal E_t\) be any marked four-distinct family on one prescribed
nonzero scalar level
\[
T(U)-T(V)=t,
\qquad
m=|\mathcal E_t|.
\]
For two records \(r_0=(U_0,V_0)\), \(r_1=(U_1,V_1)\), define the exact
integer switching frequency
\[
\delta=T(U_1)-T(U_0)=T(V_1)-T(V_0),
\tag{1}
\]
the outer/inner square-potential increments
\[
\xi=\Phi(U_1)-\Phi(U_0),
\qquad
\zeta=\Phi(V_1)-\Phi(V_0),
\]
and
\[
W_\square=-\xi\zeta.
\tag{2}
\]

In depressed coordinates \(\Phi=3Q\), so this agrees with the A07
normalization
\[
W_\square=-9\,\Delta Q_+\,\Delta Q_-.
\]

## 1. The two zero sectors are pointwise negligible

A07's side-score fibre theorem gives
\[
\max_S m_{t,S_+=S}\ll M^\eta.
\]
Therefore
\[
\#\{(r_0,r_1):\delta=0\}
=
\sum_Sm_{t,S}^2
\ll M^\eta m.
\tag{3}
\]

Likewise the side-potential theorem gives
\[
\#\{(r_0,r_1):W_\square=0\}
\ll M^\eta m,
\tag{4}
\]
because \(W_\square=0\) means either
\(\Delta Q_+=0\) or \(\Delta Q_-=0\), and either fixed square-potential
fibre is \(M^{o(1)}\).

Thus on a fixed-power bad level
\[
m\ge n^{1+\delta_0}
\tag{5}
\]
both zero sectors are \(o(m^2)\).

## 2. A02 gives a linear fibre for each exact nonzero pair label

A02's new theorem
\`notes/a02-fixed-exact-shift-centered-linear-fibre.md\` proves
\[
\boxed{
N_t(\delta,W_\square)
\ll M^\eta n,
\qquad
\delta W_\square\ne0.
}
\tag{6}
\]

The proof is compatible with the present A07 normalization: factor
\(W_\square=-\xi\zeta\), use A03's
\[
A(\delta,\xi)\ll M^\eta n,
\]
and then the fixed scalar level pins the two inner pair scores separately,
each with divisor-many actual representations.

No first-prime color is needed for (6); it remains valid after imposing any
additional marked subfamily.

## 3. Exact integer support and energy on one fixed level

After deleting (3)--(4), the surviving ordered pair mass is
\[
(1-o(1))m^2.
\]
Equation (6) therefore gives
\[
\boxed{
\#\operatorname{supp}_{\mathbf Z^2}
(\delta,W_\square)
\gg
M^{-\eta}\frac{m^2}{n}.
}
\tag{7}
\]

Also
\[
\boxed{
\sum_{\delta W\ne0}
N_t(\delta,W)^2
\ll
M^\eta n\,m^2.
}
\tag{8}
\]

If
\[
m\ge n^{1+\delta_0},
\]
then at exponent scale
\[
\boxed{
\#\operatorname{supp}_{\mathbf Z^2}
(\delta,W_\square)
\ge
n^{1+2\delta_0-o(1)}.
}
\tag{9}
\]

Thus a fixed-power bad level cannot concentrate on a short menu of exact
switching frequencies and centered products simultaneously.

## 4. Relation to the stronger A07 three-coordinate shift codes

A07 separately proved that the full outer moment shift
\[
\sigma_+
=
(\Delta s_+,\Delta Q_+,\delta)
\]
and the full inner shift are almost injective:
\[
\#\operatorname{supp}\sigma_\pm
\gg M^{-\eta}m^2.
\tag{10}
\]

It also proved near-diagonal raw compressed-shift energy in
\[
(\Delta h,\Delta q,\Delta R).
\]

Equation (7) is weaker in raw support size than (10), but it has a decisive
analytic advantage:

\[
\boxed{\delta\text{ is the exact real Fourier frequency}.}
\]

A01's fixed-translation character theorem confirms that character
cancellation is available after fixing this exact \(\delta\), while A02's
Mellin bridge acts on \(W_\square\bmod p\).

Therefore any first-prime colored application should preserve exact
\(\delta\) until after real Fourier orthogonality, rather than fold it
modulo \(p\).

## 5. Why this does not by itself prove the positive fixed-level bound

The A01 coupled character operator becomes powerful with the true
first-prime conditional weights.  For the unweighted positive A07 count,
its operator norm does not improve the trivial cardinality bound.

Moreover levels such as \(t=\pm1\) have no useful assigned first prime.

So (7)--(8) are a structural code, not a signed cancellation theorem for
the positive fibre.  The integer fallback remains the rooted-colored cycle
route.

**NEXT.**  Use exact \(\delta\) first whenever a genuine colored/signed
interface is available; otherwise attack the bounded-length rooted-colored
cycles forced by fixed-power excess.
