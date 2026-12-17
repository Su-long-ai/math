# A real prime-fibre core with the actual cofactor amplitude

17 December 2026 UTC. **A necessary condition for an energy excess,
not an upper bound on that excess.** The graph below lives on one
amplitude level of the actual smooth Fourier sum. It has many
distinct prime directions at *each* vertex, with large cliques
of shifts in every surviving direction. It also retains the
phase and size of the actual short cofactor sum there.
An ambient high-order product-space model need not respect this
arithmetic structure.

## 1. Parameters and conclusion

Write \(L=\log X,\ y=L^{3/2}\). Fix \(\beta<3/4\) sufficiently
close to \(3/4\). Under failure of every power saving, we can use
the [primitive extremal height](polylog-friable-energy-primitive-envelope.md#2-main-new-reduction-proved)
\(X^{c_\beta}\le T\le X\) with
\[
 \begin{split}
   F_U(\theta)&=\sum_{n\le U,\ P^+(n)\le y}e(n\theta),
    \qquad F=F_T,\quad N=F(0),\\
   E&=\int |F|^4=T^{\alpha},\qquad
   \int |F_U|^4\le E(U/T)^\beta\quad(1\le U\le T),
 \end{split}
\]
where \(\alpha\ge\beta\), \(N\le T^{1/3+o(1)}\).
Pass to a subsequence for limiting exponents. Every \(L^{o(1)}\)
below is genuinely subpolynomial in \(L\), not in \(T\).

There are primes in one band \([Y,2Y]\cap[2,y]\),
\(Y=L^{b+o(1)}\), and an amplitude \(V=T^{v+o(1)}\) with
\[
 \begin{gathered}
       \frac3{3-\beta}\le b\le\frac32,\qquad
       (\alpha-1/3)/2\le v\le1/3,\quad \chi=4v-\alpha,\\
 A=\{\theta\in\mathbb R/\mathbb Z:V\le |F(\theta)|<2V\},\qquad
 A'\subseteq A,\qquad |A'|=T^{-\chi+o(1)}.                   \tag{1}
 \end{gathered}
\]
Here and below measures on the circle are normalized.
In fact \(V^4 |A'|\gg E L^{-O(1)}\). For every \(\theta\in A'\)
there are at least \(L^{1+d+s-o(1)}\) distinct primes \(p\) in
the band with the following property. The fibre
\(\theta+\frac1p\mathbb Z/\mathbb Z\) contains a selected clique
of at least \(L^{b-a-o(1)}\) points of \(A'\), including \(\theta\).
At every point \(\phi\) of this same clique,
\[
 B_p(\phi)=F_{T/p}(p\phi)=F_{T/p}(p\theta),\quad
 \frac{|B_p(\phi)|}V=L^{-d+o(1)},\quad
 \frac{\operatorname{Re}(\overline{F(\phi)}B_p(\phi))}
             {|F(\phi)||B_p(\phi)|}=L^{-s+o(1)}>0 .           \tag{2}
\]
No relabelling of the cofactor sum separately at different
points of one clique is permitted. The exponents satisfy
\[
 \boxed{\begin{gathered}
  s\ge0,\qquad \frac{1-(1-\beta)b}{2}+s\le d,\qquad d+s\le b-1,\\
           d+s\le a\le 3d-s-1+(1-\beta)b,\\
                 \chi\le (b-1-d-s+a)/b .
 \end{gathered}}                                             \tag{3}
\]
For orientation, at the limiting endpoint \(b=3/2,\ \beta=3/4\),
this requires \(5/16+s\le d\le1/2-s,\ s\le3/32\),
and \(5/16\le a\le7/8\). In particular there are at least
\(L^{21/16-o(1)}\) different prime directions and at least
\(L^{5/8-o(1)}\) points in each active clique in that limit.
The endpoint is a description of exponents, not an assumption
that an extremizer at exactly \(\beta=3/4\) is available.

## 2. Use the cubic pairing before absolute inequalities

Let \(P_p\) be averaging along the \(p\)-point fibre; \(P_pF=B_p\).
By the first section of the [top-prime argument](polylog-friable-energy-top-prime-log-contraction.md),
apart from a set of roots with fourth norm \(o(E^{1/4})\), every
root has \(\gg_\beta L/\log L\) distinct prime divisors above
\(L^{b_0}\) for some fixed \(1<b_0<4/3\). Indeed the roots
with a small total high-prime part are covered by two Rankin
counts at cutoffs \(L^{b_0},y\), and a large repeated part has
negligible norm by the square-divisor dilation bound. Summing
the actual incidences over the first slot of the equality and
choosing one of \(O(\log L)\) dyadic bands gives
\[
    \sum_p\int |F|^2\operatorname{Re}(\overline F B_p)
                          \ \ge\ L^{1-o(1)}E .                \tag{4}
\]
Each integral counts true words with a marked first root.
We do not first apply Cauchy to a sum of dilated squares.
Two upper budgets for this same band are
\[
 \begin{split}
     \sum_p\int |B_p|^4 &\le L^{(1-\beta)b+o(1)}E,\\
     \sum_p\int (P_p |F|^2)^2 &\le L^{1+o(1)} E.              \tag{5}
 \end{split}
\]
The first is exact dilation and the extremal bound. For the
second, the zero coefficient contributes at most \(L^{b+o(1)}N^2\),
negligible since \(\beta>2/3\); each other Fourier coefficient
of \(|F|^2\) has frequency of size at most \(T\) and survives
at most \(O(L/\log L)\) of these projections. Apply Parseval.

As a comparison, writing \(G=|F|^2F\), Hölder and the
self-adjointness of \(P_p\) already give
\[
     \sum_p\|P_p G\|_{4/3}^{4/3}
         \ \ge\ E L^{(4-(1-\beta)b)/3-o(1)}.                  \tag{6}
\]
The pointwise description in (1)–(3) keeps more than this
one marginal.

## 3. Simultaneous binning without a log-height loss

In (4) discard negative terms. We may restrict to
\[
 |F|\ge (E/N)^{1/2}L^{-10},\quad
 L^{-10}\le |B_p|/|F|\le L^{10},\quad
 \rho_p=\operatorname{Re}(\overline F B_p)/(|F||B_p|)
                                             \ge L^{-10}.
\]
Indeed the fourth mass below the first cutoff is at most
\(E L^{-20}\) by Parseval, and Hölder with (5) pays its
pairing even after summing primes. For the low ratio the
loss is at most \(L^{-10+b+o(1)}E\); for the high ratio it
is at most \(L^{-30}\sum_p\int |B_p|^4\). The small cosine
is harmless by another use of Hölder and (5).

Use half-open dyadic levels of \(|F|\), with lower endpoints
\(V\), and dyadic bins for the ratio and cosine, denoting the
last two scales by \(L^{-d},L^{-s}\). For fixed \(p,V,d,s\)
let \(U_{p,V}\) denote the qualifying level points, and bin
their fibre density \(P_p{\bf1}_{U_{p,V}}\) as \(L^{-a}\)
on those points. Binning the density either retains the whole
qualifying subset of a fibre or removes that subset. There
are only \(O((\log L)^3)\) choices of the last three bins,
because a nonempty fibre has density at least \(1/p\).
Choose them **before** isolating \(V\). Write \(C_{p,V}\)
for the retained points and \(I_V=\sum_p |C_{p,V}|\).
With \(I=\sum_V V^4 I_V\), (4) gives
\[
                  I\ge E L^{1+d+s-o(1)}.                     \tag{7}
\]
There are \(O(L)\), not \(L^{o(1)}\), possible \(V\)'s.
We have not paid that factor in (7). The trivial upper on
\(I\) gives \(d+s\le b-1\).

For each fixed \(p\), the integral of
\((P_p |F|^2)^2\) dominates
\(\sum_V V^4\int (P_p{\bf1}_{C_{p,V}})^2\) by positivity.
On each retained fibre, its latter density is comparable to
\(L^{-a}\). Thus \(I L^{-a}\ll L^{1+o(1)}E\).
On the other hand \(|B_p|\asymp V L^{-d}\) on the *whole*
fibre whenever \(C_{p,V}\) meets it. For each \(p\) these
whole-fibre unions have bounded overlap in \(V\), since the
ratio bin is fixed and \(V\) runs over dyadic values. Their
measures are comparable to \(L^a|C_{p,V}|\). Therefore
\(I L^{a-4d}\ll L^{(1-\beta)b+o(1)} E\).
Together with (7) these are precisely the bounds on \(a\)
in (3). Combining them gives the lower bound on \(d\), and
compatibility with \(d+s\le b-1\) gives \(b\ge3/(3-\beta)\).

## 4. A minimum-degree core on one level

Because \(\sum_V V^4|A_V|\le E\), discard levels with
\(I_V<I|A_V|/(2E)\) at cost at most \(I/2\). Choose a
remaining level with \(V^4 I_V\gg I/L\). Its average degree
\(D_0=I_V/|A_V|\) is at least \(L^{1+d+s-o(1)}\), and
\(V^4|A_V|\gg E L^{-O(1)}\) since there are at most
\(L^{b+o(1)}\) primes. This is the level in (1).

Peel from this incidence graph both point vertices of degree
less than \(D_0/4\) and prime fibres whose remaining incidence
count falls below one quarter of their initial count. Use only
the selected \(C_{p,V}\) incidences. The first type removes
at most \(I_V/4\) incidence measure, the second also at most
\(I_V/4\), by averaging the counts on each fibre. One can
do the peeling on finite orbits of the group generated by
the \(1/p\)'s: all cut sets are measurable, and one does not
need a bound on the number of rounds. The remaining points
\(A'\) have the stated degree and fibre sizes; at least
\(I_V/2\) incidence measure remains, proving the lower bound
for \(|A'|\). This respects (2), since it only deletes points
and fibres. The bounds for \(v\) follow from the first cutoff
and \(|F|\le N\).

## 5. Distinct rational paths and the width constraint

From any point of \(A'\), take \(r\le C L/\log L\) successive
nonzero moves inside the surviving cliques, never reusing a
prime. This is possible because \(1+d+s>1\), and \(b-a>0\)
by (3). At every step there are at least
\(L^{1+d+s+b-a-o(1)}\) possible choices. A resulting endpoint
differs from the start by a rational with reduced denominator
the product \(D\) of the \(r\) chosen primes; this follows by
reduction modulo each prime. For one order of the primes, the
endpoint fixes every nonzero shift digit by CRT. Thus there
are at least
\[
                 L^{r(1+d+s+b-a-o(1))}/r!
\]
distinct endpoints. This does not assert independence of the
successive prime choices.

For the last inequality of (3), take
\(r=\lceil\log(3T)/\log Y\rceil\). Every \(D>2T\) and
\(D=T^{1+o(1)}\). There are at most
\(\binom{\#\{p\}}r\le T^{(b-1)/b+o(1)}\) possible products.
At any fixed starting angle the average of \(|F|^4\)
on the full grid of denominator \(D\) is exactly \(E\):
there is no nonzero frequency of \(|F|^4\) divisible by \(D\).
Hence that grid has at most \(D E/V^4\) points of \(A\).
Compare with the endpoint lower bound, using
\(\log(r!)=(1+o(1))r\log L\) since \(T\) is macroscopic.
This gives
\[
       (d+s+b-a)/b\le (b-1)/b+1-\chi ,
\]
as claimed. The comparison uses whole grids only for an upper
bound, not for the original source.

## 6. Why the high-support Fourier condition alone is insufficient

Every nonzero frequency in a band of size \(O(T)\) is killed by
averaging over more than \(O(L/\log L)\) distinct primes of
the band. The analogous product-space condition does not
contradict (6), even at the right alphabet sizes.

Here is a finite model, independent of the preceding proof.
Take \(m\asymp L^{3/2}/\log L\) distinct prime-size coordinates
\(p_i\asymp L^{3/2}\), \(q\asymp\sqrt L\) prime, and assign
\(t_i\in\mathbb F_q\) with each value used at most
\(k=\lceil m/q\rceil\) times. On each \(\mathbb Z/p_i\)
choose a map \(c_i\) to \(\mathbb F_q\) with fibre sizes
differing by at most one. Put
\[
  \phi_{i,a}=e((t_i+a)c_i/q),\quad b_{i,a}=\mathbb E\phi_{i,a},
 \qquad
  g_{i,a}=\begin{cases}1 &t_i+a=0,\\
                  \phi_{i,a}-b_{i,a}&t_i+a\ne0.\end{cases}
\]
With independent uniform coordinates define
\(G_*=\sum_{a\in\mathbb F_q}\prod_i g_{i,a}\).
Averaging in any \(k+1\) coordinates kills \(G_*\) identically.
Averaging in coordinate \(i\) retains just the \(a=-t_i\)
term, whose \(4/3\) norm is \(1+o(1)\). Indeed
\(|b_{i,a}|\le q/p_i\) at nontrivial frequencies, and the
Taylor expansion of \(|\phi-b|^{4/3}\) gives expectation
\(1+O(|b|^2)\), with \(\sum_i(q/p_i)^2=o(1)\).

Before centering the factors the sum is a unit phase times
\(q\,{\bf1}_{\sum c_i=0}\), so its \(4/3\) norm is
\(O(q^{1/4})\) by conditioning on one coordinate. The
centering error in \(L^2\) for each product is at most
\((\sum_{i:t_i+a\ne0}|b_{i,a}|^2)^{1/2}\) by orthogonality
of the product expansion. By Cauchy over \(a\) and finite
Parseval on each balanced map, the total norm error is
\[
       O\big((q\sum_i q^2/p_i^2)^{1/2}\big)=o(1).
\]
Thus the ratio of the averaged \(4/3\) projection norm to the
original norm can be \(\gg q^{-1/4}=(k/m)^{1/4+o(1)}\).
At \(b=3/2\) a power bound with exponent \(>7/16\) in \(k/m\)
would beat the limiting (6), but cannot be obtained from just
the vanishing of these higher projections. This model does
not impose short ordinary frequency representatives or the
actual cubic relation.

The missing step is to exclude the **same real cliques and
same dilated cofactor values** of (1)–(3), or to bypass this
criterion. The current energy upper bound does not follow.

[Finite replay](../experiments/polylog_friable_prime_fibre_core.py)
checks the projection identities, dyadic fibre budgets, peeling,
rational path counts, full-grid orthogonality and a finite
unequal-alphabet model.
