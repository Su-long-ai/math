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

## 5. Absolute payment for short physical spans at arbitrary locations

Keep the same squarefree clock with the fixed \(V,y\), the original
\(\lambda=.748\), \(d\nu(H)=H^{-\lambda}dH/H\), and \(X_B\ge D_*\ge1\).
Fix \(a_0>0\) and use \(V^{a_0}\le H\le V\). There is a fixed
\(\delta>0\) such that, uniformly for \(b\in[.03,.08]\) and the
actual time \(t=L^{-b}\), the original positive cross-coprime words
\[
 (x,x+h,x+k,x+h+k),\qquad h,k>0,\qquad h+k\le H^{.622+4b+\delta}
\]
at height \(H\), with the original mask
\(\gcd(x(x+k),(x+h)(x+h+k))=1\), have normalized expected
height integral \(\mathbf E_t\int Y_B(H)\,d\nu(H)/X_B\ll V^{-c}\)
for some \(c>0\). There is no actual \(Q_B\) or axis-multiplicity gate.
This is a payment of a specified source region, not a claim that
surviving words must have a short span.

**Keep all physical locations.** Put \(J=H^\vartheta\), where
\(\vartheta=.622+4b+\delta\). In a dyad with largest root in \([R,2R]\),
\(R>2J\), every actual root is in \([R/2,2R]\). The intervals
\([jJ,(j+2)J]\) cover all possible four-root placements of span
at most \(J\): choose the bin containing the smallest actual
root. Each point is in only \(O(1)\) windows. Write \(N_I\)
for the size of the **full frozen** smooth stock in the
resulting window intersected with \([R/2,2R]\).
Three ordered roots determine the fourth in the original
integer equation. Thus the deterministic source count is
at most
\[
 \sum_I N_I^3\le(\max_I N_I)\sum_I N_I^2 .
\]
This sum does not charge a separate menu of all possible window
centers.

For \(R\ge H^{.99}\), use both
[mixed-cell estimates](polylog-friable-energy-mixed-cell-ap.md).
In each of the two true height shells with bases \(R/2,R\),
take the ambient parameter \(X=V\), modulus \(m=1\), and
real resolution comparable to the shell base divided by \(J\).
For \(0<\delta\le .001\) its logarithmic exponent against the
shell base is in \([.04,.27]\) for all sufficiently large \(V\),
uniformly in \(b,H,R\). Both height bases are polynomial in the
same ambient \(V\). This resolution range is inside Theorem 1's
fixed interior range and strictly below the upper endpoint in
Theorem 2 (which exceeds \(1/2\)). Theorem 2 bounds the maximum
window stock by \(V^{o(1)}J^{1/3}H^{-c_1}\).
For the square sum, each of the length-\(2J\) windows meets
\(O(1)\) of either shell's length-\(J\) cells, and each cell
meets only \(O(1)\) windows. Cauchy for these bounded
overlaps and for the two shells, followed by Theorem 1, gives
\[
 \sum_I N_I^2\ll V^{o(1)}R^{1/3}J^{1/3}H^{-c_2}
\]
for fixed \(c_1,c_2>0\). These cells are just a deterministic
cover of the original four roots, not four independent stocks.
For \(2J<R<H^{.99}\) the elementary interval and stock bounds
give the same product \(R^{1/3}J^{2/3}\), without the two savings.

**Pay the true flag union once.** Discard the original words
with any actual pair gcd above \(H^\zeta\), where \(\zeta>0\)
will be fixed sufficiently small. The
[original pair-gcd power moment](polylog-friable-energy-sparse-fixed-shape-stars.md#a-quantitative-power-moment-for-the-original-gcd-tail)
pays their normalized contribution with the same \(X_B\);
its positive exponent and Euler bounds are uniform on this
compact clock band. For the other squarefree words let \(M\)
be the product of distinct primes in the four original roots.
Their product divided by the product of the six true pair
gcds is at most \(M\), prime by prime. In the dyad \(R>2J\)
this gives \(M\gg R^4 H^{-6\zeta}\).
The exact flag presence probability is \(t^{\omega(M)}\),
where \(\omega(M)\) denotes the number of distinct prime
factors. Since \(p\le y\), this is at most
\(V^{o(1)}R^{-4s_b}H^{6s_b\zeta}\), \(s_b=2b/3\), uniformly.
The same shared prime is never paid separately at its slots.

The resulting large-root exponent before the mixed-cell
gain and the gcd debit is
\[
 1/3-4s_b+2\vartheta/3=.748+2\delta/3.
\]
The intermediate dyads save at least
\(.01(1/3-4s_b)\ge .0012\) even without the mixed-cell gain.
For \(R\le2J\), all the roots are at height \(O(J)\).
Use the absolute annealed count (3) at this true smaller
height with the cutoff still frozen. Even with \(\beta=1\)
its exponent at \(\delta=0\) is
\((.622+4b)(1-8b/3)\le .74104\) on the band. It therefore
has fixed slack for sufficiently small \(\delta\).
Choose \(\delta,\zeta\) after the uniform cell savings, so
\(2\delta/3+\sup_b 6s_b\zeta\) is strictly below both
large-root and intermediate gains. Summing the logarithmic
number of genuine height dyads costs only \(V^{o(1)}\).
For these absolute good counts use \(Y_B/X_B\le Y_B\)
pointwise, then take expectation and use the original finite
height integral. The bad gcds use their separate estimate
directly in that same normalized measure. No ratio of
expectations and no change in the time law is involved.

At \(b=.0669\) the elementary aggregated span budget meets
\(.748\) at exponent \(.8896\); the mixed-cell savings give
a fixed extension, with no numerical claim about \(\delta\).
The top-edge sum window in §4 is pinned to the actual upper
height and cannot be translated to every physical location
without accounting for the locations. The
[short quotient comparison](polylog-friable-energy-sparse-fixed-shape-stars.md#longer-true-quotient-windows-by-charging-only-fresh-support)
is instead relative to thick actual rows: even its elementary
local placement exponent at span \(.8896\) is about \(.2075\)
at the sample clock, so it cannot be charged to a row of
exponent \(.2073\) by that relative comparison. At \(Q_B\)
exponent \(.7500\), rows near \(.2073\) on all three axes
also fail both the ordinary thin-axis and optimized
whole-shore conditions of that note. These are comparisons of
the proved numerical gates, not assertions that those
particular bins are populated. General long-span words
and S01 remain open.

### Unequal physical axes: a bound for the product of the two gaps

The two gaps need not both fit the short-span scale. On the same
clock band and the same original normalization, there is a fixed
\(\delta_1>0\) such that the positive source with
\[
                   hk\le H^{1.244+8b+\delta_1}
\]
has normalized expected height integral \(O(V^{-c})\).
No \(Q_B\) gate, lower row multiplicity, or preset center is used.
Partition only the longer physical gap into ordinary upper dyads.
By positive enlargement it suffices to compare genuine short and
long gap bounds \(J=H^\mu\le K=H^\nu\) with
\(\mu+\nu=1.244+8b+2\delta_1\), \(\nu\le1\).
In detail, cap the original long dyad's upper endpoint at \(H\).
If it is below the square root of the desired product \(JK\),
enlarge both bounds to that square root. Otherwise enlarge the
short bound to \(JK\) divided by that upper endpoint; the extra
\(\delta_1\) absorbs the dyadic factor of two. Taking
\(2\delta_1\le .001\) gives \(.484\le\mu<.943\) uniformly.
There are only logarithmically many initial dyads.

**Count the two complete books in the original word.**
Put \(g=\min(h,k)\) and \(\ell=\max(h,k)\), so the two actual
books for this count are \((x,x+g)\) and
\((x+\ell,x+\ell+g)\). This is a change of counting order
only: if \(g=k\), the original cross-coprime gate is not
transposed or inferred for these books. The first book
supplies the actual nonzero \(g\). Once its two roots
and the start of the other book are chosen, the other
root and both original physical gaps are determined.
Use true dyads with the two book maxima in \([R,2R]\) and
\([T,2T]\), respectively, so \(R\le T\le H\) for dyadic
lower endpoints. Retain the same actual pair-gcd cut as
above, chosen again after the fixed saving.

When \(R>2J\), the two roots of the first book are comparable
to \(R\), and those of the other book to \(T\). The count of
possible first books in the deterministic full frozen stock
is at most \(V^{o(1)} R^{1/3}J^{1/3}\), by the ordinary
stock and physical interval bounds. If \(R\ge H^{.99}\),
instead compare the adjacent length-\(J\) cells in the two
shells \([R/2,R]\) and \([R,2R]\). Pairs with \(0<g\le J\)
are counted by \(O(\sum_I N_I^2)\), with the same bounded
overlap argument (the diagonal is harmless for this upper).
The true resolution exponent is in \([.04,.53]\) for large
\(V\), uniformly, so mixed-cell Theorem 1 with \(m=1\)
saves a fixed \(H^{-\epsilon}\) on that first-book count.
The second book's start is in the actual interval
\([x,x+K]\) intersected with its physical \(T\)-shell.
Its count is at most \(V^{o(1)}\min(K,T)^{1/3}\); the other
root is its true translate by \(g\). Thus no independent
first moment for the second axis is being multiplied.

The literal squarefree union price for these books is at
most \(V^{o(1)}R^{-2s_b}T^{-2s_b}H^{6s_b\zeta}\), as above.
The crude bound before the gcd debit, divided by
\(H^{1/3-4s_b}J^{1/3}K^{1/3}\), is at most
\[
       (R/H)^{1/3-4s_b}(R/T)^{2s_b}.
\]
This pays \(2J<R<H^{.99}\) with fixed slack, while the
large-\(R\) segment uses the mixed-cell saving.

**Short first books and the actual original denominator.**
If \(R\le2J<T\), the first two true roots are at most \(4J\).
They need not be comparable to each other. Summing their
separate weights \(n^{-s_b}\) over their actual heights
costs at most \(V^{o(1)}J^{2/3-2s_b}\) by Rankin and
dyadic summation. The second book costs at most
\(V^{o(1)}\min(K,T)^{1/3}T^{-2s_b}\) with its two
literal root weights; this is at most \(V^{o(1)}K^{1/3-2s_b}\).
The shared flag correction is still just \(H^{6s_b\zeta+o(1)}\).
The ratio to the displayed common budget before that debit
is now \((J/H)^{1/3-4s_b}(J/K)^{2s_b}\), again a fixed
saving. If \(T\le2J\), all four actual roots are at height
at most \(4J\). The old absolute annealed estimate (3)
has the same bottom-height slack as above, since
\(\mu\le(.622+4b+\delta_1)\).

The common budget's announced height exponent is
\(.748+2\delta_1/3\). Choose \(\delta_1,\zeta\) after
the uniform mixed-cell saving and the fixed medium and
small-height slack. All partitions cost only \(V^{o(1)}\).
For the good counts use \(Y_B/X_B\le Y_B\) before taking
expectation; for the actual bad gcds keep the original
normalized \(Z^*\) comparison. The same finite \(H,t\)
integration as above proves the claim.

For example at \(b=.0669\), the longer physical axis can
be macroscopic and the shorter bound crosses exponent
\(.7792\), without invoking a thick row. This covers a
shape not covered by the preceding short-span condition,
and is not the old short-quotient estimate with an actual
thick row. The comparison is of gates, not an assertion
that any specific dyad is populated. The large-product
remainder and the original S01 statement are not proved.

### A high-\(Q_B\) bridge from the actual short-pair first moment

On the sample band \(b\in[.0669,.0671]\), consider the same
original positive strict cross-coprime source, at true macro
heights \(H\) and on the actual lower gate \(Q_B(H)\ge H^{.81865}\).
Choose either of its two actual difference axes \(j=h\) or \(j=k\).
The portion with
\[
                  0<j\le H^{.9985},\qquad
                         r_A(j)\le H^{.24152}
\]
has original normalized expected height integral \(O(V^{-c})\)
for a fixed \(c>0\). Both roots of the other book remain
completely smooth in the same actual stock. The upper row
gate is on the **same** axis as the physical length bound;
it is not a hypothesis about the other axis. No upper
\(Q_B\) gate is used.

Let \(P_B(H,J)\) count the ordered, distinct actual squarefree
stock pairs of physical distance at most \(J\).
For fixed \(0<\theta<1\) and \(J=H^\theta\) the true annealed
bound, with the original frozen cutoff, is
\[
       {\bf E}_t P_B(H,J)\ll
                 V^{o(1)}H^{1/3-2s_b}J^{1/3},\qquad s_b=2b/3 .
\]
In fact for a pair \(a,c\) take its true \(d=\gcd(a,c)\mid|a-c|\),
hence \(d\le J\). The two squarefree cofactors \(a/d,c/d\)
are coprime to each other and to \(d\), so the literal presence
probability is exactly the product of the three support
weights for \(d,a/d,c/d\). Keep the weight \(t^{\omega(d)}\)
and upper bound the other two by the product of their
\((-s)\)-powers, where \(s=b\log L/\log(C'L^{3/2})=s_b+o(1)\)
as in §1. It is legitimate to drop coprimality afterwards
for a positive deterministic overcount.

On a true maximal-root dyad \([R,2R]\), \(R>2J\), the
two physical roots are both comparable to \(R\). Choose
one genuine cofactor up to \(2R/d\) and use the real
translated interval of length \(O(J/d)\) for the other.
The deterministic caps give
\(V^{o(1)}(R/d)^{1/3}(J/d)^{1/3}\), to which the two
presence weights add \((R/d)^{-2s}\).
For \(R\le2J\), sum the two true cofactor heights separately
using the Rankin stock bound with weight \(n^{-s}\).
This gives \(V^{o(1)}(J/d)^{2/3-2s}\) rather than
assuming both endpoints are comparable. Both cases have the
same divisor factor \(d^{-2/3+2s}\), and
\(\sum_d t^{\omega(d)}d^{-2/3+2s}=V^{o(1)}\) over
the entire frozen squarefree menu, since \(2/3-2s>1/3\).
Summing the genuine height dyads proves the claim at the
indicated physical \(H\), including near the finite endpoint.

At \(\theta=.9985\) the worst exponent in this expectation is
\(.576966666\ldots\). At each deterministic upper height
dyad (capped at \(V\)) apply Markov to that actual positive
pair count. Its monotonicity in both \(H\) and \(J\),
and the logarithmic number of dyads, give
\(P_B(H,H^{.9985})\ll H^{.57701}\) simultaneously on
\(H\ge V^{a_0}\) except with probability \(O(V^{-c_0})\).
The row upper and \(Q_B\) lower tests are still at the
**original** \(H\), not at the rounded-up height. For each
original word counted, choose one actual \(j\)-book from the
true short pairs. Its other book must be among the \(r_A(j)\)
actual ordinary books. This is just a positive regrouping,
also for \(j=k\); it does not change the original coprimality
test. The good count \(Y_B(H)\) therefore satisfies
\[
                 Y_B(H)\ll H^{.81853}
                              \le Q_B(H)H^{-.00012}.
\]
Use \(\int Q_B\,d\nu/X_B\le1\) on the good palettes.
On the exceptional palettes use only the original
\(Y_B\,d\nu/X_B\) integral, bounded by a constant. The
estimate is uniform in each actual \(t\) and uses Fubini,
not a common good event for a continuum of times. The same
comparison works on any fixed compact part of the preceding
clock band whenever \((1+\theta)/3-4b/3+u<e\) with fixed
slack, for an actual same-axis row upper exponent \(u\) and
actual \(Q_B\) lower exponent \(e\).

For comparison take the numerical high bin near
\(Q_B=H^{.8187}\) and three ordinary axis exponents near
\(.2415\). The thin-axis cutoff is below them, and the
[optimized whole-shore condition](polylog-friable-energy-sparse-fixed-shape-stars.md#return-the-varying-third-axis-from-a-complete-actual-shore)
does not pay those exponents together. A physical length
of exponent \(.9985\) need not supply the old short
quotient \(.926\); the untrimmed local index bound at
length exponent \(.9985\) also has exponent about
\(.2436\)--\(.2438\) on this clock band, above the
indicated row scale. The other physical axis can be
macroscopic, so this is a genuine high-\(Q_B\) portion
of the large-product remainder, not a new numerical
threshold for the product gate. The comparisons concern
the proved gates, not nonemptiness or a claim about
the whole high-\(Q_B\) bin. S01 remains open.

### Middle separation through the actual common sum

The original word has three genuine pairings: the two ordinary
difference pairings of gaps \(h,k\), and its two unordered books
at the positive sum \(S=2x+h+k\). These are ways to count the
same word, not transpositions of its original cross-coprime
test. For any of the three, specifying one actual close book
and the label leaves at most the actual row count for its
companion. In the sum pairing, the middle book
\(\{x+h,x+k\}\) has length \(|h-k|\), and the outer book
\(\{x,x+h+k\}\) remains fully smooth in the same palette.
Write \(R(S)\) for the unordered sum books with distinct
endpoints; either ordinary orientation convention only costs
a constant in an upper bound. In particular the preceding
near-pair estimate pays
\[
 |h-k|\le H^{.9985},\qquad R(S)\le H^{.24152}
\]
on \(b\in[.0669,.0671]\) and the actual **lower** gate
\(Q_B(H)\ge H^{.81865}\), with the same fixed margin.
There is no upper \(Q_B\) gate.

There are two complementary bounds with **no** sum-row cap:
\[
\begin{array}{c|c|c}
 b&\hbox{actual middle separation}&\hbox{additional gate}\\ \hline
 [.03,.08]& |h-k|\le H^{.622+4b+\delta}&\hbox{none}\\
 [.0669,.0671]& |h-k|\le H^{.9954}& Q_B(H)\ge H^{.81865}.
\end{array}
\]
Here \(\delta>0\) may be the fixed short-span constant above
or a smaller one. All these counts have \(O(V^{-c})\)
original normalized expected height integral for a fixed
\(c>0\); none of the middle-separation tests is asserted to
hold for every word.

**Use the whole true family of close sum books.**
Let \(R_J(S)\) count those distinct-endpoint unordered
books at \(S\) having length at most \(J\), and put
\(B_J=\sum_S R_J(S)^2\).
The original subcount is at most a constant times
\(\sum_S R_J(S)R(S)\). The identical-book term in
\(B_J\) is \(O(N^2)\). Two different books at the same
\(S\) cannot share an endpoint and both lie in
\([(S-J)/2,(S+J)/2]\). They therefore give an ordinary
strict word of actual span at most \(J\), at constant
multiplicity. One can use the true ordered gap between
the two smaller endpoints to see this directly. The
four-root upper for these words is used without a
cross-coprime mask; it does not transfer that mask
to any auxiliary word.

The pathwise square sum \(\sum_S R(S)^2\ll Q_B+N^2\)
has bounded integral in the actual \(d\nu/X_B\) measure:
the strict part is part of \(X_B\), and the
[diagonal regularizer](polylog-friable-energy-strict-singleton-band-feedback.md#3-what-would-close-the-cutoff-recurrence)
dominates the finite integral of \(N^2\).
The diagonal in \(B_J\) also has a fixed-power small
macro integral by \(N^2\ll V^{o(1)}H^{2/3}\) and \(X_B\ge1\).

For the first row of the table the *good* deterministic
short-span argument above never uses \(C_\perp\).
It applies to these ordinary strict words with all true
pair gcds below the chosen cutoff; the flag union is
still charged only once. The bad pairs of books use
the same ordinary strict \(Z^*\) estimate. In particular
this use is uniform for \(b\in[.03,.08]\): with
\(r=2b/3\) and \(s_*=\lambda/2-1/6+r\), the three
Euler checks there are \(t y^r=O(1)\),
\(t\sum_{p\le y}p^{2s_*-r-\lambda}=O(L/\log L)\),
and \(t\sum_{p\le y}p^{r-\lambda/2}=o(L/\log L)\).
The true bad-gcd exponent is uniformly positive.
Thus \({\bf E}_t\int B_J\,d\nu/X_B\ll V^{-c}\).
Cauchy in the actual finite \(H\)-measure and then
in the actual palette law gives the first row without
any \(Q_B\) gate.

For the second row take \(J=H^{.9954}\).
Use only the crude spatial cells in the short-span
proof for the good off-diagonal. On maximal-root dyads
\(R>2J\) its annealed count is at most
\(V^{o(1)}R^{1/3-4s_b}J^{2/3}H^{6s_b\zeta}\);
the worst height exponent before the small gcd debit
is \(.818533333\ldots\). For \(R\le2J\), use the
entire true height \(O(J)\) in (3), whose worst exponent
is at most \(.81782064\). Choose \(\zeta\) and the fixed
Markov slack inside the first strict margin. The good
count, with its monotone actual gcd cutoff, can thus
be bounded by \(H^{.81859}\) outside a power-small
exception after rounding up the physical dyads.
On the actual high-\(Q_B\) gate at \(H\), also
\(N^2\ll Q_B\); the good and diagonal terms of \(B_J\)
therefore give \(Y_B/Q_B\ll H^{-c'}\) by the true
sum-row Cauchy comparison. The bad gcd part is not
bounded pointwise by \(Q_B\) with a power saving:
use the original integral of \(Z^*/X_B\) and Cauchy
with the bounded square-sum integral. On rare palettes
charge only the original positive source integral.
This proves the second row with the same finite
normalization.

Both physical difference axes can be macroscopic here,
even when the middle separation is small, so the
product and single-short-axis bounds need not apply.
The earlier
[equal-sum middle-gap estimates](polylog-friable-energy-equal-sum-middle-gap.md)
use a different unweighted budget or an actual total
exponent below \(.75\) with a thick crossing axis.
Neither a small middle separation nor a light sum row
is forced on the remaining long-axis source. The
combined payment does not close the whole high-\(Q_B\)
bin or S01.

## 6. External close neighbours, including a small true return budget

Keep the sample band \(b\in[.0669,.0671]\), \(t=L^{-b}\), fixed
macro range \(V^{a_0}\le H\le V\), and the same finite \(X_B\) and
height measure \(d\nu=H^{-\lambda}dH/H\) as in §5. Write \(A_B(H)\)
for the actual squarefree stock, \(N=N_B(H)\). Put
\(J=H^\theta\) and \(m=\lfloor\kappa\log H/\log L\rfloor\) for fixed
\(\theta>0,\ \kappa\ge0\). Call an existing root \(u\in A_B(H)\)
hazardous if some **distinct** squarefree \(y\)-friable integer \(v\le H\)
using the frozen allowed palette satisfies
\[
  0<|u-v|\le J,\qquad |\operatorname{supp}(v)\setminus B|\le m .
\]
Write \(A_{\rm haz}\) for these existing roots. The neighbour \(v\)
need not be a slot of the original word or belong to \(B\). In
particular a nonhazardous root has no such neighbour in **any**
comparison palette obtained by arbitrary deletions and adding up to
\(m\) flags outside the original \(B\). This comparison uses the
same physical height, not a relabelled slot in a shortened stock.

Let \(Y\) be the original positive strict cross-coprime count restricted
to having a hazardous slot. On the whole sample band its expected
finite norm \({\bf E}_t\int_{V^{a_0}}^V Y\,d\nu/X_B\) is
\(O(V^{-c})\) for some fixed \(c>0\) in each of the following ranges:

* \((\theta,\kappa)=(.015,0)\), with **no** \(Q_B\) or row gate;
* \((\theta,\kappa)=(.085,0)\) or \((.0398,.2267)\), restricted to
  the **actual lower** gate \(Q_B(H)\ge H^{.81865}\), with no
  \(Q_B\) upper gate or row gate.

For a fixed literal pair \(u,v\), put \(S=\operatorname{supp}(uv)\).
A successful event specifies a set \(I\subseteq
\operatorname{supp}(v)\setminus\operatorname{supp}(u)\) of absent
flags with \(|I|\le m\); every other flag in \(S\) must be present.
The exact probability is summed over these disjoint events and is
at most \(2^{|S|}t^{|S|-m}\). Here \(2^{|S|}=V^{o(1)}\) uniformly,
by the divisor bound at \(uv\le V^2\), and
\(t^{-m}\le H^{b\kappa}\). Sum over the same physical short pairs
as in §5. The weight \(t^{|S|}\) is precisely their original
simultaneous-presence probability, so the ordered close-pair
estimate there, now at \(J=H^\theta\), gives
\[
 {\bf E}_t|A_{\rm haz}|\ll V^{o(1)}H^{p},
 \qquad p=1/3-4b/3+\theta/3+b\kappa .
\]
There is no menu of all possible comparison palettes. For every
fixed \(\epsilon>0\), Markov at the true upper height dyads (capped
at \(V\)) gives \(|A_{\rm haz}|\ll H^{p+\epsilon}\) simultaneously
at macro heights except with probability \(O(V^{-c_\epsilon})\).
The root bound, distance bound and integer flag budget are all
monotone when rounding up, and all \(Q_B\) tests are made at the
original \(H\). Uniformity is for each real \(t\) in the stated
band; no common event over different \(t\)'s is needed.

At the original \(B,H\), expose which of the four slots is hazardous.
Ordinary additive orthogonality in a single four-slot Hölder
bound keeps the true integer equality. Positively enlarge only
to the full ordinary stock in its three other slots. Thus, writing
\(E_B(H)=Q_B(H)+2N^2-N\),
\[
                  Y\le4|A_{\rm haz}|^{3/4}E_B(H)^{3/4}.
\]
Indeed the energy of the hazardous substock is at most its
cardinality cubed. No cross-coprime condition is transferred to
another physical orientation. The [diagonal floor and strict
normalizer](polylog-friable-energy-strict-singleton-band-feedback.md#3-what-would-close-the-cutoff-recurrence)
give \(\int_1^V E_B\,d\nu/X_B\ll1\) pathwise. In the no-gate case,
apply Hölder in the **same** measure \(d\nu/X_B\) on each good
palette: the first factor is at most
\((\int_{V^{a_0}}^V H^{3(p+\epsilon)-\lambda}dH/H)^{1/4}\),
using \(X_B\ge1\), and the second is bounded by that pathwise
budget. Here the worst \(3p=.7474<\lambda\), so this gives a
fixed gain with exponent \((3(p+\epsilon)-\lambda)/4<0\) in the
height. On the two high-\(Q_B\) branches \(E_B\ll Q_B\) by the
macro Rankin bound \(N^2\le H^{2/3+o(1)}\). Thus \(Y/Q_B\ll
H^{(3(p+\epsilon)-.81865)/4}\) on the same actual state. The
respective worst values \(3p=.8174,.81769869\) are below \(.81865\);
choose \(\epsilon\) with uniform slack. Integrate using the original
\(Q_B\,d\nu/X_B\), then take the palette expectation. In both
arguments the exceptional palettes contribute at most their
probability times a constant by the original \(Y\ll Q_B\), not
by dividing the annealed endpoint estimate by \({\bf E}X_B\).

This is a restriction on an **external** stock neighbour, not on
any of the six distances within the four slots. For a finite
predicate check take \(H=2^{22}\), \(y=159\), \(V=\exp(159^{2/3})\).
The four actual squarefree roots
\[
  (752209,\ 2557514,\ 1591053,\ 3396358)
\]
have \(h=1805305,\ k=838844,\ |h-k|=966461\) in the
\((x,x+h,x+k,x+h+k)\) convention and pass the original
cross-coprime gate. The only frozen squarefree distance-one
neighbour of these roots is \(752210=2\cdot5\cdot19\cdot37\cdot107\).
None of the four roots uses \(5\). When \(5\) is missing and all
other allowed primes are present, the four roots are isolated
at distance one in the actual palette, but returning this one
flag makes the first root hazardous \((J\in[1,2),m=1)\).
If \(5\) is already present, the very same geometry distinguishes
the original-stock hazard from the earlier absolute short-span,
short-product and short-middle-gap tests. This only separates
the arithmetic predicates at a finite height; it does not
verify the high-\(Q_B\) gate or assert an asymptotic mass.
The remaining four-root source with no hazardous slot, and
S01 itself, are not estimated by this argument.

## 7. Pay a selected part of a whole true difference row

Keep the frozen squarefree stock, actual clock
\(b\in[.0669,.0671]\), macro heights \(V^{a_0}\le H\le V\),
and original \(Q_B(H),X_B,d\nu(H)=H^{-\lambda}dH/H\) with
\(\lambda=.748\). Use a fixed partition of the true start
coordinate into half-open intervals of length \(J=H^\theta\)
at each \(H\). For a positive actual difference \(h\), let
\(P_h\) be the complete books \((x,x+h)\) in \(A_B(H)\),
identified by their starts. Write \(r_h=|P_h|\).

**One choice per actual row.** In each \((B,H,h)\) one may
select one actual set \(U_h\subseteq P_h\), even using the
full realized stock. Write \(a_h=|U_h|\), and \(a_{h,i}\)
for the number of selected starts in cell \(i\). Suppose
\[
                 a_h^2\le H^\mu\sum_i a_{h,i}^2.             \tag{12}
\]
The source \(Y\) consists of original strict cross-coprime
words with at least one of their two actual \(h\)-books in
\(U_h\), with any further positive restriction. The measurable choice of \(U_h\) is not made anew for
different words of that row.
The estimates are simultaneous over all such choices.

In particular, choose the \(\lfloor H^\mu\rfloor\) most
populated cells in each true row, with a fixed tie rule, and
take all the complete books with starts there. Then (12)
holds by finite Cauchy--Schwarz without any assumption
on the rest of the row. Each book outside these cells lies
in a cell of multiplicity at most
\(r_h/(\lfloor H^\mu\rfloor+1)\). Alternatively take all
books in every actual row that satisfies (12) for
\(U_h=P_h\), and none in the other rows. In this latter
case the conclusion covers the whole original count on
those rows, not only the words whose original two starts
happen to share one cell.

**Compare in the same stock and height.** Put \(N=|A_B(H)|\)
and \(D_J=\sum_{h,i}|P_h\cap i|^2\). Its diagonal is
\(O(N^2)\). Two distinct starts \(x,z\) from one actual
\(h,i\) give \(0<d=|z-x|<J\); the two actual \(d\)-books
start at \(\min(x,z)\) and \(\min(x,z)+h\).
Conversely the ordered pair of these \(d\)-books recovers
\(h\) and the two starts up to orientation. This is an
auxiliary **ordinary** count: the two distinct books may
share a numerical endpoint and the original \(C_\perp\)
mask is not transferred. Thus, with \(P_B(H,J)\) the
ordered short-pair count of §5,
\[
 D_J\ll N^2+P_B(H,J)\max_{0<d\le J}r_B(d),\qquad
 \sum_h a_h^2\le H^\mu D_J .                                \tag{13}
\]
Either physical axis can be used to form the books; when
using the \(k\)-axis the original positive word and its
\(C_\perp\) condition are still the source.

The original \(Y\) is at most \(2\sum_h a_h r_h\). The literal
nonzero-row identity gives \(\sum_{h>0}r_h^2\ll Q_B(H)+N^2\).
Consequently, at this same \(B,H\),
\[
             Y\ll (H^\mu D_J)^{1/2}(Q_B(H)+N^2)^{1/2}.
                                                               \tag{14}
\]
For the full-row choice above one can instead use
\(Y\ll H^\mu D_J\) directly. Neither inequality uses a
count from a second palette or a row cap on a different
physical axis.

**Two parameters in the original finite norm.** At each actual
time, the short-pair estimate of §5 and Markov on the
upper true height dyads give the simultaneous good bound
\(P_B(H,H^\theta)\ll H^{(1+\theta)/3-4b/3+\xi}\), with an
arbitrarily small fixed \(\xi>0\) and power-small exceptional
probability in \(V\). As in §5 the last dyad is capped at
\(V\), and \(H^\theta\) is monotone. The uniform
[two-form bound on the original stock](polylog-friable-energy-sparse-fixed-shape-stars.md#put-the-deterministic-saving-on-the-actual-fresh-cofactors)
gives \(r_B(d)\ll H^{1/3-4b/3+\xi}\) simultaneously for
actual nonzero \(d\); no numerical deterministic saving
in its constant is needed here. Thus the two upper
exponents for \(H^\mu D_J\), before the fixed slack
and subpower errors, are
\[
                 \mu+2/3,\qquad
                 p=\mu+(2+\theta)/3-8b/3.                  \tag{15}
\]

* With \((\theta,\mu)=(.90,.029)\), \(p\le .817266667\)
  and \(\mu+2/3<.696\). On the actual lower gate
  \(Q_B(H)\ge H^{.81865}\), (14) gives a fixed saving
  relative to \(Q_B(H)\) after allowing both upper-bound
  errors; there is no \(Q_B\) upper gate. Integrate
  \(Q_B\,d\nu/X_B\), not an expected energy.
* With \((\theta,\mu)=(.67,.035)\), \(p\le .7466\) and
  \(\mu+2/3<.702\). There is **no \(Q_B\) gate** in this
  example. On the good event \(\int H^\mu D_J\,d\nu/X_B\)
  has fixed-power decay by \(X_B\ge1\) and \(H\ge V^{a_0}\).
  The other factor in (14) has bounded integral in this
  same measure: use \(\int Q_B\,d\nu/X_B\le1\) and the
  existing diagonal floor for \(\int N^2\,d\nu/X_B\).
  Cauchy--Schwarz in height gives fixed-power decay.

In either case the exceptional-palette charge uses only
the original positive \(Y\,d\nu/X_B\) mass, bounded by a
constant. The estimates hold for each \(b\) separately
with uniform slack, so they pass through the original
clock integral. No common good event over all real times
is asserted.

**Comparison.** The short difference in (13) is between
auxiliary books in the same actual grid cell; the original
\(h,k,|h-k|\) can all be long. Thus the short-span, short-gap
and original-middle-gap gates of §5 do not entail this
payment for the selected words. At the high gate and
an actual ordinary axis exponent \(.2415\), the old
first-moment thin axis threshold is about \(.24118\);
the uniform local two-form cap at \(J=H^{.90}\) gives
\(.21972+o(1)\) for a cell. It neither forces this
concentration nor rules out the per-cell mass required
by (12), whose maximum must be at least
\(r_h/H^{.029}\) for the full-row choice. The previously
optimized single-anchor erasure and the whole-shore
comparisons do not pay the simultaneous \(.2415\) axes
at this high gate. The top-cell choice is a whole
selected branch even when the other book is outside
the chosen grid cells. The comparisons are between
proved conditions, not claims of asymptotic nonempty
mass. The diffuse remainder and S01 remain open.

## 8. Reflection in the actual sum address

Keep the frozen stock, clock band and original finite norm of §7.
There are two distinct uses of reflection. Both permit a further
restriction of the original strict source before selection,
including its remainder after the two original difference-axis cuts.
Neither forces the remaining source to concentrate.

### A selected part of the genuine positive sum row

For the true \(S=2x+h+k\) use unordered books with **distinct**
endpoints, addressed by the smaller one \(u<S/2\): the book is
\(\{u,S-u\}\). Let \(R(S)\) denote their count. The source word's
books are its actual outer and inner pairs
\(\{x,x+h+k\}\), \(\{x+h,x+k\}\). A strict word has both books
and they are different. As in §7, select one actual set of books
per \((B,H,S)\), not separately for different words. Apply (12)
to its size and its smaller-endpoint counts in the same physical
partition. The entire source touching the selected family is paid,
with the same two parameter choices in (15). In particular one may
take all the books in the \(\lfloor H^\mu\rfloor\) most populated
cells of each true sum row, ties settled by smaller cell index.

Indeed, two distinct smaller endpoints \(u<v<S/2\) in one cell give
two complete ordinary difference books \((u,v)\) and
\((S-v,S-u)\), at the **same** \(d=v-u\in(0,J)\). The first
one is the lower one, so the two books recover \(S\) and the input
pair up to order. Their intervals are disjoint. Thus the local
square sum over true sum rows is bounded by (13), including
\(O(N^2)\) for identical books. The global
\(\sum_S R(S)^2\ll Q_B(H)+N^2\) also follows from this map with
no short-distance cut. Apply (14) to the selected sizes and the
actual \(R(S)\) in place of \(a_h,r_h\). The auxiliary count is
ordinary; it does not assign a transposed \(C_\perp\) condition to
either input or output. Both finite-norm arguments of §7 apply
unchanged.

This is not the §5 short **book length** test. Here an original
book may be long; the new short distance is between smaller
endpoints of two auxiliary books. There is a finite mechanism
check at \(H=2^{20}\), \(y=51\), in the full squarefree stock
of 4001 integers. Use \((\theta,\mu)=(.67,.035)\), so
\(J=2^{67/5}\) and one cell is chosen. The genuine word
\((34615,306878,608235,880498)\) has \(h=272263\),
\(k=573620\), \(S=915113\) and cross-shore gcd one. The
\(h,k,S\) book starts are in cells \((3,56),(3,28),(3,28)\),
respectively, numbering cells from zero. Their respective
rows have sizes \(5,64,3\) and selected cells \(0,0,3\).
These data may be checked by enumerating the squarefree products
through \(H\) and using \(u^5\ge i^5 2^{67}\) to test the
lower boundary of cell \(i\). Only the sum selection touches the
word, and both of its sum books are longer than \(J\).
This just checks the difference between the selection mechanisms;
it is not a test of the gcd tails or evidence of asymptotic
nonempty mass in a specified clock layer.

### Selected representatives at a fixed \((k,S)\)

In the same clock band retain true words with
\[
                   r_B(k),\ R(S)\ \ge H^{.2415}.
\]
There is **no lower or upper \(Q_B(H)\) gate**. For each actual
\((k,S)\) choose one subset of representatives from the source,
identified by their physical least roots \(x\). The choice may
depend on the realized \(B,H\), but is not changed for different
pairs of representatives. If \(n\) is the selected count and
\(n_i\) are the selected counts in physical cells of length
\(J=H^{.85}\), require
\[
                    n^2\le H^{.029}\sum_i n_i^2.              \tag{16}
\]
In particular (16) holds for representatives in the
\(\lfloor H^{.029}\rfloor\) most populated cells of each
\((k,S)\), with a fixed tie rule. Then the selected original
count \(Y\) has normalized expected finite norm \(O(V^{-c})\)
for some fixed \(c>0\).

**The two opposite true translations.** For two selected
representatives in one real cell let the starts be \(x,x+\Delta\),
where \(0<\Delta<J\). Write \(v=S-x-k\), so the old lower
\(k\)-book is \((x,x+k)\), the old upper is \((v,v+k)\),
and the new lower and upper starts are \(x+\Delta,v-\Delta\).
The books
\[
                         (x,x+k),\quad (v-\Delta,v+k-\Delta)
\]
both belong to the genuine translated stock
\(P_\Delta=A_B(H)\cap(A_B(H)-\Delta)\). Their translates by
\(+\Delta\) are the new lower and old upper books, respectively.
They are ordered by their distinct actual starts: the new
\(h\) is \(h-2\Delta>0\). Their common \(k\), the two starts
and the actual \(\Delta\) recover \(S=x+(v-\Delta)+k+\Delta\)
and both original representatives. Physical repetitions across
the two times do not invalidate the ordinary energy upper.
Neither of the two original strict masks is transposed onto
the auxiliary books.

By [the homogeneous translated-stock bound (36)](polylog-friable-energy-sparse-fixed-shape-stars.md#a-true-translated-substock-for-two-representatives-of-one-cell),
\(E(P_\Delta)\ll H^\xi |P_\Delta|^{8/3}\) on the same
simultaneous sparse-clock good event. The positive off-diagonal
in \(\sum_{k,S,i}n_i^2\) is therefore
\[
 \ll \sum_{0<\Delta\le J} E(P_\Delta)
 \ll H^\xi P_B(H,J)\left(\max_{0<\Delta\le J}r_B(\Delta)\right)^{5/3}.
\]
This uses the actual short-pair first moment of §5 (with the
uniform Markov height comparison of §7), not independent
sampling of the two time layers. On the same good palette the
upper exponent at the worst clock endpoint, before the
arbitrarily small fixed slack, is
\[
        (1+.85)/3-.0892+(5/3)(1/3-.0892)
           = .93435555\ldots .
\]
The literal diagonal is \(Y\), with no transfer to another
stock. Since distinct unordered sum books or distinct ordinary
difference books contribute to \(Q_B(H)\), each of the two
heavy label menus is \(O(Q_BH^{-2(.2415)})\). There are at
most \(O(Q_B^2H^{-.966})\) such cells. At the actual \(B,H\),
Cauchy--Schwarz on the selected sizes and then (16) give
\[
   Y^2\ll Q_B^2 H^{-.966+.029}
                \bigl(Y+H^{.93435556+o(1)+O(\xi)}\bigr).
\]
The use of (16) for the top-cell choice is itself finite
Cauchy--Schwarz on those actual cells. The diagonal is harmless:
\(Y\ll Q_B\ll N^2\max_{d\ne0}r_B(d)
 \ll H^{2/3+(1/3-.0892)+o(1)+O(\xi)}\).
Both \(.93435556+.029=.96335556\) and the diagonal exponent
with its \(.029\) cost are strictly below \(.966\). Choose the
fixed slack within these margins. This gives \(Y/Q_B\ll H^{-c'}\)
on the good event. Integrate the **original** \(Q_B\,d\nu/X_B\);
exceptional palettes are charged only to the original positive
source integral. No expectation for a collision is substituted
for \(Q_B\) or for \(X_B\).

This uses a physical short *translation between two representatives*
of one actual \((k,S)\), not a short difference of the original
word. Nor is it the earlier translated-stock gate on the
multiplicity \(r_B(\Delta)\), or an assumption of large gcd or
overlap between the representatives. At the nominal \(Q_B\)
exponent \(.8187\), the explicit direct affine shape cost for
\(\lfloor H^{.029}\rfloor\) intervals of length \(H^{.85}\)
would leave the relative exponent
\(.8187-.966+.029+.85(1/3-.1784)>.0133\),
with no numerical use of its symbolic saving. The two-time
bound above applies instead to the selected physical start
set. There is no conclusion that all representatives in a
cell, or in the globally dispersed remainder, satisfy (16).
S01 remains open.

### A short crossed separation between potentially long representatives

Use the same actual \((k,S)\) cells and the same thick-label
thresholds \(r_B(k),R(S)\ge H^{.2415}\) as above. Let \(Y\)
be any retained positive original source. Both representatives
must be true words from this same source when forming its
collision term. Set \(J=H^{.96}\). The part of that term with
\[
                        0<|k-\Delta|\le J                    \tag{17}
\]
is at most \(H^{.9632+o(1)+O(\xi)}\) on the same uniform
good palette. This is a collision payment, not an assertion
that the entire cell count is covered by (17). The actual
\(k,\Delta\) may both be long.

To see this, let \(x,x+\Delta\) be the true lower starts and
put \(z=S-x-k-\Delta\), so \(z>x\) by positivity of the
new \(h\). Put
\[
           e=k+\Delta,\qquad d=|k-\Delta|,\qquad
           m=(e-d)/2=\min(k,\Delta).
\]
The eight original endpoints, including any repetitions
between the two times, are the two complete sets
\[
                t+\{0,m,m+d,e\},\qquad t=x,z .
\]
For \(d>0\), each set has distinct roots and consists of an
inner true \(d\)-book and an outer true \(e\)-book at the
one actual sum \(2t+e\). Notice this sum is not the original
\(S=x+z+e\). Call \(L_{e,d}\) the number of starts of these
four-root shapes in the actual stock, for \(e>d>0\) with
\(e-d\) even. The two starts and the \(e,d\) labels recover
\(S\) and both representatives after choosing which of the
two positive lengths \(m,m+d\) is \(k\) and which is
\(\Delta\), at cost at most two. This uses the opposite
motions on the two shores and does not exchange the source
\(C_\perp\) condition.

The four slopes at fixed \(e,d\) are all one with distinct
offsets; the uniform four-form bound gives
\(L_{e,d}\ll H^{c_4(b)+\xi}\), where \(c_4(b)=1/3-8b/3\)
on this band. For each fixed positive \(d\), specifying the
actual inner book \((u,u+d)\) fixes the actual sum \(2u+d\).
One of its actual outer books fixes \(e\) and the start.
Thus
\[
  \sum_e L_{e,d}\le r_B(d)\max_{T>0}R(T),\qquad
  \sum_{0<d\le J}\sum_e L_{e,d}^2
     \ll H^{c_4(b)+c_2(b)+2\xi}P_B(H,J),
  \quad c_2(b)=1/3-4b/3 .
\]
The true positive sum cap is the same two-form estimate.
The short-pair input and its simultaneous actual-height
comparison are those of §§5 and 7. At \(b=.0669\) the
upper exponent before fixed slack is at most
\[
                    .15493333\ldots
                      +.24413333\ldots+.56413333\ldots=.9632.
\]
This proves the stated bound with no \(Q_B\) gate. The
degeneracy \(d=0\) means the exact translation \(\Delta=k\);
for any fixed representative in its true cell there is at
most one such partner in the positive direction. Charge this
to the true diagonal, not to an asserted short book of length
zero.

**Pay either a smaller band or two balanced bands.** In each
true \((k,S)\) cell with \(k>J\), choose at most once two
actual start intervals \(I,I+k\) with \(|I|\le J\). In
each band select a set of complete original representatives,
of sizes \(n_-,n_+\), respectively. The opposite band must
contain real representatives from the same original source,
not formal translates of the first band. Every cross-band
pair has \(\Delta>0\) and \(|k-\Delta|\le J\). There are
\(n_-n_+\) actual pairs before removing \(d=0\), which is a
matching of size at most \(\min(n_-,n_+)\).

One may pay just the smaller selected band (ties fixed), since
\(\min(n_-,n_+)^2\le n_-n_+\). Or pay both selected bands
under the actual condition
\[
                      (n_-+n_+)^2\le H^{.001} n_-n_+ .        \tag{18}
\]
A fixed balance ratio suffices for (18) at macro heights.
Let \(Y_*\) be the count of the representatives being paid.
Cauchy--Schwarz over the same actual \((k,S)\) menu then gives
\[
   Y_*^2 \ll Q_B^2 H^{-.966+\eta}
       \bigl(Y_*+H^{.9632+o(1)+O(\xi)}\bigr),
       \qquad \eta=0\ \text{or}\ .001
\]
for the two choices. The \(Y_*\) term covers the exact
zero-\(d\) matching even in the smaller-band case.
As above \(Y_*\ll Q_B\ll H^{2/3+c_2(b)+o(1)+O(\xi)}\);
\(.9632+.001<.966\) also leaves fixed slack. The resulting
relative bound integrates the **original** \(Q_B\,d\nu/X_B\).
Bad palettes use only the original normalized source mass.

There is no concentration requirement within either band.
They can be long compared with the short-translation selector
above, and macroscopically separated. The previous marked whole-shore comparison used these
crossed books to choose a seed by its gcd marks. This bound instead
sums the literal two-center squares. It is also not the
old light-row condition on \(r_B(|k-\Delta|)\): the new
physical short crossed separation need not make that
ordinary row light. These are distinct conditions on actual
collisions, not claims that either band occurs or that
long-\(\Delta\) collisions must satisfy (17). The remainder
with large crossed separation, the unselected representatives
and S01 remain open.

## 9. One endpoint in an adaptive small substock

Use the same finite \(X_B\), \(\lambda=.748\), frozen
\(y\ll L^{3/2}\), and actual squarefree stock \(A=A_B(H)\)
at \(b\in[.0669,.0671]\) and \(V^{a_0}\le H\le V\).
Let \(U=U(B,H)\subseteq A\) be any actual substock of size
at most \(H^{.2615}\). It may be chosen after observing the
palette and the height. Keep those original words that meet \(U\)
in at least one physical slot; the other three roots need not be
in \(U\). Their expected original normalized finite norm is
\(O(V^{-c})\) for some \(c>0\), without a pointwise \(Q_B\) gate.
This also pays the corresponding part of the ordinary red
square-difference receiver, with or without primitive-book cuts.

**Uniform ordinary energy of the actual substock.**
On the simultaneous good event of the
[eight-form bound](polylog-friable-energy-sparse-fixed-shape-stars.md#20-a-fixed-shape-cap-without-pair-gcd-or-lower-root-cuts),
for every fixed arbitrarily small \(\xi>0\) one has
\[
                        E(U)\ll H^\xi |U|^{20/7}.                 \tag{19}
\]
There is no pair-gcd or minimum-root hypothesis here. The shape event
is for all actual affine offsets at this height and time in \(A\);
it restricts to all \(U\) deterministically. No separate event,
independence assumption, or union bound over subsets \(U\) is used.

For \(j=1,2,3,4\) let \(C_j\) count the integer additive cubes
\[
        (x+\omega\cdot{\bf d})_{\omega\in\{0,1\}^j}\subseteq U.
\]
The directions are signed, and coincident vertices are included.
In particular \(C_1=|U|^2\) and \(C_2=E(U)\). The integer cube
inequalities of
[Shkredov, Proposition 35 (114)–(115)](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v21i3p44/pdf)
give, up to absolute constants,
\[
                      C_3\gg C_2^4/|U|^8,\qquad
                      C_4\gg C_3^{7/2}/C_2^3.
\]
One can use the projection proof directly on the actual integer
directions: the start count \(F_j({\bf d})\) has sum \(C_j\) and
square sum \(C_{j+1}\). Summing \(F_j\) over an omitted direction
gives the square of the corresponding face count \(F_{j-1}\).
For \(j=2,3\), discard vectors with any projected face of count below
\(C_j/(2jC_{j-1})\), losing at most half of \(C_j\). Each retained
projection has at most \(2j C_{j-1}^2/C_j\) entries. Bound the
direction pairs by the product of the two projection sizes, or the
triples by Loomis–Whitney on their three pair projections, and use
Cauchy on the remaining weighted directions. This proves both
inequalities without residue completion.

For \(C_4\) with sixteen distinct roots, fix the actual base
three-cube. Its other face consists of eight distinct affine forms,
all with slope \(+1\) in the fourth direction, with polynomial-height
offsets. The eight-form bound gives \(O(H^\xi)\) continuations:
\(1/3-16b/3<0\) on this band. If any two vertices coincide (including
on the base face), their equality gives a nonzero linear relation
in the four directions with coefficients in \(\{-1,0,1\}\).
For each of the finitely many relations, omit a direction with
coefficient \(\pm1\). The remaining three directions and base
point give a genuine \(U\)-cube and uniquely recover the removed
direction. Thus all the degenerate terms cost \(O(C_3)\), not an
extra free direction. In total \(C_4\ll H^\xi C_3\). For nonempty
\(U\) the two lower inequalities now give
\(C_3\ll H^{2\xi/5} C_2^{6/5}\) and
\(C_2\ll H^{\xi/7}|U|^{20/7}\), proving (19).

**Pay the one-endpoint source in the original measure.**
The one-slot Fourier Hölder inequality is the usual one
(see [the one-slot marginal](polylog-friable-energy-unweighted-marked-rows.md#1-one-genuine-equality-law-without-coefficient-optimization)).
Indeed the positive integral counting ordinary four roots with one
specified root in \(U\) is bounded by \(E(U)^{1/4}E(A)^{3/4}\).
A constant union over roles pays the stated selection. Dropping the
strict or cross-coprime condition for this upper count does not
change the equality. The new input is (19) for arbitrary \(U\), not
the Hölder inequality itself.

For the sample size, \((20/7)(.2615)=.747142857\ldots<\lambda\).
Choose the fixed slack in (19) within this margin. With
\(d\mu_B=d\nu(H)/X_B\) on the original macro window,
\(\int E(U)\,d\mu_B\ll V^{-c_1}\) on the good event by \(X_B\ge1\).
Also \(E(A)=Q_B+O(|A|^2)\);
\(\int Q_B\,d\mu_B\le1\) pathwise, while
\(|A|^2\le V^{o(1)}H^{2/3}\) makes the macro diagonal negligible
in the same measure. Height Hölder gives \(O(V^{-c_1/4})\).
The bad palette is charged only to the original normalized
ordinary source (or its positive subcount), whose pathwise
macro integral is \(O(1)\). The shape event is simultaneous
over the height window at each actual time; no common event
over different times is required. The argument also allows
multiplying by the actual nonnegative top-prime gap factorial
weight with \(m\asymp L^\nu/\log L\), fixed \(\nu<1\): a nonzero
gap has at most \(O(L/\log L)\) top prime divisors, so this
multiplier is \(V^{o(1)}\) and both fixed-power margins survive.

The cardinality criterion is any fixed exponent below
\(7\lambda/20=.2618\) with adequate slack. As comparisons, the
cubic size bound used in the old marginal reaches only
\(\lambda/3=.249333\ldots\), and the ordinary two-form row cap
at \(b=.067\) gives the explicit size cutoff \(.252\), before any
unknown symbolic saving. The selected-endpoint comparison must
use a first-book menu \(|U||A|\), not \(|U|^2\). For example, the
exponent box \(b=.067,\ e=.752,\ u_1=u_2=u_3=.218\) does not
satisfy either the old thin-axis or whole-shore gate when only
one endpoint is selected and \(|U|=H^{.2615}\). This is a
comparison of certified budgets, not a claim of an asymptotic
configuration in that box. The statement is conditional on the
actual small endpoint set. It does not give a better full-stock
bound at this clock, force the thick red difference weights to
spread, or prove S01.

### An explicit single-root log-degree cut

On the same sample band, let
\[
 D(n)=\sum_{p\mid n}(\log L-\tfrac23\log p)_+,\qquad d_0=.02575 .
\]
The original source with \(D(n)\ge d_0\log H\) in at least one
physical slot has fixed-power small normalized macro norm. This
includes the actual nonnegative gap marks allowed above. There is
no individual height cut on that root beyond the original stock,
and no lower or upper \(Q_B\) gate.

Here the small substock in §9 is the actual
\(U_B(H)=\{n\in A_B(H):D(n)\ge d_0\log H\}\).
Put \(a=1/3-2b/3+.0001\) and \(\kappa=1.066\).
At each fixed time the genuine squarefree Rankin sum gives
\[
 {\bf E}_t\sum_{n\in A_B(2H)} e^{\kappa D(n)}
 \ll H^a
 \prod_{p\le y}\bigl(1+t p^{-a}
                     e^{\kappa(\log L-\tfrac23\log p)_+}\bigr)
 \le H^a \exp(O(L^{.99985})).
\]
The upper height may be clipped at \(V\). Below \(L^{3/2}\),
\(a+2\kappa/3\le .9995\); summing the local additive terms
is bounded by a constant times
\(L^{\kappa-b+(3/2)(1-a-2\kappa/3)}
 =L^{1-(3/2)(.0001)}\). The part above \(L^{3/2}\) in the
fixed cutoff multiple has the same bound without the reward.
This is an expectation of a one-root stock, not a product model
for the roots of a word.

For every physical dyad \(H_j\le H<2H_j\) in the macro range,
use the envelope \(n\le2H_j,\ D(n)\ge d_0\log H_j\).
Markov with exponent slack \(.00005\), and then the
\(O(\log V)\) dyad union, give a simultaneous good event at the
actual time with exception \(\exp(-\Omega_{a_0}(L))\).
On it
\[
          |U_B(H)|\ll H^{\,1/3-2b/3+.00015-\kappa d_0}
                      \le H^{.261433834+o(1)} .
\]
This lies strictly within §9's one-endpoint gate. Apply it in the
same measure \(d\nu/X_B\); exceptions are charged to the original
positive source, not to an enlarged Rankin moment.

This is a one-root score cut, not a reformulation of the
[collective or heavy-book scores](polylog-friable-energy-strict-singleton-band-feedback.md#15-a-collective-weighted-prime-profile-in-the-four-actual-slots).
For a finite check with the frozen cutoff exactly \(y=799=L^{3/2}\),
take \(H=423478777\) and ordered roots
\((236112991,286869949,372721819,423478777)\).
Their prime factors are respectively
\((479,641,769),(643,659,677),(647,757,761),(719,739,797)\).
They are pairwise coprime, with true \(h=50756958,\ k=136608828\).
The four \(D/\log H\) values are approximately
\((.02585116,.01931611,.01052959,.00624476)\).
The earlier collective score is less than \(.05055\), the maximum
original asymmetric score is less than \(.04935\), and even the
heaviest numerical two-root score is less than \(.03290\).
Thus this example distinguishes the stated arithmetic score
predicates only; it supplies no asymptotic coverage or claim about
other old selectors.

Nor does the small-substock argument force endpoint concentration.
On a true horizontal dyad \(r(h)\le H^{.2415+o(1)}\), a fixed
physical endpoint is incident to at most \(O(|A_B(H)|H^{.2415+o(1)})\)
words: choose the other endpoint of its actual book, then a partner
in that row. Thus any \(U\) of size \(H^{.2615}\) touches at most
\(H^{.7917334+o(1)}\) words at the sampled clock on the sparse
cardinality good event. If such a high-\(Q_B\) branch actually has
\(H^{.8187-o(1)}\) words, no such \(U\) captures a fixed fraction.
The general low-\(D\) remainder and S01 are still open.

## 10. Pay high-energy cells rich in genuine four-start translation collisions

Keep the original squarefree clock \(b\in[.0669,.0671]\),
\(s_b=2b/3\), macro heights \(V^{a_0}\le H\le V\), and the same
\(Q=Q_B(H)\), \(X_B\), and finite \(d\nu(H)=H^{-.748}dH/H\).
Retain original strict cross-coprime words with all roots at least
\(H^{.9999}\), both actual ordinary multiplicities \(r_B(k),R(S)\)
at least \(H^{.2415}\), and \(Q\le H^{.8187}\). Here \(R\) counts
ordinary positive sum books and \(S=2x+h+k\). Further positive
source restrictions are allowed. In each actual \((k,S)\) cell use
one set \(F=F_{k,S}\) of its retained starting roots. This set can
depend on the realized \(B,H\); all four starts below use that
same set. The slot order of its original words is
\[
                  x,\ S-k-x,\ x+k,\ S-x.
\]
In particular, \(h=S-2x-k>0\) is recovered separately at each
start, and the cross-coprime test is kept in its original roles.

Count a square in \(F\) by \((x,\ell,\delta)\) with
\(x,x+\ell,x+\delta,x+\ell+\delta\) all distinct and in \(F\).
For each such square let \(d\) be the radical of the primes
occurring in at least two **different original slot roles**
among its sixteen roots. Let \(M_{k,S}\) count the squares with
\(d\le H^\zeta\), \(\zeta=.00003\). One may impose more positive
filters even on the individual squares. The result pays the
original contribution of cells with \(|F|\le H^{.1470}\) and
of cells satisfying
\[
                      M_{k,S}\ \ge H^{-.015}|F|^2.              \tag{20}
\]
There is no upper window on either physical translation.
The useful new branch is (20) in the balanced high-\(Q\) layer;
no positive density of such squares is assumed elsewhere.

**A negative-power continuation in the original measure.**
Use one independent fair four-coloring of the frozen primes.
In a fixed square exempt precisely its \(d\), and require all
other primes to have the color of their unique slot role.
Every such square in the original \(B\) survives with probability
\(H^{-o(1)}\): there are \(O(\log H/\log\log H)\) different primes
in the product of the sixteen roots. The palette and \(X_B\)
do not change when taking the color expectation.

For the upper count fix a deterministic color map, a genuine
possible smooth \(d\le H^\zeta\), and a deterministic seed
\((k,S,x,\ell)\) with the first two true representatives.
The eight moving roots are the last two representatives as
\(\delta\) varies. Let \(P\) be the radical of the seed product
times \(d\ell\) (take the absolute value), and let
\(D_i=(n_i,P)\) for the eight moving roots, \(D=\operatorname{lcm}_iD_i\).
The tuple of actual divisor readings has subpower cost and
determines one consistent class for \(\delta\bmod D\), if there
is any: each physical slope is \(1\) or \(-1\). Count one true
moving root in the resulting progression, including its
nonunit gcd reduction as in §7. This gives
\(H^{o(1)}(1+H/D)^{1/3}\) candidates through \(H\).

Outside \(d\), a prime meeting more than one moving root can
meet only the two copies of the same role; then it divides
\(\ell\). A prime in \(D\) outside \(d\ell\) meets one of the
two seed copies of the same role, so it divides one of
\(\delta,\delta+\ell,\delta-\ell\), regardless of the slope.
Distinct starts make all four differences in the following
bound nonzero. Therefore
\[
 D\mid d\,\operatorname{rad}|\ell\delta(\delta+\ell)(\delta-\ell)|,
 \qquad
 \prod_iD_i\le D^2d^6,\qquad
 \prod_iD_i\le D\,|\ell|\,d^7.
\]
In particular \(D\ll dH^4\). The upper count for a continuation
may allow the primes of \(d\ell\) for free. This removes tests,
not actual flags from \(B\) or any term from \(X_B\).
The fresh parts \(n_i/D_i\) are pairwise coprime, since a
prime common to two moving slots is already in \(d\ell\).
Their joint flag cost is at most
\[
                    H^{-8(.9999)s_b+o(1)}\Bigl(\prod_iD_i\Bigr)^{s_b}.
\]
This is one cost for a literal continuation, not a product of
probabilities for two unrelated placements.

For \(D\le H\), the AP bound times the fresh cost is at most
\(H^{1/3-8(.9999)s_b+o(1)}d^{6s_b}\): the residual exponent of
\(D\) is \(2s_b-1/3<0\). For \(D>H\), there are at most constantly
many candidates per divisor tuple and the second product bound
gives \(H^{-(8(.9999)-5)s_b+o(1)}d^{8s_b}\).
In both cases the subpower estimates are uniform in the fixed
seed, \(H\), and \(b\).

For clarity, apply Harris **after fixing** the seed and each
literal continuation record. Condition only on the presence of
the true seed support. Ignore occurrence tests on the additional
allowed \(d\ell\) primes in the continuation, and drop any
palette-dependent cell or \(Q\) filters in this upper count.
On the remaining original independent flags the fresh event is
increasing and \(1/X_B\) is decreasing. The conditional expected
reciprocal-weighted continuation is thus bounded by its fresh
flag cost times the conditional expected \(1/X_B\). Sum these
bounds before summing original seeds. No assertion of
independence conditional on cell density, or comparison with a
filled comparison denominator, is used.

In the actual stock the total seed count is at most
\(O(H^{c_4(b)+\xi}Q)\) on the uniform four-form good event,
where \(c_4(b)=1/3-4s_b\). Indeed the count of seeds in a cell is
bounded by its true start count squared; the maximum start
count is bounded by the four-form estimate, and the total of
the first powers is \(O(Q)\). The exceptional seed count is
handled by a polynomial trivial bound and an arbitrarily
small power probability from the same fixed-order moment
argument, increasing its fixed order before taking \(V\)
large. This is not an appeal to a pathwise bounded seed norm.
There are at most \(H^{\zeta/3+o(1)}\) possible \(d\)'s. Sum them
and recover the actual uncolored squares by the preceding
per-record fair probability. The larger net exponent, from
\(D\le H\), is bounded by
\[
             2/3-12s_b+8(.0001)s_b+6s_b\zeta+\zeta/3
                        \ <\ .131521 .
\]
Choosing fixed slack small enough gives the finite comparison
\[
 {\bf E}_t\int_{V^{a_0}}^V H^{-.1316}
         \sum_{k,S} M_{k,S}\,\frac{d\nu(H)}{X_B}\ \ll\ 1.       \tag{21}
\]
The same argument at every actual \(b\) has uniform strict slack;
it needs no event common to all clock times.

**Return to the true cells.** The two heavy label menus each
have size \(O(QH^{-.483})\): ordinary nonzero difference books
give the first strict menu, and distinct unordered sum books
give the second (equal or reversed books are only the ordinary
sum-row diagonal). Thus there are \(O(Q^2H^{-.966})\) possible
cells in the same realized stock. The thin cells cost
\(O(QH^{.8187-.966+.1470})=O(QH^{-.0003})\).
For each remaining cell under (20),
\(|F|\le H^{.015-.1470}M_{k,S}\). Equation (21) then gives
a factor \(V^{-.0004a_0}\) in the original finite norm.
The \(Q=0\) case is empty. A lower \(Q\) gate is not needed
for this implication.

For comparison, at an actual \(Q\)-exponent near \(.8187\)
and three true axis exponents near \(.2415\), neither the
thin-axis test nor the whole-shore ceiling (about \(.8138\))
applies. Reassigning any axis in the §19 single-anchor
budget also leaves a positive ideal limiting exponent
\(e-3(.2415)-4b/3\) even before witness restoration. Unlike §8,
(20) uses the actual joint count of
four starts; it imposes neither concentration in short cells
nor short crossed differences. Already paid short-geometry
or high-overlap subfamilies can be left out of the relevant
source or square count before using (20). The small cross-role
radical does not require a large **same-role** gcd, an old-prime
divisor of any axis, or a light reflected row. In contrast with
the pointwise cube estimate in §9, the \(D\)-bound here gives
a negative normalized continuation cost only for the true
nondegenerate copies, not for their diagonals. These are
comparisons of sufficient conditions, not claims of
asymptotic mass. Thick cells without the required clean-square
density, the general high-\(Q\) layer, and S01 remain open.

### A higher square density needs no cross-role content restriction

Keep the clock, true \((k,S)\) menus, \(Q\) gate, root height
window and original measure of §10. Trim the original words
to those with all six internal pair gcds at most \(H^\zeta\),
\(\zeta=.00003\); the complementary original words have the
[existing pair-gcd tail](polylog-friable-energy-sparse-fixed-shape-stars.md#a-quantitative-power-moment-for-the-original-gcd-tail).
Let \(T_{k,S}\) count the actual squares of four starts in the
resulting single true set \(F_{k,S}\) whose sixteen physical
roots are all distinct. There is **no cross-role radical gate**
or coloring in this count. At the higher true density
\[
                         T_{k,S}\ge H^{-.0005}|F_{k,S}|^2       \tag{22}
\]
the whole contribution of that cell is payable. As above, any
further positive square filters may be applied before testing
the density. The weaker density in (20) is still available with
its original cross-role gate.

For two distinct representatives of the same cell define
\(\Gamma\) as the sum of the sixteen interword gcd logarithms
in units of \(\log H\). Use a literal fresh-support reading:
for each moving root, take \(D_i\) to be its squarefree part
whose primes actually meet the fixed seed or another moving
root. These are not all the primes of the fixed cross
coefficients. Nevertheless each \(D_i\) divides a polynomial-height
deterministic integer: the product of the seed roots and the
nonzero cross coefficients of the moving affine forms.
A repeated prime between two such forms divides their constant
difference for equal slopes, or their constant sum for opposite
slopes. Identical forms cannot occur in an eligible square,
and opposite proportional forms cannot both be positive.
For \(D=\operatorname{lcm}_iD_i\) the numerical divisor menu
is subpower and the readings impose one true class modulo \(D\).
The complementary fresh parts now have disjoint supports
without a coloring. Conditional Harris for a literal seed
and continuation is exactly as in the proof of (21): only
the seed support is conditioned present, any adaptive source
filters are dropped for the upper count, and \(1/X_B\) is the
original reciprocal.

**All six interword readings are light.**
If every pair of representatives in the square has \(\Gamma<.6\),
fix its first two words as the seed. Each prime occurs in at
most two slots of an original \(C_\perp\) word and hence in
at most four of the eight moving slots. Thus
\(\prod_iD_i\le D^4\). For \(D\le H\), the AP bound and literal
fresh cost have a product at most
\(H^{1/3-8(.9999)s_b+o(1)}\), since \(4s_b-1/3<0\).
For \(D>H\), use at most constantly many continuations per
true divisor tuple. The logarithm of \(\prod_iD_i\) is at
most the old-to-new overlaps (four representative pairs)
plus twice the overlap between the two new words, and twice
the internal repetitions in those two words. Only the two
same-shore pairs within each strict word can repeat primes.
It follows that \(\prod_iD_i\le H^{3.6+8\zeta}\). This makes the
\(D>H\) cost at most
\(H^{-(8(.9999)-3.6-8\zeta)s_b+o(1)}\). Multiplying either
bound by the original two-word seed bound
\(H^{c_4(b)+\xi}Q\) leaves a normalized exponent below
\(.1316\) as before.

**At least one true pair is heavy.**
For a pair with \(\Gamma\ge .6\), fix one representative as
seed and use the same rule for the four roots of the other
representative. A common prime has multiplicities
\(a,b\in\{1,2\}\) in the two words. Its excess weight in the
gcd sum over one copy is bounded by
\(\tfrac32((a-1)+(b-1))\log p\). The internal gcd cuts
therefore give \(D\ge H^{.6-6\zeta}\) and
\(\prod_iD_i\le DH^{2\zeta}\).
For \(D\le H\), the AP-plus-fresh exponent over the true seed
is at most
\[
 \frac13-4(.9999)s_b+2s_b\zeta
       -\left(\frac13-s_b\right)(.6-6\zeta)<-.0182 .
\]
For \(H<D\le H^{3.8}\) the progression has bounded size and
the exponent is at most
\(-s_b(4(.9999)-3.8-2\zeta)\le -.00889948\).
The seed count is \(O(Q)\). These are bounds in the original
conditional reciprocal comparison, not conditional bounds on
the actual \(Q\) gate.

If \(D>H^{3.8}\), the radical of the support common to both
words is at least \(D/H^{2\zeta}\): the remaining primes in
\(D\) are actual repeated primes of the moving word alone.
With \(P(x)\) the product of the four roots at start \(x\), the
reduced ratio \(P(x)/P(z)=a/b\) for the true pair has genuine
smooth \(a,b\le H^{.20006}\). There is no ratio reconstruction
from an unrelated third start. In the fixed real cell put
\[
  g(x)=x(S-k-x),\qquad C=kS,\qquad P(x)=g(x)(g(x)+C).
\]
The identity comes from the two actual \(h\)-pair products.
For positive \(h=S-k-2x\), \(g(x)\) is strictly increasing, so
distinct starts give \(a\ne b\). The true ratio equation yields
\[
 U^2-abW^2=b(b-a)C^2,\qquad
 U=b(2g(x)+C),\quad W=2g(z)+C .
\]
Its right side is nonzero, all variables have polynomial
height, and their values recover the true starts at most
constantly many ways.

For completeness, this norm equation has \(H^{o(1)}\)
candidates uniformly for the fixed \(k,S,a,b\). If \(ab\)
is square, factor the difference of squares. Otherwise write
\(ab=f^2 D_0\) with \(D_0>1\) squarefree. The integral element
\(U+fW\sqrt{D_0}\) generates an ideal dividing the nonzero
right-side principal ideal in the quadratic integer ring.
There are divisor-many such ideals uniformly in the field
(at most two primes above each rational prime). For each
principal ideal the generators differ by real quadratic units.
Both embeddings are bounded above by a fixed power of \(H\)
and bounded below in absolute value by its reciprocal, by the
nonzero integer norm. A real quadratic unit of absolute value
greater than one has a uniform separation from one, so only
\(O(\log H)\) generators can lie in this range, up to signs.
This argument uses no quantitative regulator or class-number
bound.

The two ratio menus cost at most \(H^{2(.20006)/3+o(1)}\)
by the frozen smooth cardinal bound. The actual pair count
in this last range divided by the same \(Q\) is consequently
at most \(H^{.8187-.966+2(.20006)/3+o(1)}\), before
completing its square. This is a pointwise comparison using the
true \(Q^2H^{-.966}\) cell menu. No averaging of a short
ratio distribution against a different palette is involved.

For each bad pair, irrespective of its two roles in the
four-start square, a third actual start in the **same**
\(F_{k,S}\) fixes the fourth by the additive relation. There
are only constantly many role assignments. On the uniform
good event this costs \(O(H^{c_4(b)+\xi})\), and on its
complement a polynomial bound times arbitrarily small power
probability suffices. In particular we do *not* substitute the
two-representative count for the four-start statistic: the
largest resulting exponent is the middle-\(D\) exponent plus
\(c_4(b)\), at most \(.146033850\ldots\) before fixed slack.
This and the light-square estimate give
\[
 {\bf E}_t\int_{V^{a_0}}^V H^{-.14615}
      \sum_{k,S}T_{k,S}\,\frac{d\nu(H)}{X_B}\ \ll\ 1.
\]
The thin cells are paid as above. On the other cells under
(22), \(|F|\le H^{.0005-.1470}T_{k,S}\), leaving a strict
relative margin \(.00035\). The norm address in the large
\(D\) range is used only once, on a true pair, and is combined
with the explicit cost of the third start in that same cell.
In contrast with removing heavy *pairs* alone, this estimates
their full nondegenerate square contribution. It does not
force (22), cover squares with coincident physical roots, or
settle the remaining high-energy cells or S01.

### A small actual translated substock in one collision slot

Keep the sample time band \(b\in[.0669,.0671]\), the original
finite \(X_B,d\nu\), and the actual \((k,S)\) menu of §10:
both ordinary row sizes are at least \(H^{.2415}\) and
\(Q_B(H)\le H^{.8187}\). In counting two different retained
representatives, use their actual positive starting translation
\(\Delta\). Here retain only \(r_B(\Delta)\ge H^{.2363}\), with
no upper bound on this multiplicity. At each realized
\((B,H,\Delta)\) choose **one** subset \(U_\Delta\) of
\[
                    P_\Delta=A_B(H)\cap(A_B(H)-\Delta),
                    \qquad |U_\Delta|\le H^{.230}.
\]
The choice may depend on the actual stock but is shared across
all the \((k,S)\) cells in this comparison.

The two true representatives have lower starts \(x,x+\Delta\)
and upper starts \(z,z-\Delta\), where \(z=S-k-x\).
The auxiliary word
\[
                    (x,x+k,z-\Delta,z+k-\Delta)
\]
lies in the true \(P_\Delta\), has the original \(k\), and with
\(\Delta\) recovers \(S\) and both original representatives.
Their positive gaps give \(z-\Delta>x+\Delta\). This is an
ordinary energy upper count in the auxiliary stock; it does
not transfer a strict coprimality condition to mixed-time
slots. Keep the original \(C_\perp\) condition on each source
word. Let \(M_*\) count the selected two-representative
collisions for which at least one of the four auxiliary
slots belongs to \(U_\Delta\). Further positive filters on
these source collisions are allowed.

**Use the complete two-leg support in both energy factors.**
The [three-start translated-stock argument](polylog-friable-energy-sparse-fixed-shape-stars.md#a-high-end-bridge-using-the-true-translation-witness-row)
applies on its uniform six-form good event to *every*
actual \(C\subseteq P_\Delta\). Indeed, in a true nonzero
difference row of \(C\), choose three starts with no
pairwise differences \(0,\pm\Delta\). A large row supplies
a fixed fraction of its ordered triples. Once the three
starts are fixed, the six moving forms are distinct and
all are in the same original \(A_B(H)\). Small rows cost
\(O(|C|^2)\) and the zero row \(O(|C|^3)\). Thus the third
row moment is \(O(H^{c_6+\xi}|C|^3)\), with
\(c_6=1/3-4b\). Interpolation with the first row moment gives
\(E(C)\ll H^{c_6/2+\xi}|C|^{5/2}\), adjusting the arbitrarily
small fixed slack. This is deterministic on the uniform
shape event; it requires neither independence of \(U_\Delta\)
nor a union bound over adaptive subsets.

One-slot Fourier Hölder now gives the mixed upper
\(O(E(U_\Delta)^{1/4}E(P_\Delta)^{3/4})\), with a constant
union over slot roles. On the required true \(\Delta\) rows,
\(\sum_\Delta r_B(\Delta)^2\ll Q_B(H)\): the nonzero strict
row identity pays the squares of these large rows. Therefore
\[
\begin{split}
 M_* &\ll H^{c_6/2+\xi}
            \sum_{\Delta} |U_\Delta|^{5/8}r_B(\Delta)^{15/8}\\
     &\ll Q_B(H)\,H^{\,c_6/2+(5(.230)-.2363)/8+\xi}
      \ \le\ Q_B(H)H^{.147079167+\xi}.
\end{split}
\]
The strict collision budget for the two real cell menus
is \(.966-.8187=.1473\). The displayed selected term can
therefore be removed in the same cell Cauchy comparison,
integrating the original \(Q_B\,d\nu/X_B\); bad palettes
are charged to the bounded original source norm, not to an
asserted bound on \(M_*/X_B\). To pay a whole subfamily of
original words by this term would additionally require that
enough of its genuine pairs are selected.

For one concrete realization, at each actual \(\Delta\)
choose once a menu of at most \(H^{.0304}\) signed integer
offsets \(\epsilon\ne0,\Delta\). Keep the starts \(a\in P_\Delta\)
for which some \(a+\epsilon\) is an actual root of \(A_B(H)\).
The three-form cap bounds this union by
\(H^{.0304+1/3-2b+\xi}<H^{.230}\) at the worst band endpoint
with small fixed slack. The third root can be far away:
there is no short physical window or requirement that its
support be fresh. The offsets cannot be chosen anew for
each \((k,S)\) or its collision.

For comparison, at \(r_B(\Delta)\) of exponent \(.237\), the
old \(8/3\) translated-energy power in both arms would give
relative exponent \((2/3)(.230)=.15333\ldots\). Fixing a
marked root and bounding the other complete four-form
placement gives \(.230+c_4-.237=.1479333\ldots\) at the
worst time. The old \(.2363\) thin-return condition on
\(\Delta\) itself does not apply. For the third-root example
the direct five-form plus four-form estimate at fixed
\((k,\Delta,\epsilon)\), paying the entire offset menu, has
relative exponent \(.8187-.483-2(.237)+c_5+c_4+.0304
=.1573666\ldots\) there; the exceptional fixed offsets
coinciding with a slot can be handled by their actual
\(k\)-menu. These compare the specified bounds, not
asymptotic occurrence of the example or exclusion of other
masks on a given word. No concentration in such a substock
is forced, and the remaining thick cells and S01 are open.
