# Real prime-column proxy obstruction and a genuine smooth chart cut

2026-12-15 UTC · **Two distinct statements:** a non-smooth
integer proxy for the microscopic receiver, and an unconditional
smooth obstruction to saturation in one particular chart class.
No inverse chart supply for the original problem is asserted.

## 1. A proxy with literal common-index heavy columns

Let \(L=\log X\), \(P\asymp L^{3/2}\) with the bank interval
inside the chosen smooth cutoff, and let two disjoint comparable
banks contain \(B\asymp P/\log P\) distinct primes in total.
Fix \(5/8<\tau<1\), \(j=\lfloor L^\tau\rfloor\). Let
\(\mathcal G_t\) be all products of \(t\) distinct bank primes,
\(t=j-1,j\), and let \(m=|\mathcal G_j|=X^{o(1)}\).
Every such product is \(X^{o(1)}\).
Take \(H\asymp X/P\) and \(.75/\log_2 6<\sigma<
1/(2\log_2 3)<1/3\), \(r=\lfloor \sigma L/\log 2\rfloor\).
Use \(M=\prod_{p\le L/\log L}p=X^{o(1)}\).
Choose independent uniform \(t_i\in[1,U]\), with
\(U=\lfloor H/(1000 M r m^4\max\mathcal G_j)\rfloor=X^{1-o(1)}\).
Let \(S=\{\sum_i\epsilon_i Mt_i:\epsilon_i\in\{0,1\}\}\).
For nonzero \(\delta\in\{-1,0,1\}^r\), all labeled real differences
\[
 g\textstyle\sum_i\delta_iMt_i,\qquad
 g\in\mathcal G_{j-1}\cup\mathcal G_j,
\]
are nonzero and distinct with probability \(1-o(1)\).
Every failure is a nonzero integer linear equation in the \(t_i\)
of probability at most \(1/U\); the union bound is
\(X^{o(1)}9^r/U=o(1)\). The coefficient vectors can only agree
when both labels agree, because the nonzero signed digits are
\(\pm1\) and the multipliers are positive.
Thus \(|S|=2^r\), its true energy is \(6^r\), and a fixed
nonzero difference with signed digit pattern \(\delta\) has
\(r_S(h)=2^{|\{i:\delta_i=0\}|}\). In the energy-weighted law
the zero digits have independent probability \(2/3\), so
almost all of that nonzero fourth mass has multiplicity
\(X^{(2/3-o(1))\sigma}\).

It also passes the uniform AP-cap proxy. For a fixed ordinary
progression with \(J\) consecutive indices, if there are
\(M_1\ge C_k J^{1/3}\) vertices, then there are at least
\((M_1/2)^{k+1}\) ordered affinely independent \((k+1)\)-tuples
of those binary addresses. A \(d\)-dimensional affine subspace
intersects the binary cube in at most \(2^d\) addresses by
projection to pivot coordinates. For any ordered independent
tuple the \(k\) score differences used to define the progression
membership must be among \(O(J)^k\) difference choices.
Each score-difference vector, conditional on all coordinates
outside a nonsingular \(k\)-column minor, determines those
\(k\) variables. Its probability is at most \((O(J)/U)^k\).
Counting candidate address tuples and applying Markov costs
\(X^{\sigma+k(\sigma-1/3)+o(1)}\), uniformly for \(J\le H\).
Use fixed \(k\) sufficiently large, then union over the
\(O(H^3)\) relevant progressions. Progressions longer than
\(H\) satisfy the cap trivially here. Thus
\(\#(S\cap \mathrm{AP}_J)\ll J^{1/3}\) for a suitable choice
of the digits.

Enumerate \(g\in\mathcal G_j\), place \(a_g+gS\) in disjoint
short intervals via integer Sidon labels
\(s_i=i+(2m+1)i^2\), with inter-label multiplier
\(W\asymp H/m^3\) and chart widths \(o(W)\).
The labels are Sidon since a pair-sum equality first yields
equal sums of indices modulo \(2m+1\) (thus as integers),
then equal sums of squares. Choose independently the small
placement shifts, within fixed small multiples of \(W\), so
\(a_g\equiv1\bmod M\) and \(a_g\) is a unit at all primes of \(g\).
The second exclusion removes only \(o(1)\) of the first
progression of shifts, since \(j/P=o(1)\) and shifts have
length \(X^{1-o(1)}\). Let \(A_1=\bigsqcup_g(a_g+gS)\).
A real additive energy word must use equal unordered label
pairs, and distinct charts have only the zero
difference in common. Hence **exactly**
\[
 E(A_1)=m6^r+2m(m-1)4^r\sim m6^r.
\]
The uniform AP cap survives for \(A_1\) with \(X^{o(1)}\)
slack (pull a progression back in each scaled chart).

For every literal row \(\ell=g_0 z\), \(g_0\in\mathcal G_{j-1}\)
and \(z\) a nonzero digit difference, each bank prime
\(p\nmid g_0\) gives the true shift \(p\ell\) in the chart
\(p g_0\). Its endpoints are units at \(p\) and all \(j-1\)
primes of \(g_0\), and it has multiplicity at least \(r_S(z)\).
The rows are distinct. The cross-bank unit ledger is therefore
at least a constant times
\[
 B^2|\mathcal G_{j-1}|6^r \asymp B j\,E(A_1).
\]
The high-multiplicity \(z\) alone gives this lower bound,
and every such shift has at least \(j\) top-bank prime factors.
At the schematic parent scale \(P^\beta E(A_1)\), the ledger
ratio is \(L^{3/8+\tau-o(1)}\) when \(\beta=3/4\);
it is above the \(L\) scale in the microscopic receiver.
This is an actual integer shared-row relation, not an
independent-modulus model.

### The low-multiplicity tail and primitive-gcd proxies can coexist

Add exterior independent random roots on the grid \(1\bmod M\)
inside a fixed interval of comparable height, with expected
cardinality \(N\asymp X^{1/3}\). Elementary second moment and
progression concentration give a realization of that cardinality,
uniform \(X^{o(1)}J^{1/3}\) AP cap, and energy
\(X^{2/3+\epsilon_0}\) with \(\epsilon_0>0\) as small as needed.
For the energy count, three distinct roots prescribe the fourth,
so genuine all-distinct words cost \(O(V^3\pi^4)\) in expectation
on an ambient grid of size \(V=X^{1-o(1)}\) and Bernoulli root
density \(\pi=N/V\); diagonal and collapsed words contribute
\(O(N^2+V^2\pi^3)\). The exterior can be taken disjoint from \(A_1\)
since \(N|A_1|/V=o(1)\).
The \(L^4\) triangle inequality shows that adding it preserves
\(E(A_1)\) up to a relative \(1+o(1)\).

For any fixed endpoint, test an exterior counterpart modulo
\(d\), a product of \(k=\lfloor J_0/2\rfloor\) top primes,
where \(J_0=L^{\tau_0}\), \(0<\tau_0<1\).
The grid is a unit-step progression modulo \(d\);
the probability is \(\le 1/d+1/V\). A heavy nonzero shift gives
\(\binom{J_0}{k}\) divisor choices, so the tail probability
is \(\le\exp(-cJ_0\log L)+X^{-1+o(1)}\), by a binomial count.
Thus mixed and exterior heavy pairs obey even the
\(\ll N^2\exp(-cJ_0)\) proxy by Markov, while **all** \(A_1\)
pairs have only \(X^{2\sigma+o(1)}\) weight, smaller than that
allowance. This does not pay their much larger *squared*
gap weight.

One can also keep the proper cross-bank quadruples after requiring
unit coordinates and primitive common gcd, or even pairwise
coprime underlying endpoints at a \(1-o(1)\) relative cost.
In any fixed selected word, for an endpoint pair in the same
chart a common prime divides the fixed nonzero difference.
For endpoints in different charts, condition on the first root
and use the independent second placement. All roots are
\(1\bmod M\). For an integer \(0<|u|\le X^{O(1)}\), the sum
of \(1/p\) over prime factors \(p>L/\log L\) is \(o(1)\)
(split at \(L\), using prime harmonic bounds and then the
number of large prime factors). In the conditional placement
the exceptional probability per prime is
\(O(1/p+M/W)\); the aggregate error from \(M/W\) vanishes.
Remove shared endpoints inside one-chart difference families
at a cost \(O(4^r)\), using that an endpoint and a difference
determine its mate. Weighted expectation over the true
words and Markov justify the simultaneous cleanup. When
the covariance output rescales the two sides by the two
distinct true primes, deliberate within-lane mark factors
remain, but the two unit conditions exclude either as a
new shared global gcd. No actual smoothness is claimed
for these affine-chart or exterior roots.

## 2. A genuine Halász--gcd exclusion for near-full charts

Here take an **actual** dissociated binary chart
\[
 S=\{a+\sum_{i=1}^r\epsilon_i d_i:\epsilon_i\in\{0,1\}\},
 \qquad r\asymp L,\quad 0<|d_i|\le X,\quad S\subset[1,X],
\]
such that all \(\{-1,0,1\}\)-indexed difference values are
distinct. Let \(C\subset S\cap\mathcal S(X;y)\) consist of
roots with \(\log\operatorname{rad}(n)=(1-o(1))L\) uniformly.
For every fixed \(\epsilon>0\),
\[
 E^+(C)\ll_\epsilon 6^r L^{-1/2+\epsilon}.
\]
The same conclusion allows true pointwise weights \(L^{o(1)}\)
at the cost of an \(L^{o(1)}\) factor on the right.

To prove it, call an odd prime \(p\le y\) active if
\(m_p=|\{i:p\nmid d_i\}|\ge r^{1-\xi}\), for a sufficiently
small fixed \(\xi>0\) to be chosen. Write \(\rho_p\) for the
uniform binary address probability that its true score is
divisible by \(p\). Drop the zero directions modulo \(p\),
convert Bernoulli digits to Rademachers (2 invertible), and
apply [Ferber--Jain--Luh--Samotij, finite-field Halász,
Theorem 1.4](https://arxiv.org/html/1904.10425#Thmtheorem4)
with \(k=1,\ M=m_p/100\). This gives
\(\rho_p\ll 1/p+ R_1(p)/m_p^{5/2}+e^{-m_p/100}\),
where \(R_1(p)\) counts the true modular signed two-generator
relations among those active directions. For terms that
are exact over the integers there are \(O(r)\) per prime
(only same index and opposing signs). All others
\(d_i\pm d_j\ne0\) have total log-prime-divisor mass at
most \(O(L)\) **per literal ordered pair**. Summing yields
\[
 \sum_{p\text{ active}}\rho_p\log p
   \ll \log L+L^{1/2+(5/2)\xi}.
\]
The small exact-relation contribution uses
\(\sum_{p\le y}\log p\ll y\). For the inactive primes,
at least \(r-r^{1-\xi}\) increments are divisible by each.
Charging their log factors to all the nonzero increments
gives \(\sum_{p\text{ inactive}}\log p\le(1+o(1))L\).
A possible factor \(2\) costs \(O(1)\) for the radical.

The full chart has \(6^r\) genuine energy words and a
prescribed first address completes exactly \(3^r\) of them,
because each coordinate has three equal-sum choices once
its first bit is fixed. Suppose \(E(C)\) exceeds the claimed
bound. No point has increased completion count, so the
energy-weighted mean **active** log mass in its first root
is at most \(6^r/E(C)\) times the preceding uniform mean.
Choosing \((5/2)\xi<\epsilon\) gives \(o(L)\), even with
pointwise \(L^{o(1)}\) weights. The remaining energy-weighted
mean is therefore \((1-o(1))L\) on inactive primes alone.

For the **two opposite-side slots** in the energy identity,
condition on their common exact sum \(s\); the two ordered
pairs are independent with identical conditional laws.
For each prime \(p\), its energy probability of dividing
both those slots is consequently at least the square of
its one-root energy probability \(\pi_p\).
By weighted Cauchy on \(p\),
\[
 \mathbb E_{\text{energy}}\log\gcd(x_1,x_3)
 \ \ge\ \sum_{p\text{ inactive}}\pi_p^2\log p
 \ \ge\ \frac{((1-o(1))L)^2}{(1+o(1))L}
 =(1-o(1))L.
\]
But words with this opposite gcd \(\ge X^{1-\gamma}\)
for any small fixed \(\gamma>0\) have count at most
\(|C|^2 X^{\gamma/3+o(1)}\): fix \(x_1\), use its actual
divisor choices, choose \(x_3\) from the true smooth
multiples, and use one further free slot. The last value is
determined. Since \(|C|\le 2^r\) and \(6^r/4^r\) is a fixed
power of \(X\), this is \(o(E(C))\) for \(\gamma\) small
enough. With log gcd at most \(L\), it contradicts the
last lower bound.

This is a real prohibition beyond the AP cap: an entire
energy-saturating proxy chart cannot simply be filled with
true high-radical smooth roots. The missing inverse bridge
would have to supply enough genuine chart coverage with
nearly saturated *total full-model energy*, not merely a
three-column configuration or one large-conductor resonance.
The result does not exclude a sparse energetic collection
chosen from many unrelated charts.
