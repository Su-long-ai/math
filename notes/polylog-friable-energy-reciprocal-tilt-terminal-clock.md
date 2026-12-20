# The terminal singleton clock and light old gap support

**Two payments inside the positive singleton-band clock; not
a bound for its central thick remainder or for S01.**
Use the actual squarefree Bernoulli palette \(B=B(t)\) and
frozen ceiling \(V\), \(L=\log V\), \(y\ll L^{3/2}\) of the
[strict singleton-band feedback](polylog-friable-energy-strict-singleton-band-feedback.md).
All comparisons below use its own finite potential
\(X_B={\cal Q}_B+D_*\), without replacing \(X_B\) by a mean.
Let \(J\subseteq[P,2P]\) be the fixed eligible receiving
band, \(N_P=|J|\), \(J'=J\setminus B\), \(m=|J'|\).

## 1. First moment of the actual missing labels in the tilted law

For a genuine ordered strict word \(w\) surviving in the
old stock, let \(h(w)\ne0\) be the actual difference of its
two distinct witnesses. Give the word its true height weight
\[
 a(w)=\int_1^{V/P}{\bf1}_{\max(w)\le z}\,z^{-\lambda}\frac{dz}{z}.
\]
Define its potential *free* band primes before the random
reveal by
\[
 F(w)=\{p\in J:\ p\mid h(w),\ p\nmid \textstyle\prod_{i=1}^4 w_i\},
 \qquad S(w)=|F(w)|\ll L/\log P .
\]
If \(w\) survives, the actual missing count \(d(h)\) is
exactly the number of absent flags in \(F(w)\); primes in
the roots are present and contribute no labels.

Fix the true support of \(w\) present and tilt the restricted
Bernoulli law by \(1/X_B\). The [finite log-jump cap](polylog-friable-energy-annealed-initial-clock.md#3-a-condition-on-a-surviving-high-missing-word)
and monotonicity give \(1\le X_{B+p}/X_{B-p}\le
\exp(Cp^{-\lambda/4})\). Indeed the true height change
and joint \(L^4\) triangle inequality give a factor at
most \(1+p^{-\lambda/4}\) for the full norm. The increase
of the strictly nontrivial count is bounded by that of the
full count, and its full diagonal integral is already
absorbed by the same \(D_*\). Thus, conditional on all
other flags in the tilted law,
\[
 1-t\ \le\ {\mathbb P}_w(p\notin B\mid\text{other flags})
       \ \le (1-t)\exp(Cp^{-\lambda/4})\qquad(p\in F(w)).
\]
The bounds also hold after averaging flags. In particular,
after summing with the actual \(a(w){\bf1}_{w\ {\rm survives}}/X_B\)
weights, the normalized strict sum with \(d(h)\) is between
\(1-t\) and \((1-t)(1+O(P^{-\lambda/4}))\) times the same
normalized sum with \(S(w)\). This is a two-sided expectation
comparison under the same palette law, not an independent
root or gap model.

The distinct-mark term of the original feedback uses
\(e(h)^2=(r(h)-1)_+^2\). Use only its positive wordwise
majorant \(r(h)(r(h)-1)\); the true zero difference is not
introduced. Write \({\cal T}\) for this original \(e^2\)
term including its height weight. Since the unmarked strict
mass up to \(V/P\) is at most \({\cal Q}_B\), the comparison
gives
\[
                    {\mathbb E}({\cal T}/X_B)
                    \ll (1-t)L/\log P.                     \tag{1}
\]

## 2. Retain a real old-light condition on the same word

Let
\(\ell_{B,J}(h)=\sum_{p\in B\cap J,\ p\mid h}\log p\).
For any deterministic cutoff \(U=U(t)\ge0\) on this true
old log radical, restrict \({\cal T}\) to
\(\ell_{B,J}(h)\le U\). The bound is
\[
 {\mathbb E}({\cal T}_{\ell_{B,J}\le U}/X_B)
 \ll (1-t)\min\!\left\{L/\log P,\
                      \frac{U/\log P+1}{t}\right\}.           \tag{2}
\]
To see this, for each real word designate one actual
\(p\in F(w)\) as missing in the sum defining \(d(h)\).
This costs at most \(C(1-t)\) under the same tilt.
Conditional on that flag being absent, each other free
flag has conditional present probability at least \(ct\)
by the same jump bound, uniformly after any exposure.
Their count stochastically dominates a
\(\operatorname{Bin}(S(w)-1,ct)\) variable. On the retained
event at most \(U/\log P\) free primes are present;
old primes incident to the word only increase \(\ell_{B,J}\).
If \(S(w)\gg(U/\log P+1)/t\), the event costs
\(\exp(-c'tS(w))\). Sum the real \(S(w)\) choices of
\(p\) once. In the small-\(S(w)\) branch use the defining
threshold; in the other branch use
\(S(w)e^{-c'tS(w)}\ll1/t\).
This proves (2) with the same unmarked norm at the exact
height. The old-light bound requires neither typical
behavior of a gap drawn independently of the word nor any
assumption on \(r(h)\).

## 3. Exact hazard substitution

After division by the actual \(X_B\), the only term at issue
in [the band inequality (4)](polylog-friable-energy-strict-singleton-band-feedback.md#2-the-strictly-nontrivial-missing-prime-ledger)
is at most
\(P^{-\lambda/4}m^{3/4}({\cal T}/X_B)^{1/4}\).
Apply Hölder in the actual palette expectation, with
\({\mathbb E}m=(1-t)N_P\). Together with (1), the resulting
\((1-t)\) cancels the precise original hazard \(dt/(1-t)\).
For the interval \(1-L^{-b}\le t<1\) the normalized
distinct-label contribution, summed over the high dyadic
bands, is therefore
\[
       \ll L^{(11-3\lambda)/8-b}/\log L.                    \tag{3}
\]
Here \(N_P\ll P/\log P\), \(P\ll L^{3/2}\), and the
dyadic powers of \(P^{(3-\lambda)/4}\) sum geometrically.
Lower bands and the explicit diagonal/equal-label pieces
keep their previous bounds. At \(\lambda=.748\),
\(b=.0945\) already pays \(O(L/\log L)=o(L)\).
Using only the usual \(m^{3/4}\) endpoint factor would
instead pay a window as short as \(b\ge .126\).

Separately (2) gives the old-light contribution over any
time interval \(I\subseteq(0,1)\) at most
\[
 C P^{-\lambda/4}N_P^{3/4}
    \int_I\left[\min\!\left\{L/\log P,\
                (U(t)/\log P+1)/t\right\}\right]^{1/4}dt .
\]
For the fixed choice \(U=L^\gamma\), \(0<\gamma\le1\),
the \(t^{-1/4}\) bound is integrable over the entire clock.
The summed high-band cost is
\(O(L^{(9-3\lambda)/8+\gamma/4}/\log L)\). Thus at
\(\lambda=.748\), \(\gamma=.622=(3\lambda-1)/2\)
pays the whole clock on this real old-light subsector,
including rows of arbitrary multiplicity. A larger old
log radical is neither ruled out nor bounded by this
argument in the central clock interval. Also,
\(\exp(L^{.622})\) is a stretched-log scale: neither
bound forces the near-\(H\) joint gap radical used in the
[separate positive exterior estimate](polylog-friable-energy-fresh-gap-radical-union.md).

## 4. Backward charging pays the actual late clock

This section pays the **original positive increments**, not the
Cauchy majorant for them or its mixed correlation \(Z_{{\cal B},P}\).
In particular the conclusion here does not improve (1) as an upper
bound for the positive receiver.

Fix the same squarefree palette universe, \(V,y,\lambda,D_*\).
Let \(a(w)\) be the finite weight of an actual ordered strict word,
now integrated up to \(V\) at its **actual** largest root \(M(w)\):
\[
 a(w)=\int_{M(w)}^V H^{-\lambda}\frac{dH}{H}.
\]
The word has nonzero gap and two distinct witnesses. The exact norm
is \(X_B=D_*+\sum_{\operatorname{supp}w\subset B}a(w)\),
where \(\operatorname{supp}w\) contains the actual distinct prime
divisors of its four roots. For \(p\notin B\) write
\(R_p(B)=X_{B+p}/X_B\). We have, uniformly,
\[
  0\le R_p(B)-1\ll p^{-\lambda/4}.                              \tag{4}
\]
Indeed the squarefree stock after adjoining \(p\) is precisely
\(A_B(H)\sqcup pA_B(H/p)\) (the second part is empty for \(H<p\)).
Minkowski for the joint circle and finite height \(L^4\) norm gives
a norm factor at most \(1+p^{-\lambda/4}\), using the upper endpoint
\(V/p\) in the rescaled term. The nonnegative strict increase is at
most the full energy increase because the two trivial diagonals
are monotone. Their original integrated weight is absorbed in the
same \(D_*\), so the starting full energy is \(O(X_B)\).
In particular \(R_p-1\ll\log R_p\) and
\(\log R_p\ll 1-1/R_p\), including when the old strict count is zero.

Let \(F(t)={\bf E}_t\log X_B\) for the actual Bernoulli clock.
Differentiating this finite expectation, and then conditioning on the
flag of \(p\), yields the exact present-side formula
\[
 F'(t)
 =\frac1{1-t}{\bf E}_t\sum_{p\notin B}\log R_p(B)
 =\frac1t{\bf E}_t\sum_{p\in B}\log R_p(B-p)
 \quad (0<t<1).
\]
For an actual \(B\), the sum of present deletions counts each word
once for every prime in its support:
\[
 \sum_{p\in B}(X_B-X_{B-p})
 =\sum_{\operatorname{supp}w\subset B}a(w)|\operatorname{supp}w|
 \ll \frac{L}{\log L} X_B .
\]
Here the product of the distinct primes of each word is at most
\(V^4\); the elementary factorial lower bound for a product of
distinct primes gives \(|\operatorname{supp}w|\ll L/\log L\).
Thus \(F'(t)\ll L/(t\log L)\).

Let \(S_p(B)\) be the actual integrated strict increment due to
words with \(p\) present in exactly one slot, summing the four
slots once, **before** any positive enlargement of the cofactor
stock. It is a nonnegative part of \(X_{B+p}-X_B\).
The contribution on any measurable set \(I\subset(0,1)\) of
deterministic times is therefore bounded by
\[
 {\cal C}(I):=\int_I\frac{{\bf E}_t\sum_{p\notin B}S_p(B)/X_B}{1-t}\,dt
 \ll\int_I F'(t)\,dt
 \ll\frac{L}{\log L}\int_I\frac{dt}{t}.                         \tag{5}
\]
In particular for fixed \(0<a<1\), all the actual positive
singleton contributions from \(t_0=\exp(-(\log L)^a)\) to \(1\)
cost \(O(L/(\log L)^{1-a})=o(L)\). The same is true of the sum
of the actual log jumps on this interval. There is no terminal
hazard loss: the present-side denominator is \(t\), not \(1-t\).

There is also a same-palette formula for the original singleton
drift on **any** \(I\), including times approaching zero. Write
\(s_1(w)\) for the number of distinct primes occurring in exactly
one physical slot. Conditioning on the flag of \(p\) gives
\[
 {\cal C}(I)=\int_I\frac1t{\bf E}_t\sum_{p\in B}
                R_p(B-p)\frac{S_p(B-p)}{X_B}\,dt.
\]
Removing \(R_p(B-p)\) gives the positive expression
\[
 {\cal C}_0(I)=\int_I\frac1t{\bf E}_t
       \frac{\sum_{\operatorname{supp}w\subset B}a(w)s_1(w)}{X_B}\,dt.
\]
It is finite, and \(0\le{\cal C}(I)-{\cal C}_0(I)
\ll L^{1-\lambda/4}\) uniformly in \(I\). For \(p\le L\),
use the original absent-side formula: the probability \(1-t\)
cancels its hazard and (4) bounds the integrated contribution
by \(O(\sum_{p\le L}p^{-\lambda/4})=O(L^{1-\lambda/4})\).
For \(p>L\), (4) shows that removing the ratio costs at most
\(O(L^{-\lambda/4})\) times the full actual drift.
That drift is \(O(F(1)-F(0))=O(L)\), because every normalized
strict increment is bounded by a constant times its log jump
and the finite full word count is at most \(V^4\).
These bounds establish integrability at zero without relying on
the crude \(1/t\) bound there.

Together with the [proved early interval](polylog-friable-energy-annealed-initial-clock.md#2-what-this-pays-in-the-actual-clock),
this confines the unpaid clock to
\[
  L^{-(.0945-3\eta/8)}<t<\exp(-(\log L)^a)
      \qquad (\lambda=.748,\ \beta=1-\eta\text{ as there}).
\]
The late endpoint now tends to zero: every fixed positive time
lies in the paid interval for sufficiently large \(L\). The
remaining interval can nevertheless have logarithmic length
comparable to \(\log L\); (5) does not pay its actual drift.
This neither bounds the mixed thick \(Z\) receiver on the
remaining times nor proves S01.

## 5. An actual medium-prime discard on the early logarithmic layers

Fix \(b>0\), \(0<c\le 3/2\), \(0<\tau<1\), and a band
\(J\subset[P,2P]\) with \(P=L^c\). Take \(0<t\le 2L^{-b}\),
\(j=\lfloor L^\tau/\log P\rfloor\), and \(U=P^j\).
In the original reverse word measure of §4, let \(Y_B\) be
the mass of strict words having at least \(j\) primes of \(J\)
in a specified physical root. If
\[
 \tau>\frac{1+c(3-\lambda)}4-b,
 \qquad
 \max\{\tau,\tfrac32(1-\lambda/2)\}<\kappa_d<1,                \tag{6}
\]
then \({\bf E}_t[Y_B/X_B]\ll \exp(-c_1L^\tau)\) for a fixed
\(c_1>0\), with the same frozen ceiling, cutoff and regularizer.
This also holds for the union over the four slots.

**The actual row norm.** For one palette \(B\) let
\(K_B=\binom{|B\cap J|}{j}\) count its actual squarefree labels
\(D\), each a product of \(j\) primes from \(B\cap J\); each
\(D\ge U\). Let \(W_B\) count the original strict nonzero-gap
words, with the same height weight, multiplying each by the
number of these labels dividing its true gap \(h\). The
positive two-Cauchy argument of the
[stretched prime-bank tail](polylog-friable-energy-stretched-prime-bank-tails.md#2-real-labels-true-short-heights-and-the-zero-term)
gives, with \(M_N=\int_1^V |A_B(H)|^2H^{-\lambda}dH/H\),
\[
 \frac{Y_B}{X_B}\ll
 U^{-\lambda/4}K_B^{3/4}(W_B/X_B)^{1/4}
 +K_B\big((M_N/X_B)^{1/2}+(M_N/X_B)^{1/4}\big).               \tag{7}
\]
In detail the first Cauchy is on the actual crossed sum
using the restricted slot \(A_D=\{n\in A_B(H):D\mid n\}\).
Transpose its mixed norm to
\(\sum_h r_{A_D-A_D}(h)r_{A_B-A_B}(h)\).
For \(h\ne0\) write \(h=Dv\) and bound the first factor by
the actual stock at \(H/U\), after dividing the true endpoints.
Cauchy over \((D,v)\) charges \(K_BE_B(H/U)\) on this side
and \(W_B(H)+K_B|A_B(H)|^2\) on the other, using
\(r^2=r(r-1)+r\). The literal \(h=0\) costs \(K_B|A_B(H)|^2\)
separately. The rescaled height integral has endpoint \(V/U\)
and costs \(U^{-\lambda}\) before the fourth root. For the
diagonals choose \(1/3<\sigma<\lambda/2\) so that
\(\tfrac32(1-\sigma)<\kappa_d\); Rankin bounds \(M_N\) by
\(\exp(O(L^{\frac32(1-\sigma)}))\) while
\(K_B\le\exp(O(L^\tau))\). The diagonal terms in (7) are
therefore negligible in the same \(X_B\).

**The normalized random row count.** A fixed actual word has
at most \(D_{\rm lit}=\lfloor L/\log P\rfloor\) possible
prime tags from \(J\) dividing its nonzero gap. For a
selection of \(j\) of its old tags, split the tags into free
primes, absent from the word's prime support, and occupied
primes. Conditional on the literal support being present under
the reciprocal tilt \(1/X_B\), every stipulated free flag
has conditional present probability at most \(t\), by
monotonicity, also after any other flags are frozen. Thus
\(f\) free tags cost at most \(t^f D_{\rm lit}^f/f!\), for
each true word before summing the occupied tags.

An occupied tag \(p\mid h\) divides both roots of at least
one actual same-gap witness. For any specified set of \(s\)
occupied tags, condition on the other flags, pay \(t^s\)
for their presence, and prescribe their actual occupied
slots in at most \(11^s\) ways. Divide each such prime
from all its occupied slots. All four cofactors are in the
same old palette with **only these selected primes removed**.
Finite height and circle Hölder at the real divided heights
charges \(\prod_p p^{-\lambda/2}\) times that deleted
palette's full norm, which is \(O(X_B)\) by its diagonals
and monotonicity. Summing over the \(s\)-sets and convolving
the two tag types gives
\[
 {\bf E}_t (W_B/X_B)
 \ll \frac{[Ct(D_{\rm lit}+\sum_{p\in J}p^{-\lambda/2})]^j}{j!}.
\]
This is a bound in the actual tilted strict-word measure,
not independent thinning of the endpoints or the gaps.

Now \({\bf E}_t K_B=t^j\binom{|J|}{j}\), and
\(\sum_{p\in J}p^{-\lambda/2}=o(L/\log L)\).
Use expectation Hölder in (7); the log of its first term
is at most
\[
 \left(\frac{1+c(3-\lambda)}4-b-\tau+o(1)\right)j\log L .
\]
This proves the stated discard. Over any original time
interval \([L^{-b'},2L^{-b}]\) with fixed \(b'\ge b\) it
pays these words' entire actual singleton drift in §4:
each carries \(O(L/\log L)\) possible singleton marks
and the \(dt/t\) interval has length \(O(\log L)\).
The exact reverse ratio is uniformly bounded by (4).

For instance \(b=.067,\ c=1.44,\ \tau=.997,\ \lambda=.748\)
meets (6) with threshold \(.99372\) and allows
\(\kappa_d=.9995\). Without the clock gain the threshold
would be \(1.06072\). Summing the same estimate over
\(O(\log L)\) preselected dyadic banks up to \(L^c\) is
legitimate with uniform slack in (6); below \(L^{c_0}\)
for any fixed \(0<c_0<\min(c,\tau)\) use the literal
\(O(L^{c_0})\) prime count. Thus apart from the paid mass,
the low and medium primes occupy only \(O(L^\tau)\)
support places in a word, and its remaining primes
number at most \(4L/(c\log L)\). In this time window the
actual expected \(s_1\)-weighted ratio is therefore at
most \((4/c+o(1))L/\log L\). This improves its coefficient,
not its order of magnitude. At \(c=3/2\), (6) still needs
\(\tau>1.0945-b\) at \(\lambda=.748\); the top bank in
the unsolved middle clock is not paid by this argument.
No bound for the original Cauchy majorant \(Z\) follows.

## 6. A forced logarithmic product window in the original reverse drift

Use the same \(B,t,V,y,X_B\) as in §4. Given the actual
\(B\), draw a word \(W\) with probability \(a(w)/X_B\) for
each surviving strict word; add a dummy word of probability
\(D_*/X_B\) and empty support. Draw \(W'\) independently
conditionally on this **same** \(B\). Thus the marginal
law of \(B\) is exactly the original Bernoulli law, not a
size-biased library. For the dummy set all logarithms below
to zero. Write
\[
 v(w)=\log\operatorname{rad}\Big(\prod_i w_i\Big),\qquad
 Z(w)=\log\Big(\prod_i w_i\Big),\qquad M(B)=\sum_{p\in B}\log p .
\]
For \(\lambda=.748,\ y\ll L^{3/2}\), uniformly for \(0<t\le1/2\),
\[
            {\bf E}_t\operatorname{Var}(Z(W)\mid B)
                  \ll L^{1.878}.                            \tag{8}
\]
This is a mean of conditional variances, not a pointwise
variance bound or a statement that different libraries have
the same center.

To prove (8), fix the literal \(W=w\). All flags in its
support are present; conditional on all the other flags, a
free flag \(p\) has present probability
\[
 \pi=\frac{t}{t+(1-t)R},\qquad
 R=X_{C+p}/X_C
\]
with \(C\) the palette of the fixed flags omitting \(p\).
The identity \(t-\pi=(1-t)\pi(R-1)\) has an exact word
interpretation: in a palette containing \(p\), the conditional
probability that \(p\) divides a root of \(W'\) is
\(1-X_{B-p}/X_B=1-1/R_p(B-p)\). Consequently
\[
 {\bf E}_t[M(B)\mid W]
   =t\sum_{p\ {\rm allowed}}\log p+(1-t)(v(W)-d(W)),\qquad
 d(W)={\bf E}_t\!\left[
       \sum_{p\in\operatorname{supp}W'\setminus\operatorname{supp}W}
        \log p\,R_p(B-p)\,\biggm|\,W\right].                 \tag{9}
\]
The conditional iid words in (9) need not have the same gap.
By (4), adding the omitted common primes and dropping \(R_p\)
costs \(O(L^{1-\lambda/4})\), uniformly conditionally on \(W\).
For the common primes use their conditional presence probability
in \(W'\) at fixed \(B\); for the distortion use (4) inside
the sum on the support of \(W'\). Both costs use the literal
bound \(\sum_{p\in\operatorname{supp}w}(\log p)p^{-\lambda/4}
\ll L^{1-\lambda/4}\), by splitting at \(L\): Chebyshev's prime
bound handles the smaller part, and the full log support is
at most \(4L\). Hence
\(d(W)={\bf E}_t[v(W')\mid W]+O(L^{1-\lambda/4})\).
Taking covariance in (9), and using the conditional iid pair,
now gives
\[
 {\bf E}_t\operatorname{Var}(v(W)\mid B)
 \le \frac{|\operatorname{Cov}_t(M,v(W))|}{1-t}
         +O(L^{2-\lambda/4})
 \ll L\sqrt{\frac{t y\log y}{1-t}}+L^{2-\lambda/4}.
\]
Here \(\operatorname{Var}(M)=t(1-t)\sum_{p\ {\rm allowed}}
(\log p)^2\ll t(1-t)y\log y\) in the **original** marginal law.

For the correction \(z=Z-v\), square the bound
\(z\le 3\sum_{p\text{ in at least two slots}}\log p\).
For one or two distinct selected primes condition on all
other flags, pay their actual probabilities \(t\) or \(t^2\),
divide each selected prime out of all its occupied slots,
and apply mixed Hölder at the true shorter heights, as in §5.
Each selected prime contributes \(O(p^{-\lambda/2})\) in the
same normalized word measure. Thus
\[
 {\bf E}_t z^2\ll
 t\sum_{p\le y}(\log p)^2p^{-\lambda/2}
       +\left(t\sum_{p\le y}\log p\,p^{-\lambda/2}\right)^2 .
\]
Combining the two estimates proves (8); the largest allowed
power is \(3(1-\lambda/2)=1.878\). For \(t\le 2L^{-.067}\)
the stronger power \(1.813=2-\lambda/4\) suffices.

**Use in the original drift.** In each actual palette take
the deterministic center \(\bar Z(B)={\bf E}[Z(W)\mid B]\),
including the dummy of value zero. By (8), the true
normalized word mass outside
\[
                  |Z(w)-\bar Z(B)|\le L^{.96}
\]
has expectation \(O(L^{-.042})\). Each strict word has
\(s_1(w)\ll L/\log L\); the exact reverse ratio in §4 is
bounded. Thus the contribution of all such outside words
to the **actual** singleton drift on any deterministic
subset of the remaining middle time range of logarithmic
length \(O(\log L)\) is \(O(L^{.958})=o(L)\). On the
subrange \(t\le 2L^{-.067}\) and the same logarithmic-length
restriction, width \(L^{.94}\) instead gives \(O(L^{.933})\).

No location of \(\bar Z(B)\) is established. These are
windows for a logarithm (multiplicative width
\(\exp(O(L^{.96}))\)), not short intervals of physical
root values or an adjustable ceiling. In particular this
does not bound the in-window top-band singleton mean or
the mixed Cauchy majorant \(Z_{{\cal B},P}\), and does not
complete S01.
