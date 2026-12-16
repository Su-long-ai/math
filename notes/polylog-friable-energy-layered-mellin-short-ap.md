# Layered Mellin upper bound on a real smooth interval and unit progression

2026-12-16 UTC. **Proved fixed-power improvement over the
local progression capacity up to the square-root index
scale with any fixed margin.** This is an individual
genuine interval/AP bound, not an unrestricted four-root
energy estimate.

Let \(L=\log X\), \(y\le L^{3/2}\) be frozen, and
\(X^\kappa\le V\le X^C\) for fixed positive constants.
Let \(v_0\asymp V\), \(H\le V\), \(W=V/H\ge1\), and
let \(m\ge1\) be a genuine integer modulus with unit
address \(a\bmod m\). Put \(R=Wm=V^\omega\).
Suppose
\[
                0<\omega_-\le\omega\le\omega_+<1/2
\]
with fixed endpoints. There is a fixed \(c>0\) such
that for any fixed nonnegative smooth compact
majorant \(\psi\) of the unit interval,
\[
 \left|\sum_{\substack{n\in\mathcal S(y)\\n\equiv a\bmod m}}
       \lambda(n)\,\psi((n-v_0)/H)\right|
            \ll X^{o(1)} (V/R)^{1/3} V^{-c}.                 \tag{1}
\]
Here \(\mathcal S(y)\) denotes the actual positive
\(y\)-smooth integers, and \(\lambda\) may be any
completely multiplicative function of modulus at
most one. For \(\lambda=1\) this is a genuine
positive bound. For a nonunit residue, divide the
real \(g=(a,m)\), and recheck the hypotheses at
\(V/g,H/g,m/g\); no unconditional nonunit extension
at the original index scale is claimed.

## 1. Two prime-product budgets uniform on the same character-time bank

For a top or intermediate prime dyad \(p\asymp z=L^b\),
write \(a_b=1-1/b\). Normalize its prime Dirichlet
polynomial
\[
 P_{b,\chi}(\sigma,t)=\frac1{M_b}\sum_{p\asymp z,\ p\le y}
       (p/z)^{-\sigma}\lambda(p)\chi(p)p^{-it}
\]
by the number \(M_b\) of primes in the **full** dyad.
A partly cropped dyad or a fixed palette therefore
only restricts coefficients. For dyads \(b\) bounded
away from one, \(M_b\asymp z/\log z\) by the prime
number theorem. The derivatives in \(\sigma,t\) are
\(O(\log L)\) uniformly in the center of the time
interval. Constants in normalizing the prime weights
are immaterial to powers on the short product scale.

Choose a prime-product order \(j\) with
\((2z)^j=Z^{1+o(1)}\), and at most the stated product
height with fixed log slack if necessary.
Each coefficient of \(P^j\) in the actual integer
product inventory has absolute value at most
\[
                       j!(O(1)/M_b)^j
                         \le Z^{-a_b+o(1)}.
\]
The absolute total is at most a fixed constant to
the power \(j\), which is \(X^{o(1)}\); this harmless
loss can also be removed by a fixed normalization.
For a nonnegative smooth majorant of a time interval
of length \(W\), average over all characters mod \(m\).
Exact multiplicative orthogonality only retains
unit product differences \(n-n'\in m\mathbb Z\).
The arch Fourier kernel is bounded by
\(O_A((1+W|n-n'|/Z)^{-A})\), using the true logarithmic
separation on the actual product support.

At \(Z\asymp R=Wm\), the absolute sum of this
kernel over permitted differences is bounded.
Cauchy on each literal difference therefore gives
a moment upper \(X^{o(1)} Z^{-a_b}\), uniformly in
the time center. For \(b\) sufficiently close to
\(3/2\) instead take \(Z=R^{1+\rho}\) with a
small fixed \(\rho>0\). The real diagonal still
costs \(X^{o(1)}Z^{-a_b}\). Use the
[uniform true nonzero-gap bound](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts)
at the actual height \(Z\) for the fixed nonzero
multiples of \(m\). For some fixed \(\eta>0\), the
offdiagonal costs at most
\[
                  X^{o(1)}R^{-1}Z^{4/3-2a_b-\eta}.
\]
The sum over actual nonzero \(h\in m\mathbb Z\)
contributes \(O(Z/R)\) through the same kernel.
For \(1/3-a_b<\eta/4\) and \(\rho\) sufficiently
small compared to \(\eta\), this is bounded by
\(X^{o(1)}Z^{-a_b}\) as well. The conditions on
\(V\) and \(R\) ensure all product heights here
are polynomial in the frozen outer scale \(X\).

## 2. Euler bad sets at every real level

Choose once a fixed
\[
             1/6<\sigma_*<(1-\omega_+)/3
\]
and a fixed \(b_0>1\) with \(b_0(1-\sigma_*)<1\).
Primes below \(L^{b_0}\) cost \(o(L)\) absolutely
in the log Euler product at real parts at least
\(\sigma_*\). All repeated prime-power terms do
also, because \(2\sigma_*>1/3\). For every other
prime dyad test
\[
               |P_{b,\chi}(\sigma,t)|
                      \le L^{-b(a_b-\sigma)-\theta}
\]
with sufficiently small fixed \(\theta>0\).
A threshold beyond the absolute bound requires
no test after a constant adjustment. With this
threshold the dyad contributes at most
\(L^{1-\theta+o(1)}\) to the genuine log Euler sum.
The \(O(\log L)\) dyads still give \(o(L)\).

Markov with the \(2j\)th moment in Section 1 costs
\(Z^{2(a_b-\sigma)+O(\theta)+o(1)}\). Thus
the **lower-bank** exponent in the bad fraction
is \(2\sigma-a_b-O(\theta)\), where away from the
top \(a_b<1/3\) by a fixed margin. The **top-bank**
exponent is
\((1+\rho)(2\sigma-a_b-O(\theta))\).
The factor \(1+\rho\) is applied to the Markov loss
as well as to its moment budget. Since
\(2\sigma_*-1/3>0\), these two estimates yield,
uniformly throughout the strip, a common fixed
\(c_0>0\) such that the character-time bad fraction
is at most
\[
                      R^{-(2\sigma-1/3+c_0)}.                 \tag{2}
\]
A uniform safety margin in thresholds absorbs all
subpower factors. A fine inverse-polylogarithmic
grid on the real strip and the time axis has
polylogarithmic cost per unit time, using the stated
derivative bounds and a slightly relaxed threshold
for the measure estimate. Consequently (2) holds
for the enlarged set where *any* point of the strip
from \(\sigma\) to \(1/3\) is unsafe, on every
translate of a length-\(W\) time interval. Write
\(B_j\) for these nested bad sets. All measures in
(2) are averaged over the same actual characters
modulo \(m\). We did **not** average \(\chi^2\)
in place of \(\chi\); repeated Euler powers were
paid absolutely.

## 3. Layered contour and the square-root threshold

The genuine compact short cutoff at arch center
\(v_0\) has the Mellin transform, on the bounded
strip,
\[
     |\widehat{\psi}_{V,H,v_0}(\sigma+it)|
                  \ll_A W^{-1}(1+|t|/W)^{-A};
\]
the scale is \(H/V\) in the log coordinate.
The finite Euler product is analytic and nonzero
for \(\Re s>0\). Start on the always-safe line
\(1/3\); on each inverse-polylogarithmic time cell
shift to the deepest safe real level \(\sigma_j\)
of a fixed fine mesh down to \(\sigma_*\).
Require the entire strip above that level to be safe
on the cell, using the threshold margin in Section 2.
At a time-cell boundary the horizontal join stays
within the safe strip from whichever adjacent cell
allowed the deeper shift. A join crossing the band
\([\sigma_{j+1},\sigma_j]\) is charged to an adjacent
cell that cannot use level \(j+1\); this costs at
most a polylogarithmic multiple of the time measure
of \(B_{j+1}\), with each boundary counted a bounded
number of times. The short transform is uniform
along these joins. One may stay on \(1/3\) outside
a fixed large polynomial multiple of \(W\); the
completely safe tail there is killed by the
arbitrarily high transform decay. No high-time
growth estimate of a shifted Euler product is needed.

On each finite retained level and on its joins the
good Euler product has modulus \(X^{o(1)}\).
A layer at \(\sigma_j\) is paid by the next lower
bad fraction from (2), so its exponent is
\[
        V^{\sigma_j}
             R^{-(2\sigma_{j+1}-1/3+c_0)}.
\]
Ignoring the arbitrarily fine fixed mesh error this
equals \((V/R)^{1/3}\) times
\(V^{(\sigma_j-1/3)(1-2\omega)-\omega c_0}\),
which has a fixed negative margin. Choose mesh size
much smaller than \(c_0\). At the bottom the
unconditional-in-measure good bound \(V^{\sigma_*}\)
has a fixed margin by choice of \(\sigma_*\).
Sum the normalized transform on successive
length-\(W\) intervals and average over characters
for the exact unit residue inversion. This proves
(1). When \(R\) is merely subpower the statement
does not promise a \(V\)-power gain. No claim is
made at or below the square-root endpoint: even
the top moment gain carries the same height factor
as its Markov loss, and the deepest strip must
remain above \(1/6\).

This improves the earlier
[one-cutoff interval/AP window](polylog-friable-energy-polynomial-paired-mellin.md#3-a-positive-actual-short-interval-consequence)
using its same genuine short moment input. For context,
[Younis, arXiv:2409.05761](https://arxiv.org/abs/2409.05761)
and [Jain, arXiv:2502.10530](https://arxiv.org/abs/2502.10530)
address sharper asymptotics or lower bounds at
different, substantially larger smoothness ranges.
The assertion here is a modest upper at the frozen
logarithmic cutoff. No novelty claim relative to
all existing upper-bound literature is needed.
