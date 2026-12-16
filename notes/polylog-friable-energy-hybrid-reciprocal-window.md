# Hybrid reciprocal maxima on the ordinary score window

16 December 2026 UTC. **A uniform maximal estimate for the actual
score shore, not a bound for the signed two-root pairing.**
We give a separate elementary window proof and keep a reciprocal
phase when passing to Mellin frequency. The estimates on the window
itself are not meant to supersede the
[mixed integer moment](https://github.com/Su-long-ai/math/blob/649516733db072469229eb387e732dacc0c35b9c/notes/polylog-friable-energy-ordinary-mixed-window.md).
The new point here is that a different real twist can be selected
for every modular frequency, **after** choosing the prime.

## 1. A hybrid large-values lemma

Let \(T\) be a fixed polynomial scale in \(X\), \(k\ge2\) fixed,
\(R=T^\rho\) with \(\rho>0\) fixed, \(1\le W\le X^{O(1)}\).
Take a finite stock of positive integers \(q\asymp Q\le X^{O(1)}\)
with nonnegative envelopes \(A_q\). Let \(L\) be the maximum number
of distinct actual \(k\)-fold products in any log interval of length
\(2/W\). Always
\[
 L\ll_k 1+Q^k/W;
\]
for a smooth stock one also has
\(L\ll X^{o(1)}(1+Q^k/W)^{1/3}\) by the real interval cap.
Write
\[
 S_c(\tau)=\sum_{r\nmid q} a_q (q/Q)^{i\tau} e_r(c\bar q),
 \qquad e_r(x)=\exp(2\pi i x/r).
\]
For a positive proportion of the primes \(R\le r<2R\), simultaneously
for **all** \(|a_q|\le A_q\), and for arbitrary 1-separated sets
\(\mathcal T_c\) in a common interval of length \(2W\), one has
\[
 \boxed{\displaystyle
 \sum_{c\bmod r}\ \sum_{\tau\in\mathcal T_c}|S_c(\tau)|^{2k}
       \ll X^{o(1)} W(R+L)\|A\|_2^{2k}.}                       \tag{1}
\]
The sets may be different for each \(c\) and may be chosen
adaptively. Only the **envelope**, not the coefficients, has to
be fixed before selecting \(r\); for one use of (1) the same
coefficients must be used across \(c,\tau\). Any common translate
of the interval is absorbed into the coefficients. Any fixed
finite list of such tests can be imposed at the same prime by
increasing the implicit constants.

Indeed, on \([-2W,2W]\) the nonnegative kernel
\[
 \frac{1}{2\pi W}
     \left(\frac{\sin(\tau/(2W))}{\tau/(2W)}\right)^2
\]
is \(\gg1/W\), with transform \((1-W|\xi|)_+\) in the convention
\(\int K(\tau)e^{i\tau\xi}\,d\tau\).
Integrate the \(2k\)-th power against this kernel and average over
all \(c\). After orthogonality and absolute majorization this is
bounded by the positive envelope count satisfying
\[
 \sum_{i\le k}\bar q_i=\sum_{i>k}\bar q_i\pmod r,
 \qquad \left|\log\frac{\prod_{i\le k}q_i}{\prod_{i>k}q_i}\right|
                  \le 1/W,                                     \tag{2}
\]
all \(q_i\) units. If the first relation is an exact *rational*
reciprocal equality, the [reciprocal entropy estimate](polylog-friable-energy-reciprocal-entropy.md)
bounds it by \(X^{o(1)}\|A\|_2^{2k}\), even without the real gate.
Otherwise the cleared numerator is a fixed nonzero integer of
polynomial height, so the proportion of bank primes dividing it
is \(\ll X^{o(1)}/R\). For the real gate alone let \(B(n)\)
be the actual product coefficient with weights \(A\).
Divisor multiplicity gives
\(\sum_n B(n)^2\le X^{o(1)}\|A\|_2^{2k}\). The symmetric
log-neighbour relation has maximum degree \(L\), so its total
\(B(n)B(m)\)-weight is at most \(L\sum B(n)^2\).
Markov on the **positive** count in (2) proves uniformly
\[
 \frac1{rW}\sum_{c\bmod r}\int_{-2W}^{2W}|S_c(\tau)|^{2k}d\tau
       \ll X^{o(1)}(1+L/R)\|A\|_2^{2k}.
\]
The derivative has the same envelope up to a constant depending
on the dyad. For each selected point apply
\(
 |f(\tau)|^{2k}\ll_k\int_\tau^{\tau+1}
 (|f|^{2k}+|f'|^{2k})
\),
by the fundamental theorem of calculus and Hölder. Summing the
disjoint intervals proves (1), including a supremum for every
\(c\) as a special case.

## 2. Actual score multiplicities and an elementary false budget

Use the [ordinary quotient trim](polylog-friable-energy-trace-marked-cycles.md)
with \(\gamma=.334,\ \beta'=.7496\). Work on one positive
gap orientation \(h=x-x'>0\) and actual dyads
\[
 d\asymp D=T^\nu,\quad q\asymp Q=T^\theta,\quad j\asymp J=T^b,
 \quad .62\le\nu\le .754,\quad\theta\ge .24,\quad
 \theta+b\le1-\nu
\]
up to subpower endpoint factors. Retain the smooth \(d\)-stock
and the actual admissible bad-part \(j\)-stock. As in the
[ordinary interval source](https://github.com/Su-long-ai/math/blob/649516733db072469229eb387e732dacc0c35b9c/notes/polylog-friable-energy-ordinary-prime-interval-source.md),
we may enlarge to all \(q\) in the dyad **on the positive
counting side** and take the independent product of the \(d,j\)
menus. Put
\[
 t=dj,\qquad M=\#\{(d,j)\},\qquad
 M\le X^{o(1)}T^u,\quad u=\nu/3+b/2\le .38-\nu/6<.277 .
\]
The multiplicity of any individual \(t\) or \(qt\) is subpower.
Let \(V=DQJ,\ H=T^\sigma,\ \sigma=.005,\ R=T^{.28}\).
For disjoint real bins of length \(H\) let \(M_I\) count actual
score books \(qt\), and \(N_I\) count actual smooth root-pair
differences. Then
\[
 \sum_I M_I^2\ll X^{o(1)}
 \left(MQ+\min\{M^2H,MQH,M^{3/2}(QH)^{1/2}\}\right),
 \qquad \sum_I N_I^2\ll X^{o(1)} T^{1+\sigma/3}.                \tag{3}
\]
In fact the first bound needs only the dyad, multiplicity and
\(H Q=o(DJ)\), not smoothness. Equal scores cost \(X^{o(1)}MQ\).
For unequal scores within \(O(H)\), \(g=(q,q')\) divides their
nonzero difference, so \(g\ll H\). At fixed \(t,t'\) all possible
reduced fractions \(q'/q\) lie in one interval of length
\(O(H/(QDJ))=o(Q^{-2})\), hence there is at most one.
For \(g\asymp G\) this costs \(O(M^2G)\). Alternatively choose
\(g,t,q/g\) and the signed nonzero
\((qt-q't')/g\). The product \((q'/g)t'\) is fixed, leaving
divisor-many options. This costs \(X^{o(1)}MQH/G\). Use both
bounds and their geometric mean and sum the dyads. On the root
side a fixed first root leaves at most \(X^{o(1)}H^{1/3}\)
choices in the second-root interval. Sum over all pairs to get
(3). The Cauchy pairing also permits a bounded number of
neighbouring bins.

Choose a nonnegative compactly supported smooth \(w\) with
\(w(0)=1\). For every prime \(r\asymp R\), restrict to units
\(h,t,q\bmod r\). On the support of
\(w((V/H)\log(h/(qt)))\) we have \(|h-qt|=O(H)<r\). Thus
\[
 \frac1r\sum_{a\bmod r,\ a\ne0}
           e_r\big(a(h\bar t\bar q-1)\big)
             ={\bf1}_{h=qt}-\frac1r .                         \tag{4}
\]
Use of the full primitive sum here is essential. The absolute
cost of the subtracted constant, including the true diagonal,
is at most \(X^{o(1)}\) times \(T\) to the power
\[
 \max\{1/2+\sigma/6+(\theta+u)/2-.28,\quad
            1/2+2\sigma/3+u-.28\}
 \ <\ .7496-.334\nu-.019.                                     \tag{5}
\]
This follows from (3), using only \(MQ+M^2H\), and the exponent
bounds above. At a positive proportion of bank primes the unit
restriction loses only an \(X^{o(1)}/R\) fraction of the original
true words, since each nonzero true \(h=qt\) has divisor-many
bank prime factors. This event and (1) hold simultaneously.

## 3. A maximal saving with independently selected real frequencies

The Mellin expansion of the window in (4), with \(W_0=V/H\),
uses \((h/(qt))^{i\tau}\) and a density
\((2\pi W_0)^{-1}\widehat w(\tau/W_0)\) in the usual negative-sign
transform convention. It can be truncated to \(|\tau|\le T\)
with arbitrary power accuracy for the whole sum, by rapid decay
and \(W_0\le T^{1-.005+o(1)}\). The \(q\)-polynomial, up to a
unit scalar, is literally \(S_{ah\bar t}(-\tau)\) with the
ordinary interval coefficients. The use of the reciprocal here
resembles the [factored upper-band source](https://github.com/Su-long-ai/math/blob/649516733db072469229eb387e732dacc0c35b9c/notes/polylog-friable-energy-ordinary-factored-reciprocal.md)
but we use just the auxiliary prime, no native \(q\)-character.

Write \(n_z\) for the number of actual \(t\)-books in nonzero
class \(z\bmod r\). At the same prime one may require
\(\sum_z n_z^2\ll X^{o(1)}(M+M^2/R)\): average the unequal
nonzero differences over bank primes and use divisor multiplicity
on the equalities. For **every** common unit \(B\bmod r\) and
every choice of \(|a_q|\le1\), Hölder and (1) with \(W=T\) give
\[
 \begin{split}
 \sum_{t:\ r\nmid t}\sup_{|\tau|\le T}|S_{B\bar t}(\tau)|
  &\ll X^{o(1)} M^{1-1/(2k)}(1+M/R)^{1/(2k)}
                    (RT+Q^k)^{1/(2k)} Q^{1/2}\\
  &\ll X^{o(1)} Q M^{11/12}\qquad(k=6).                        \tag{6}
 \end{split}
\]
Indeed interpolate the \(n_z\) norm at \(2k/(2k-1)\) between
its first and second norms, then permute the nonzero classes
by \(z\mapsto B/z\). Here \(M\ll R\) and \(6\theta\ge1.44>1.28\).
One can use \(k=5\) if \(\theta\ge .256\) and \(k=4\) if
\(\theta\ge .32\), giving \(QM^{1-1/(2k)}\) there.
The bound (6) allows a **different** real frequency for each
actual \(t\), even after \(B=ah\) has been chosen. It also
allows arbitrary unit-bounded outside weights on the \(t\)'s.

This is a saving over the nominal whole score menu, not over
its physical diagonal. For one common real frequency a modular
second moment can be stronger, and integration can exploit
localization which a supremum forgets. In particular multiplying
(6) by the full root-pair count does **not** reach
\(T^{.7496-.334\nu}\). The primitive average in (4) still pairs
the very same two roots with the real score, and a proof must
use more than a worst-case bound at each \(ah\).

[Finite checks](../experiments/polylog_friable_hybrid_reciprocal_window.py)
cover actual product neighbourhoods, the primitive identity, the
two gcd enumerations, the adaptive Hölder step and exponent margins.
