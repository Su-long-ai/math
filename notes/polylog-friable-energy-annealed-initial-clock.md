# An annealed initial-clock bound with true prime valuations

19 December 2026 UTC. **A payment for an initial interval of the
actual positive clock, not an upper bound in its central
high-missing regime or a proof of S01.**

Freeze \(V,L=\log V,y\le C L^{3/2}\), the allowed prime palette,
and \(\lambda=.748\). Use the finite height weight
\(H^{-\lambda}dH/H\) on \([1,V]\), and the actual old palette
\(B(t)\) obtained by independent uniform appearance times.
We use the proved [fixed-power smooth-energy bound](polylog-friable-energy-bourgain-fixed-power.md)
at some fixed \(\beta=1-\eta\in[.99,1)\), weakening its
saving if needed. In the frozen setting its consequence is
\[
 E(\mathcal S(U;y))\le V^{o(1)}U^\beta\qquad(1\le U\le V).      \tag{1}
\]
For \(U\ge V^\delta\) the cutoff is
\(O_\delta((\log U)^{3/2})\); the fixed exponents in that proof
do not depend on this fixed cutoff constant. For \(U<V^\delta\),
use the trivial \(U^3\), and let \(\delta\) be arbitrarily small
when taking the uniform \(V^{o(1)}\) loss.
In particular (1) also bounds any smaller actual palette.

## 1. Positive expansion of shared and repeated valuations

For fixed \(0<b\le .10\), put \(t=L^{-b}\) and
\(s=b\log L/\log(C' L^{3/2})\) with \(C'\ge\max(1,C)\).
For every allowed \(p\), \(p^{-s}\ge t\).
For a true ordered equal-sum word, let \(v_i=v_p(n_i)\)
and \(v=\sum_i v_i\). Its annealed membership contributes
\(t^{\mathbf1_{v>0}}\) at \(p\). Use the positive pointwise bound
\[
 t^{\mathbf1_{v>0}}
 \le p^{-sv}\left(
       1+\sum_{\substack{0\le j_i\le v_i\\
                         J=\sum_i j_i\ge2}} t\,p^{sJ}
                  \right).                                  \tag{2}
\]
The baseline pays \(v=0,1\); for \(v\ge2\) the actual choice
\(j_i=v_i\) alone reproduces \(t\). This handles repeated
valuations in one slot as well as genuinely shared primes.
No independence of the four roots is assumed.

Expand (2) over the finite allowed primes. Each term has
actual scale labels \(D_i\mid n_i\) and root weights \(n_i^{-s}\).
In height dyads \(n_i\asymp H_i\le H\), write \(n_i=D_i a_i\)
with actual cofactor height \(H_i/D_i\) (inessential constants
can be put in the dyad endpoints). For these fixed labels,
the weighted \(L^4\) norm of slot \(i\) is at most
\[
 V^{o(1)}\,H_i^{-s}(H_i/D_i)^{\beta/4}.
\]
This is positivity of the integer fourth moment, followed by
(1); the integer dilation \(D_i\) preserves the circle norm.
Apply one four-slot Hölder, keeping the exact equality.
Since \(\beta/4-s>0\), summing the dyads costs \(V^{o(1)}\) and
bounds the contribution before label coefficients by
\(V^{o(1)}H^{\beta-4s}\prod_iD_i^{-\beta/4}\).
The uniform \(V^{o(1)}\) is paid once per bound, not once per
prime in the product.

After this step enlarge the label sum positively. The local
Euler factor is at most
\[
 1+t\sum_{J\ge2}\binom{J+3}{3}p^{-(\beta/4-s)J}.
\]
The exponent \(\beta/4-s\) is bounded below by a fixed positive
constant. The total log cost is
\[
 O\left(t\sum_{p\le y}p^{-\beta/2+2s}\right)
 \ll L^{\,\frac32(1-\beta/2)+b+o(1)}=o(L);
\]
the largest permitted exponent is \(.8575+o(1)\).
We conclude
\[
 {\bf E}\,E_{B(t)}(H)\le V^{o(1)}H^{\beta-8b/3+o(1)}
                      \qquad(1\le H\le V).                   \tag{3}
\]
This holds for the full smooth stock, and hence also for its
squarefree version. The expectation in (3) uses the exact
probability \(t^{\omega(\prod_i n_i)}\), before (2).

## 2. What this pays in the actual clock

With the same strict regularized finite potential \(X_{\cal B}\)
as in the [band feedback](polylog-friable-energy-strict-singleton-band-feedback.md),
integrate (3) in the original height measure:
\[
 \log{\bf E}X_{B(L^{-b})}
 \le (\beta-\lambda-8b/3)_+L+o(L).                            \tag{4}
\]
The deterministic diagonal regularizer is \(\exp(o(L))\).
By Jensen and monotonicity, the expected sum of actual
logarithmic jumps from the empty palette up to this time is
bounded by the right side of (4). The same holds up to a fixed
constant for the **positive normalized singleton drift**:
at every insertion the singleton increase is part of the
actual strict increase, and the latter divided by its own
\(X_{\cal B}\) is \(O(p^{-\lambda/4})\) by true-height Minkowski
(the geometric prime-power series is used for full stocks).
Thus it is bounded by a constant times the actual log jump.
Equivalently, the conditional expected sum of these positive
normalized increments is their integral with the original
hazard \(dt/(1-t)\). There is no substitution of a random
denominator by its expectation.

Consequently the initial interval ending at \(L^{-b}\) is
paid in expected positive drift if
\(b\ge 3(\beta-\lambda)/8=.0945-3\eta/8\).
This is a fixed improvement on the \(.0945\) endpoint, using
only the saving actually available in (1), not a claimed
numerical value for \(\eta\). At \(b=.067\), (4) still allows
\((.073333\ldots-\eta)L+o(L)\); it does not pay the whole
remaining critical time window.

## 3. A condition on a surviving high-missing word

The same log jump cap also gives a separate conditional
pruning. Fix a true ordered strict word \(w\) and, if used,
an actual missing set \(I\) whose primes are all units on \(w\)
and divide its gap. Condition its root supports present and
\(I\) absent. Let \(F(w)\) be the possible top-band prime
divisors of its actual nonzero gap which divide **none** of
the four roots. Tilt the restricted Bernoulli law by
\(1/X_{\cal B}\). For each remaining \(p\in F(w)\setminus I\),
conditioning on all other flags gives old-inclusion odds
\[
 \frac{t}{1-t}\frac{X_{{\cal B}-p}}{X_{{\cal B}+p}}
 \ \ge\ \frac{t}{1-t}e^{-C p^{-\lambda/4}} .
\]
This implies lower binomial domination for the old count on
\(F(w)\setminus I\), by sequential conditioning. The event
\(d(h)\ge D\) implies \(|F(w)|\ge D\).
If \(|I|\le D/2\), an old-free count below \(ctD\) thus loses
\(\exp(-c'tD)\), **before** intersecting with the high \(d\)
event (which is decreasing in these flags).
Summing over actual word height weights and using
\({\cal Q}_{\cal B}/X_{\cal B}\le1\) bounds the unmarked
normalized strict bad part by
\(D_{\max}\exp(-c'tD)\), where \(D_{\max}\ll L/\log P\)
bounds the literal missing weight. For a factorial sum this
argument is per designated missing set: retain its original
multiplicity and norm rather than dropping its menu.

For scale comparison, on a true top-band time layer
\(t\asymp L^{-b}\), the duration \(O(L^{-b})\) in
[the donor payment](polylog-friable-energy-strict-singleton-band-feedback.md#5-a-same-clock-payment-from-the-true-whole-word-donor-support)
allows a joint threshold \(W=L^{1+3b-\epsilon}\);
the central donor count there is \(O(L^{.378-b}/\log L)\).
Outside that payment the troublesome missing exponent is
at least \(.622+4b-\epsilon\), and the above pruning then
forces free old count at least \(L^{.622+3b-\epsilon+o(1)}\).
At \(b=.067\) these exponents are approximately \(.890\) and
\(.823\), respectively. This keeps the same real gap and
roots, but does not bound their surviving thick strict moment.

## 4. Two actual edge payments in the shortened strict receiver

This section concerns the squarefree old stock in (4) of the
[strict band feedback](polylog-friable-energy-strict-singleton-band-feedback.md),
not the original singleton source word. At the actual short
height \(Z=H/P\), majorize \(e(h)^2\) by the ordered strict
count \(r(h)(r(h)-1)\). For a word \(x-x'=z-z'=h\ne0\) in this
count let \(S=x+z'=x'+z\) be its true crossed sum. We can pay
either of the following parts of that shortened receiver
up to the real time \(t_0=L^{-.067}\):
\[
       |h|\ge Z-Z^{.919}, \qquad S\ge 2Z-Z^{.926}.              \tag{5}
\]
Neither condition is required of the surviving words.

At \(t_0\) use the squarefree specialization of (2) with
\(s=2(.067)/3+o(1)\). For the first condition in (5) the two
larger endpoints are in \([Z-W,Z]\), \(W=Z^{.919}\), and the
two smaller endpoints are \(\le W\); for the second all four
are in \([Z-W,Z]\), \(W=Z^{.926}\).
In a fixed label tuple with \(D_i\le W\) in high slots, a top
cofactor lies in a real divided window of length \(W/D_i\).
A low slot can use its actual root dyad of upper height
\(U_i\le O(W)\), with \(D_i\le U_i\).
A smooth window with at least one index and length \(J\)
contains at most \(V^{o(1)}(1+J)^{1/3}\) actual roots:
a root above \(J\) has an actual divisor in \([J,yJ]\)
which marks \(O(1)\) integers in the window; smaller roots
are covered by Rankin. For any three slots the fourth root
is determined. Take the geometric mean of the four possible
three-slot counts, and include the true root weights \(n_i^{-s}\).
This charges \(D_i^{-1/4}\) in each slot. The low dyad costs
\(U_i^{1/4-s}\), and so can be summed at \(W\).
The resulting physical exponents are
\[
    .919(1-2s)-2s=.747569333\ldots+o(1),\qquad
    .926-4s=.747333333\ldots+o(1),
\]
both below \(\lambda=.748\). The small-label Euler cost is
sublinear in \(L\), using \(1/4\) for the slot divisor exponent.

If a high \(D_i>W\), every selected prime in the squarefree
expansion occurs in at least two labels, hence
\(\prod_i D_i\ge(\max_iD_i)^2>W^2\). Use
\(W^{-2\delta}\prod_i D_i^\delta\) with \(\delta=.055\) and
the true-height Hölder argument of §1, retaining the shorter
low heights in the first case. The Euler log now has exponent
at most
\[
   .067+\tfrac32(1-\beta/2+2\delta)\le .9895 .
\]
With \(c=\beta/4-s\), the physical exponents are
\(2c(1+.919)-2\delta(.919)\) and \(\beta-4s-2\delta(.926)\);
using \(\beta\le1\), both are below \(.721\) in the limit.
Finite initial small heights cause no loss in the uniform
\(V^{o(1)}\) estimate. Thus both positive strict edge counts
have annealed finite norm \(\exp(o(L))\) at \(t_0\).

For all earlier \(t\), use monotonicity of the unweighted
positive edge count in the actual old stock, not the
valuation expansion at smaller \(t\). Multiplying by the
literal bound \(d_{J'}(h)\ll L\) shows that the annealed
edge part \({\cal T}_{\rm edge}\) of the true shortened
missing-prime integral is \(\exp(o(L))\), uniformly in
the actual receiving band. This applies after the strict
word enlargement above, even though the actual missing
set itself changes with time.

Choose a deterministic \(R=\exp(o(L))\) dominating
\(D_*\) and the last uniform annealed bound by arbitrarily
large fixed powers of \(L\). Before the original \(X_{\cal B}\)
first reaches \(R\), its entire positive log growth is
\(\le\log R+O(1)\), by its bounded single-prime jump.
After that stopping cut, keep the **original** \(X_{\cal B}\)
in the band formula. Jensen gives
\[
 {\bf E}\left[
    {\bf1}_{X_{\cal B}\ge R}m^{3/4}
      ({\cal T}_{\rm edge}/X_{\cal B})^{1/4}\right]
 \le N_P^{3/4}({\bf E}{\cal T}_{\rm edge}/R)^{1/4}.
\]
The polynomial band factors and the hazard up to \(t_0=o(1)\)
are absorbed. This pays the indicated part of the actual
short receiver, not a supposition that its difference or sum
equals an original source address. The earlier
[source height-product trim](polylog-friable-energy-singleton-height-product.md)
does not make such an identification. The complementary
interior strict moment and the balanced main gap remain open.
