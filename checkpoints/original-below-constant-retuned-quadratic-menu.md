# A fixed-power improvement below constant amplitude, even with a large menu of quadratic phases

**Proved here.** At square-root density the previously available
\(n^{-2+o(1)}\) projected bound at subpower amplitude can be beaten
by a fixed power on the range below. An arbitrary linear compensation
and a chosen quadratic reading are taken **inside the supremum**.
For typical moduli the latter can have \(n^2\) choices, not just a
subpower menu. There is a corresponding relative statement for actual
integer words, reaching exact scalar congruences beyond \(n^2\).
The required order there grows and the unrestricted scalar eighth
moment remains **OPEN**.

## 1. Statement

Use normalized torus measure, \(e(t)=\exp(2\pi i t)\),
\(X\subset[-M,M]\cap\mathbb Z,\ |X|=n\to\infty\),
\(M\le n^{2+o(1)}\), and a fixed integral cubic \(f\).
Let \(L=\log n\), \(0<\alpha\le1\) fixed, \(\lambda=\exp(-L^{1-\alpha})\).
For any complex weights \(|w_x|\le1\) define
\[
 H_{\mathcal B}(\gamma)=
 \frac1n\sup_{u\in\mathbb T,\ v\in\mathcal B}
 \left|\sum_{x\in X}w_x\,e(ux+vx^2+\gamma f(x))\right|.
\]
There is a constant \(c>0\), independent of \(\alpha\), such that
\[
 \boxed{\quad |\{\gamma:H_{\mathcal B}(\gamma)\ge\lambda\}|
                      \le n^{-2-c\alpha}.\quad}                        \tag{1}
\]
Here **each** of the following is allowed.

1. \(\mathcal B=\{0\}\), with no exceptions.
2. \(\mathcal B=\{j/q:j\in\mathbb Z\}\bmod1\), for all but an
   \(O(n^{-c\alpha})\) fraction of integers \(q\in[Q,2Q]\), for
   **any** \(1\le Q\le n^2\). Consequently this holds for almost
   all primes at each fixed positive power scale up to \(n^2\),
   including the native scale \(p\asymp n\). It is not a claim
   for an arbitrary designated prime.
3. \(\mathcal B=\{j\theta:|j|\le n^2,\ j\in\mathbb Z\}\bmod1\),
   for all but \(O(n^{-c\alpha})\) measure of \(\theta\in\mathbb T\).

The exceptional choices may depend on the **set** and \(f\), not
on the weights: even after one good grid is chosen, (1) is simultaneous
for all fixed weight vectors. The maximizing \(u,v\) may be selected
again at each \(\gamma\), but the weights are not reselected there.
A fixed translation of any grid is harmless by weighting. The
threshold can be multiplied by any fixed positive constant without
changing the assertion. For the **entire** continuum
\(\mathcal B=\mathbb T\) the bound obtained here is \(n^{-c\alpha}\)
rather than (1).

In particular, on the high set in (1) the contribution to the actual
eighth moment is at most \(n^{6-c\alpha}\) (with zero as a grid
choice). The threshold can be as low as
\(\exp(-\sqrt{\log n})\) at \(\alpha=1/2\). This is not a power below
one in normalized amplitude. Neither the ordinary scalar moment
nor the compensated one is asserted to satisfy such a bound on
its **whole** spectrum.

## 2. A fixed-order start uniform over the weights

Use integer lower readings \(R=R(x)\), full readings \(G=(R,f(x))\).
In cases 1–3 take respectively
\[
 R=x,\quad R=(x,x^2\bmod q),\quad
 R=(x,\lfloor Q_*\{\theta x^2\}\rfloor),
 \quad Q_*=\left\lceil n^2 e^{2L^{1-\alpha}} L\right\rceil ,
\]
using least nonnegative representatives. Write \(q_*=1,q,Q_*\)
respectively and \(\sigma=2+\log_n q_*\).
All have
\[
                  |tR(X)|\le n^{\sigma+o(1)}\quad(1\le t\le L),       \tag{2}
\]
where \(tR(X)\) is the set of positive sums, not a dilation.
In each case the left-hand amplitude is bounded by
\[
       \frac1n\sup_{\xi}
       \left|\sum_{x\in X}w_x e(\xi\cdot R(x)+\gamma f(x))\right|
       +o(\lambda).
\]
For the last case substitute the rounded digit divided by \(Q_*\)
for \(\{\theta x^2\}\), at phase error at most \(2\pi n^2/Q_*\).
We will bound the larger supremum itself.

For a nonempty subset \(Y\) write \(a_j(Y),b_j(Y)\) for the collision
probabilities of independent positive words of length \(j\), with
letters uniform in \(Y\), using the **integer** sums of \(G,R\),
respectively. For any sufficiently small fixed \(\epsilon>0\),
there is a fixed \(k\) such that, outside an \(O(n^{-\epsilon})\)
fraction of grid choices,
\[
                      a_k(X)\le n^{-\sigma-2+3\epsilon}.               \tag{3}
\]
Indeed by [the zero-raw chord theorem, (8)](original-zero-raw-four-chords.md#5-arbitrary-linear-compensation-and-high-moments)
take \(k\ge6\) fixed sufficiently large that the probability of
\(\Delta x=\Delta f=0\) is at most \(n^{-4+\epsilon}\).
Here \(\Delta\) denotes the difference of two word sums of the
indicated reading. This proves (3) in the first case. For the other
two, words with \(\Delta x^2=0\) as well have probability
\(\le n^{-6+o(1)}\) by [the exact cubic decoupling start, (8)](original-return-bridge-bounded-pte.md#3-quantitative-start-including-coarse-third-readings)
and convolution contraction: then \(\Delta x^3=0\).
For a **nonzero** such square difference the chance the new digit
sums agree is at most \(n^{o(1)}/q_*\), interpreting the denominator
as \(Q\) in the average over integers. Indeed for case 2 this
requires \(q\mid\Delta x^2\), so use the divisor bound at polynomial
height. For case 3 it implies
\(\|\theta\Delta x^2\|\le k/Q_*\), so use Haar measure. Since
\(q_*\le n^{2+o(1)}\), averaging then Markov prove (3).
All these counts are unweighted and use the original \(X\).
For **every** \(Y\subset X\) with \(|Y|=n^{1-o(1)}\), (3) is
inherited with an additional \(n^{o(1)}\) factor:
\((n/|Y|)^{2k}=n^{o(1)}\) at this **fixed** order.

## 3. Paying for the lower projection at the final order

Suppose the larger supremum is at least \(\lambda_0\), a fixed
positive constant times \(\lambda\), on a set \(E\) of measure at
least \(n^{-2-\delta}\), where \(\delta>0\) will be a small constant
times \(\alpha\). We work along such a sequence of good grids, using
(3) with \(\epsilon=\delta\). Pass to a subsequence where
\(\sigma\to\sigma_0\).

Use the [individual real-part selection](original-projected-high-vertical-equivalence.md#2-two-flattenings-without-a-loss-for-the-lower-coordinates):
choose lower phases and a rotation measurably at each \(\gamma\)
so the rotated mean real part is at least \(\lambda_0/2\). There is
a set \(X_0\) of at least \(n\lambda_0/4=n^{1-o(1)}\) letters whose
individual rotated real parts average at least \(\lambda_0/4\) over
\(E\). Every nonempty \(Y\subset X_0\) thus retains normalized
amplitude at least \(\lambda_0/8\) on measure at least
\(\lambda_0|E|/8\); this set of angles may depend on \(Y\).
Cauchy on the actual lower coefficients of the \(j\)-th power,
then integration in \(\gamma\) and domination by the unweighted
collision count, give
\[
       a_j(Y)\ge \frac{|E|(\lambda_0/8)^{2j+1}}{|jR(Y)|}.             \tag{4}
\]
In particular the amplitude loss is \(n^{o(1)}\) even at
\(t=\lfloor L^{\alpha/2}\rfloor\). By (2),
\[
                           a_t(X_0)\ge n^{-\sigma_0-2-\delta-o(1)}.   \tag{5}
\]

The same statement for a projected return does **not** follow
by dropping a coordinate in (5). We need an *upper* estimate
on \(b_t\). Pass to a further subsequence on which for every fixed
\(j\), \(-\log_n b_j(X_0)\to s_j\), and put \(s=\sup_j s_j\).
The first flattening in the cited argument, applied to \(R(X_0)\),
gives a single \(X_1\subset X_0\), \(|X_1|=n^{1-o(1)}\), with
\[
                      |jR(X_1)|\le n^{s+o(1)}\quad(j\text{ fixed}).
\]
Explicitly a slowly growing order with collision exponents at that
order and four times it both tending to \(s\) yields a heavy
small-doubling level by polynomial Balog–Szemerédi–Gowers; fixing
all but one letter and taking **fixed** Plünnecke folds supplies
these bounds. Equation (4) for \(j=k,Y=X_1\), and (3) on this
subset, now force \(s\ge\sigma_0-4\delta\). Since \(t\to\infty\)
and the \(b_j\)'s decrease, on the **original selection** we get
\[
                            b_t(X_0)\le n^{-\sigma_0+4\delta+o(1)}.   \tag{6}
\]
In particular neither a growing-order Plünnecke bound nor a
growing power of a subset-density loss has been used.

## 4. Use the return bridge before projecting, and lift the lower digit back afterwards

On \(X_0\) apply [the return-bridge construction, §§2.1–2.3](original-return-bridge-bounded-pte.md#21-small-doubling-at-an-earlier-scale-with-mass-on-the-same-return)
to the full integer readings \(G\) with their first \(R\) coordinates
as projection. Write \(a_j,b_j\) for this input. By (3), (5), (6),
\[
 D_0=\log(a_k/a_t)\le(4\delta+o(1))L,\qquad
 B_0=\log(b_t/a_t)\le(2+5\delta+o(1))L,\qquad
 h=1+\log L+D_0/\log(t/k).
\]
We use the **construction** there, not the dichotomy that required
\(B_0\) small. Until the final vertical contradiction, its only
growth parameter is \(D_0\); all the return probabilities have
polynomial-size reciprocal and the dimension is fixed.
For \(\delta=d_0\alpha\) with \(d_0>0\) small, we have
\[
                 h=o(L),\qquad h\log(2h)\le O(d_0)L+o(L).
\]
Here \(k\) may depend on \(\alpha,d_0\), but for fixed parameters
\(\log(t/k)\sim(\alpha/2)\log L\); the constants in the displayed
\(O(d_0)\) do **not** depend on them.

Thus a translate of a symmetric convex progression
\(P=\ell(\Lambda\cap\mathcal C)\) of rank \(r=O(h)\) contains the
full readings of \(n^{1-O(d_0)-o(1)}\) distinct letters. Moreover
**every** fibre of \(P\) at a fixed lower reading has size at most
\[
            \exp(B_0+O(D_0+h\log(2h)))\le n^{2+O(d_0)+o(1)}.         \tag{7}
\]
Indeed in the proof of (7) there, translates of any fibre by one
representative per distinct lower projected label of \(Z_0\) are
disjoint, irrespective of the fibre label. This is the gain from
using the lower law at the final order in (6).

We must still control the **true** vertical section, not just
the fibres at fixed rounded labels. For case 1 add one unrestricted
integer coordinate \(y=x^2\), in a box \(|y|\le M^2\).
For cases 2 and 3 write \(G(x)=c'+\ell(z_x)\) on the retained set,
and \(\ell_r,c'_r\) for the digit coordinates. Recenter on a retained
\(z_{x_0}\), putting the old addresses in a translate of
\[
                 2\mathcal C\ \cap\ \{|\ell_r(z)|\le q_*\}.
\]
Every integer lower fibre for \(2\mathcal C\) still satisfies (7)
up to a factor \(5^r=n^{o(1)}\): group the lattice points modulo
\(5\Lambda\), subtract a representative and divide by five
inside each class. The quotient points lie in \(\mathcal C\)
and have fixed lower label in that class.

In case 2 add the same \(y\) coordinate and intersect the
difference lattice with \(y\equiv\ell_r(z)\pmod q\), a condition
satisfied by all true differences. At \(y=0\) the digit reading is
one of \(-q,0,q\).
In case 3 add \(y=x^2,\ m=\lfloor\theta x^2\rfloor\) as integer
coordinates and impose on the symmetric body
\[
          |y|\le M^2,\qquad
               |Q_*\theta y-Q_*m-\ell_r(z)|\le1 .
\]
The actual addresses belong to a common translate: after recentering
all coordinates on the reference letter, the expression inside
the last modulus is the difference of two rounding errors in
\([0,1)\). At \(y=0\) the digit is within one of a multiple of
\(Q_*\), hence one of \(O(1)\) integers by the recentered bound.
In particular no dense irrational line of fictitious lifts has
been admitted.

The exact first two readings on address differences are now
\(\ell_x,y\), the third is \(\ell_f\). By (7) the total number of
third readings on the exact vertical is at most \(n^{2+O(d_0)+o(1)}\).
The [exact-vertical occupancy theorem (2)](original-vertical-convex-occupancy-projected-cubic-spectrum.md)
forces
\[
             n^{1-O(d_0)-o(1)}\le n^{2/3+O(d_0)+o(1)} ,
\]
impossible for sufficiently small \(d_0\). This proves (1),
with constants decreased to absorb the exceptional-set estimates.

For \(\mathcal B=\mathbb T\), use \(R=(x,x^2)\) exactly,
\(\sigma=6\), (3) with \(-\sigma\) instead of \(-\sigma-2\)
by the same exact decoupling start. Use the argument with
\(|E|\ge n^{-\delta}\), omitting the base exponent two throughout
(5) and the estimate on \(B_0\) and (7), and no new coordinates in
the final lift. The contradiction is stronger.

## 5. True scalar residue well beyond the shallow square window

Take case 1 or a **good modulus** in case 2. For equal-length
independent words with uniform letters of \(X\), define
\[
   U=(S_1,S_2\bmod q),\qquad T=S_f ,
\]
omitting the second entry in case 1, and write primes for the second
word. At length \(l=\lfloor L^\rho\rfloor\), for every fixed
\(0<\rho\le1\), we have for some \(c'>0\)
\[
        \Pr(T=T'\mid U=U')\le n^{-2-c'\rho}.                            \tag{8}
\]
Here take the good grid in (1) for \(\alpha=\rho/2\).
Indeed for a fixed \(\gamma\), average the \(2l\)-th power of
the normalized amplitude over continuous linear phases and the
uniform grid of \(q\) quadratic phases. By the triangle inequality
on \(U=U'\) this is at most \(\Pr(U=U')\). Off the high set it
is at most \(\lambda^{2l}\), smaller than every fixed inverse power
of \(n\), and \(\Pr(U=U')\ge1/O(l M q)\) by Cauchy. Integrate in
\(\gamma\), using (1).

For any positive integer \(D\) and \(W\ge0\), this implies
\[
 \boxed{\quad
 \Pr(|T-T'|\le W\mid U=U',\ T\equiv T'\pmod D)
                      \le (D+2W)n^{-2-c'\rho}.\quad}                  \tag{9}
\]
For the denominator, Cauchy on \(D\) residue masses in every
\(U\)-row gives a lower bound \(\Pr(U=U')/D\).
For the numerator, each of at most \(1+2W/D\) shifted score
differences costs at most the zero difference by Cauchy on
each \(U\)-row. In particular for arbitrary
\(D,W\le n^{2+c'\rho/2}\), even chosen after the good grid,
(9) is power small. One actual row with the same raw sum, square
residue and scalar residue has a power of \(n\) mutually separated
integer score sums: use the squared-row averaging and bin argument
from [the bridge, §1](original-return-bridge-bounded-pte.md#1-result).
The square reading here is a **congruence**, not an exact value
or a short real interval. There is no requirement that \(q,D\)
be coprime.

## 6. Calibration and limit

The [finite audit](../experiments/original_retuned_projection.py)
checks the full integer versus reduced digit returns, the grid
average/divisor and rotated-digit implications, the lower-row
shifted inequality and an actual fifth-scale dilation. The finite
audit is not an asymptotic test of the constants.

For \(f=x^3,\ X=n[1,n]\) one has \(T_8\ge n^5/4\) by Cauchy.
The exact joint support at every fixed order has size at most
\(O_k(n^4)\) in the first case and for the exceptional choice
\(q=n^2\) in the second; this illustrates why the improved estimate
(3) for a large square grid cannot just be assumed for all moduli.
The true integer readings \(x^2\bmod n^2\) all vanish here.

In particular (9) reaches the scalar modulus size missing in the
[mixed fixed-order bridge](original-mixed-real-modular-disjoint-pte.md)
but with a different lower condition and a growing order. Arbitrary
subpower doubling does not imply subpower growth up to this order.
The next test is to replace \(l=(\log n)^\rho\) by a **fixed**
\(l\) in a power saving over \(n^{-2}\) in (8), or to rule out
that amount of growth between fixed orders and \(l\) on the
actual near-sixth low-fold model. Neither follows by treating
the amplitude cost \(\lambda^{2l}\) as subpower for fixed
power-small amplitudes.
