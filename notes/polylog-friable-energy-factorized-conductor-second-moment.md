# Explicit conductor second-moment bootstrap through true factor stocks

2026-12-15 UTC. **Unconditional recurrence at the original cutoff.
It improves the supplied direct recipe, not the target exponent.**

Keep the [native fourth-root marking](polylog-friable-energy-inverse-bootstrap.md)
and its positive product polynomial \(P(a;d)\) unchanged.
Assume any existing uniform same-cutoff energy bound
\(E^+(\mathcal S(H;y))\le H^{1-\eta}T^{o(1)}\)
at the polynomial heights used below, with \(0<\eta<1/4\).
Uniformity means the original \(y\ll(\log T)^{3/2}\) remains
fixed. Let \(T^\kappa\le D\le T^\nu\) be a dyad of the
actual smooth additive conductors, \(0<\kappa<\nu\le1/3\).
For any fixed integer \(j\ge2\), set
\[
 \rho=\frac{3\eta}{4-3\eta}, \qquad
 b_j=(1-1/j)\frac{\eta}{4-3\eta}.
\]
Then the full positive complete second-moment sum satisfies
\[
 \mathcal J(D)=\sum_{\substack{D\le d<2D\\d\ {\rm smooth}}}
          d^{-1}\sum_{a\bmod d}|P(a;d)|^2
                \ll T^{2/3+o(1)}D^{-b_j}.                      \tag{1}
\]
Dyadic factors or fixed powers of \(y\) on the bounds of
the conductor bank amount only to subpower factors. The
bound is on the same real \(\mathcal J(D)\), not a pointwise
Fourier comparison with another polynomial.

## 1. Separate the actual gcd before using unit characters

The original \(P\) has positive smooth-integer coefficients
bounded by \(T^{o(1)}\), and real support through \(T^{1+o(1)}\).
The complete additive second moment counts exactly congruent
pairs of this stock. In such a pair the two gcds with \(d\)
agree; write their actual common value \(g\mid d\), and then
\(q=d/g,\ Z=T^{1+o(1)}/g,\ Q=D/g\).
The normalized roots are genuine \(q\)-units and lie in the
smooth \(Z\)-stock. Discard the original positive weights
at a subpower cost. For \(g>\sqrt D\) the genuine AP cap
costs \(T^{o(1)}Z^{2/3}\) after summing over the
\(Q^{1/3+o(1)}\) possible \(q\)'s (the cap contributes
\(Q^{-1/3}\); for \(Q=O(1)\) use the trivial bound).
Sum over real smooth \(g\)'s in dyadic bins to get
\(T^{2/3+o(1)}D^{-1/6}\).
For the other \(g\)'s, \(Q\) is a genuine polynomial scale.

## 2. Factor the short side of the exact multiplicative norm

Choose \(j-1\) prime-product factor intervals of heights
\(B=Q^{(1+\rho)/j}\) and one long height \(A=Z/B^{j-1}\),
with a factor \(y^{O(j)}\) slack for genuine greedy prefixes.
These **cover every real smooth root** \(n\le Z\): fill
the first short factors until just after passing \(B\),
or exhaust the root and take all later factors equal to
one. Each used short factor is \(\le yB\); if all are
filled the remainder is \(\le A\). When \(n\) is a unit
modulo \(q\), all its genuine factors are units.
Use this new positive product inventory only to majorize
the complete congruent-pair count. It need not majorize
the original additive Fourier sum pointwise.

For the \(j\) actual factor stocks \(\mathcal B_i\) let
\(L_i(q)\) be the number of congruences between products of
\(j\) elements of \(\mathcal B_i\), restricted to \(q\)-units.
Complete multiplicative Parseval on \(U_q\) and Hölder give
\[
 \#\{u\equiv v\bmod q\ {\rm in\ the\ factor\ inventory}\}
              \le\prod_i L_i(q)^{1/j}.
\]
Apply Hölder again on the same actual smooth \(q\)-bank.
The \(j\)-fold product weights are bounded by \(T^{o(1)}\)
by the divisor bound, and the physical product heights
are \(H_i=B^j\) or \(H_i=A^j\), up to slack.

For the long product stock \(H_i\ge Q\) the ordinary
AP cap and count of genuine \(q\)'s give
\(\sum_qL_i(q)\ll T^{o(1)}H_i^{2/3}\).
For a short stock of product height \(H=Q^{1+\rho}\)
the literal zero gap costs \(T^{o(1)}Q^{1/3}H^{1/3}\).
For all nonzero gaps, the set of actual labels
\(\Delta=qk\), \(q\asymp Q\) smooth, \(0<|k|\ll H/Q\)
has at most \(T^{o(1)}H Q^{-2/3}\) elements, with
divisor-many repeats. By Cauchy and the current
same-cutoff \(E(H)\) estimate,
\[
 \sum_q L_i(q;\Delta\ne0)
           \ll T^{o(1)} H^{1-\eta/2}Q^{-1/3}.
\]
These two budgets are both
\(T^{o(1)}H^{2/3}Q^{-\rho/3}\)
by the definition of \(\rho\).
Thus at a fixed \(g\) the two Hölder operations give
\(T^{o(1)}(T/g)^{2/3}(D/g)^{-b_j}\).
Summing over the genuine smooth \(g\)'s uses dyadic
exponent \(-1/3+b_j<0\); the earlier large-\(g\) budget
is smaller since \(b_j<1/6\). This proves (1).

## 3. Insert (1) into the unchanged third-root conductor sum

Let \(\theta_*,\tau\) be the
[verified native-range constants](polylog-friable-energy-general-cutoff.md#5-sharp-native-height-margin-with-the-same-weighted-transfer).
Use actual fourth-root markers at \(T^\nu\) with
\(\nu<\theta_*\). At conductors \(D\ge T^\kappa\)
bound the same original one Fourier factor by
\(T^{1/3+o(1)}D^{-\tau}\);
(1) supplies the other two in the exact complete second
moment. The resulting power of \(D\) is increasing,
\(2/3-\tau-b_j>0\). At small conductors use the original
trivial estimate. Hence any saving below
\[
           \min\{\nu\tau+\nu b_j,\;(2/3)(\nu-\kappa)\}
                                                               \tag{2}
\]
is valid. This is an explicit bootstrap from the current
unconditional fixed-power bound without the quantitative
CRT/BSG loss in the earlier second-moment receiver.
The \(j\to\infty\) endpoint of (2) means any strict margin
with one sufficiently large fixed \(j\), not a uniform
claim in a growing factor count.

There is also a strict improvement to the particular
earlier inverse recurrence with its deliberately small
constant \(c_\kappa<1/4\). Use \(j=2\), apply its actual
gap inverse to the long product height
\(A^2=Z^2/Q^{1+\rho}\), and keep the new short-factor bound.
For the relevant top conductors \(D\ge T^{3\nu/4}\) and
\(g\le\sqrt D\), \(Q\ge T^{3\nu/8}\), so the earlier
\(\kappa=\theta_*/8\) works on the long stock for
\(\nu\) sufficiently near \(\theta_*\); its diagonal
is smaller. After the genuine \(g\) sum, the added
gain when \(D\asymp T^\nu\) is
\[
 \frac{\eta}{2}\left[c_\kappa\{2-(1+\rho)\nu\}
                        +\frac{\nu}{4-3\eta}\right]
 =c_\kappa\eta+\frac{\eta\nu(1-4c_\kappa)}{2(4-3\eta)} .
\]
The \(g\)-bin exponent
\(-1/3+c_\kappa\eta(1-\rho)/2+\rho/6<0\).
Lower \(D\) have the original strict slack
\((2/3-\tau)(\nu-\log_T D)\);
large \(g\)'s use the independent \(D^{-1/6}\) bound.
For this comparison one can take the starting \(\eta\)
smaller than \(\nu\tau\), as in the earlier strict
improvement argument. This is not a comparison with an
optimal unknown inverse constant.

Both paths are still far short of \(1/4\) total saving.
For example in the fully explicit path
\(\nu\tau\le1/12\) and \(\nu\le1/3\);
even allowing the displayed endpoint for every fixed
iteration leaves the saving below \(0.092\) when
starting in the direct recipe's range.
Nor does the argument extend the Bourgain primitive
numerator to native markers beyond \(T^{3/8}\),
where even the random-residue principal budget would
first fall below the target.
