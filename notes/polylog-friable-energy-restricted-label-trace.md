# Restricted true-label pair trace beyond the full-bank critical weight

2026-12-16 UTC. **Proved relative trace on genuine sparse
smooth-label families. No proof for the predominant
top-squarefree score sector or the original energy target.**

Fix the original smoothness cutoff \(y\le(\log X)^{3/2}\).
Let \(\mathcal D\) be any set of actual positive \(y\)-smooth
integer labels, fixed while varying the smaller stock
heights, with the genuine count
\[
        \#(\mathcal D\cap[D,2D])\le X^{o(1)}D^{1/3-\delta}
\]
for fixed \(\delta>0\). For a nonzero true signed score \(h\)
let \(w(h)=\max_{d\mid h,\ d\in\mathcal D}d^\gamma\), zero
if there is no label. The signed roots at height \(H\) are
the true nonzero integers whose absolute values are
\(y\)-smooth and \(\le H\).
Write \(r_H^{\rm prim}(h)\) for their primitive ordered
book counts at that literal sum (differences are signed
sums). The target for this note is
\[
        \mathcal A_{\mathcal D}(H)=\sum_{h\ne0}
                              w(h)r_H^{\rm prim}(h).
\]
Let \(K_\gamma\ge1\) be the proper primitive homogeneous
strict single-score envelope at height exponent \(\beta\)
and score weight exponent \(\gamma\). One can take either
the full-label envelope or the same family envelope if the
latter counts all proper comparisons of genuine primitive
books with label weight \(w(h)\). It is not claimed bounded.

Put \(\kappa=\beta-\beta'>0\) and suppose
\[
 \beta'>\frac59+\frac23(\gamma-\delta)
                    +\kappa(\gamma-\delta+1/3),\qquad
 b_*=\frac{\gamma+1/3-\delta}{\beta'-1/3}>1.
                                                               \tag{1}
\]
We use \(\beta'>2/3\). For a very sparse bank one may
reduce the declared \(\delta\) to ensure \(b_*>1\). Then at the actual cutoff
\[
              \mathcal A_{\mathcal D}(H)
                      \ll X^{o(1)}K_\gamma H^{\beta'} .          \tag{2}
\]

## The self-contained restricted trace bootstrap

For high primitive rows \(r_H^{\rm prim}(h)>H^\kappa\),
all but \(O(1)\) partners of any book are proper; thus
their weighted trace is charged by the corresponding
proper weighted square with gain \(H^{-\kappa}\).
On low rows at a fixed maximizing-label dyad \(D\), count
only the actual quotient \(h/d\) for each chosen true
label. This gives the absolute bound
\[
                    X^{o(1)} H^{1+\kappa}
                                   D^{\gamma-2/3-\delta}.       \tag{3}
\]

For the small-\(D\) side use the
[genuine factor fission](polylog-friable-energy-physical-row-transport.md#5-an-absolute-completion-trace-threshold-not-a-global-trace-proof).
In its short product stock of physical height \(J\),
the zero-gap contribution over the actual \(D\) bank is
\(X^{o(1)}D^{1/3-\delta}J^{1/3}\).
Every nonzero true modular equality with actual
\(d\in\mathcal D\) contributes a genuine label to the
normalized literal difference after the common gcd peel
(the roots are units modulo \(d\)). Hence it is paid by
the **same restricted trace** \(\mathcal A_{\mathcal D}\)
times \(D^{-\gamma}\) and divisor multiplicity; the peeled
smooth-gcd sum is subpower at exponent \(\beta'>1/3\).
There is **no downward-closure assumption on**
\(\mathcal D\). The actual label \(d\) is not being
replaced by its divisors or by the full smooth part of
the shortened score. It remains a valid label even when
that full smooth part is not in \(\mathcal D\).

Balance the short bounds at \(J=D^{b_*}\), writing
\(K=\max(K_\gamma,\sup_H \mathcal A_{\mathcal D}(H)/H^{\beta'})\)
for the fixed finite outer range. The long product stock
is counted by the actual AP cap on each unit class,
with the smaller \(D^{1/3-\delta}\) label bank. With
large fixed \(j\), genuine greedy factorization and
the two Hölder steps give the upper on the \(D\)-weighted
trace, valid while \(D^{b_*}<H\) by a power,
\[
 X^{o(1)}K^{1-1/j}H^{2/3}
       D^{\gamma-\delta-(1-1/j)(b_*-1)/3}.                     \tag{4}
\]
In the limiting exponent this attains \(\beta'\) at
\(\log_H D=1/b_*\). Equation (1) is exactly the strict
overlap of the direct threshold in (3) and this endpoint:
\[
 \frac{1+\kappa-\beta'}{2/3-\gamma+\delta}
 <
 \frac{\beta'-1/3}{\gamma+1/3-\delta}.
\]
Choose a fixed cut inside and then \(j\) sufficiently
large. Unusually small \(D\) already use the elementary
trace count. At a macroscopic height maximizing the ratio
the fixed saving in each low-row branch absorbs its
self-envelope. Below \(X^\epsilon\) the elementary count
has loss \(X^{O(\epsilon)+o(1)}\) for arbitrary \(\epsilon\).
This is (2), up to the stated subpower factor.

## Two true families at exponent \(\gamma=.334\)

Take \(\beta=.7498,\ \beta'=.7496,\ \kappa=.0002\),
\(\gamma=.334,\ \delta=13/300=.26/6\).
Equation (1) holds with room; one may put the cut at
\(.6668\).

* Labels whose complete part supported on primes
  \(p\le(\log X)^{6/5}\) has size at least \(d^{.26}\).
  For that genuine part of size \(V\), the small-cutoff
  Rankin exponent is \(1/6\); the remaining smooth
  cofactor costs exponent \(1/3\). In each actual size
  bin the count is \(X^{o(1)}D^{1/3}V^{-1/6}\).
* Labels whose entire powerful part
  \(\prod_{p:v_p(d)\ge2}p^{v_p(d)}\) is at least
  \(d^{.26}\). A true smooth powerful number
  of height \(V\) can be written \(u^2v^3\)
  with both factors smooth and \(v\) squarefree.
  Its count is at most \(X^{o(1)}V^{1/6}
  \sum_{v\ {\rm smooth}}v^{-1/2}\ll X^{o(1)}V^{1/6}\).
  The remaining smooth cofactor of the label
  then costs \((D/V)^{1/3}X^{o(1)}\), giving
  the same total \(D^{-.26/6}\) gain. This
  includes, but is not restricted to, a single
  actual square divisor of that size.

The finite union of the two families still has that count,
so (2) applies to it. In particular if the **full** smooth
part \(h_B\) of a score itself belongs to this family,
the restricted score weight is exactly \(h_B^{.334}\).
A near-critical total trace at that weight can therefore
be reduced to the complementary actual score parts:
they are mostly supported above the small prime cutoff,
and their full powerful part occupies less than
.26 of their logarithmic size. Neither statement requires the cutoff
on roots to be weakened, and neither gives a sparse count
for the full top-squarefree bank.

A third direct example uses a fixed thin palette of primes
all comparable to \((\log X)^{3/2}\). If there are at most
\((\log X)^b\) primes in that palette, then its genuine
smooth labels at polynomial size \(D\) number at most
\(D^{(b-1)_+/(3/2)+o(1)}\). Indeed their total exponents
are \(O(\log D/\log\log X)\), with leading constant
\(2/3\), and the stars-and-bars count gives the stated
power, including repeated prime powers. Thus one fixed
palette with \(b\le1.435\), or a subpower-sized menu of
such palettes, gives the same \(\delta\)-saving. A partial
palette content gives the saving proportionally to its
true log-size share. This does not bound adaptive
score-dependent palettes in the absence of an actual menu
size bound.

## Both axes when the higher native weights are available

This also applies to the low-row terms of the
[same-axis owner envelope](polylog-friable-energy-strict-macromark.md#7-asymmetric-native-owner-and-strict-exponents)
when the true full normalized unit parts \(u_B=H Q\) and
\(v_B=G Q\) are both in the above family. Keep the full
unrestricted proper \(K_\gamma\) in the two high norms;
the low norms use (2) at the **same** exponent \(\gamma\)
on those selected primitive books. The proof of the
[dyadic crossed comparison](polylog-friable-energy-strict-macromark.md#8-the-genuine-cross-axis-sector-from-the-full-native-unit-core)
therefore applies on these substocks with \(\gamma=.334\),
\(b=.3334,\ \beta=.7498\), and
\(m=(\beta+\gamma)/2-b-1/6=251/6000\).
The cross sector with a fixed strict margin
\(\sigma-q<(m/\gamma)(g+h)\) now uses this higher
weight on an actual restricted native family. This is
not a bound on low rows with top-squarefree normalized
labels, and it does not carry an unrestricted higher
trace into a subsequent rich-address promotion.
