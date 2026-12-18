# A frozen Mellin comparison with the squarefree stock

18 December 2026 UTC. **A full-stock reduction to a squarefree
stock, not the S01 energy bound.** The random order below opens
higher prime powers, not the primes themselves. Every prime in
the frozen palette is always allowed to occur to exponent one.

Fix \(V\), \(L=\log V\), \(2/3<\lambda<3/4\), and a genuine
palette \(B\subseteq\{p:p\le y\}\), with
\(y\le C L^{3/2}\) for fixed \(C\). For \(T\subseteq B\), put
\[
 A_T(H)=\{n\le H:n\text{ is supported on }B,\ v_p(n)\le1
                         \text{ for }p\in B\setminus T\}.
\]
Thus \(T\) indexes the primes allowed to have higher powers.
Use the true angular sum \(F_{T,H}\) of this stock and its
Mellin measure and energy
\[
 d\mathfrak m=H^{-\lambda}\frac{dH}{H}\,d\theta,\qquad
 M_T=\int_1^V\int_0^1 |F_{T,H}(\theta)|^4\,d\mathfrak m.
\]
Write \(M_{\rm sf}=M_{\varnothing}\), \(M_{\rm all}=M_B\).
For \(\kappa_{\rm sq}=11/8-3\lambda/4\), the uniform comparison
\[
 M_{\rm sf}\le M_{\rm all}
     \le \exp\!\left(O_{\lambda,C}\!\left(
                  \frac{L^{\kappa_{\rm sq}}}{\log L}\right)\right)M_{\rm sf}
                                                                    \tag{1}
\]
holds for all large \(V\). As \(\lambda\) tends to \(3/4\), this
exponent tends to \(13/16\). No pointwise supremum comparison
is claimed.

## 1. The actual increment for one square permission

Let \(p\in B\setminus T\). On opening its higher powers the stock
adds disjoint columns \(p^j A_{T,p=0}(H/p^j)\), \(j\ge2\), where
\(A_{T,p=0}\) is the old stock with \(p\) absent from its actual
factorisations. It is a subset of the old stock at the new
true height, irrespective of whether the old stock also
contains numbers with one \(p\). Let \(B_{p,j}\) be this column's
angular sum. The integer dilation \(p^j\theta\), actual height
change, and positive energy comparison give
\[
           \|B_{p,j}\|_{L^4(d\mathfrak m)}
                     \le p^{-\lambda j/4} M_T^{1/4}.             \tag{2}
\]
The column is empty for \(H<p^j\); the transformed energy
integral ends at \(V/p^j\). This is a comparison of positive
energies, not of pointwise Fourier magnitudes.

Expand the actual positive four-word count. Terms with at
least two new columns, or with exactly one new column of
valuation \(j\ge3\), contribute a total relative to \(M_T\) of
\[
                  O_\lambda(p^{-\lambda}+p^{-3\lambda/4}).
                                                                    \tag{3}
\]
This follows by fourfold Hölder on the literal slot sums and
(2), summing the geometric \(j\)-costs. Valuations in other
old slots may be \(0\) or \(1\) at \(p\); none are discarded or
identified with a second new column.

One orientation of the remaining term, exactly one new
valuation-two slot, pairs \(B_{p,2}\) against the true old
cubic \(G_T(H,\theta)=|F_{T,H}(\theta)|^2F_{T,H}(\theta)\).
The marked frequencies are actual **positive** multiples
\(p^2 u\). Consequently the test \(\overline{B_{p,2}}\) sees
precisely the projection \(\mathcal P_{p^2}^{\circ}G_T\)
onto the nonzero multiples of \(p^2\); its zero mode pairs
to zero. Extra multiples whose quotients are not actual
\(p\)-free smooth integers do not match the marked sum.
The four orientations cost a constant. Each such pairing
is at most
\[
              p^{-\lambda/2}M_T^{1/4}
                         \|\mathcal P_{p^2}^{\circ}G_T\|_{4/3}.
                                                                    \tag{4}
\]

## 2. Average at fixed old stock before opening a permission

Fix one prime band \(J\subseteq[P,2P]\cap B\), and for a
realized old \(T\) use its actual unopened menu \(J'=J\setminus T\).
Write \(m=|J'|\); the case \(m=0\) contributes zero. Take
normalized counting measure in \(p\in J'\). As in the
[random prime order argument](polylog-friable-energy-private-mellin-random-order.md),
the operator \(G\mapsto(\mathcal P_{p^2}^{\circ}G)_{p\in J'}\)
has joint \(L^1\) norm at most two, since each projection is a
rotation average minus the constant mode. For interpolation
first compose with a smooth Fourier cutoff equal to one on
\(|h|\le3V\) and vanishing past \(7V\), of bounded \(L^1\)
operator norm (a de la Vallée Poussin kernel suffices). This
does not change \(G_T\). The joint \(L^2\) norm is at most
\(O((D/m)^{1/2})\), where \(D\ll L/\log P\) bounds the number
of distinct \(p\in J'\) for which \(p^2\) divides a literal
nonzero \(h\) in this support. This is just Parseval and
\(\prod_{p^2\mid h}p^2\mid |h|\) for those distinct primes.
There is no smoothness assumption on the cubic score \(h\).

Interpolation gives the \(L^{4/3}\) family bound
\(O((D/m)^{1/4})\). The old cubic has
\(\|G_T\|_{4/3}=M_T^{3/4}\). Since (2) is uniform over the
receiving menu, Hölder over \(p\) in (4) bounds the sum of
its relative increments by
\[
                         O_\lambda(P^{-\lambda/2}D^{1/4}m^{3/4}).
                                                                    \tag{5}
\]
At this point every term used the **same actual old stock**.
The stock may contain \(p\) once, and the projection was not
a sharp Fourier cutoff to smooth quotients.

Give the permissions independent uniform arrival times in
\([0,1]\). Conditional on \(p\)'s arrival at \(t\), its previous
permission set has the law of the Bernoulli-\(t\) set of
permissions conditioned on \(p\) not yet being opened. Thus
the band expectation integrates (5) with the factor \(1/(1-t)\).
For \(N=|J|\), Jensen gives
\(\mathbb E[m^{3/4}]\le N^{3/4}(1-t)^{3/4}\); the remaining
\((1-t)^{-1/4}\) is integrable. With \(N\ll P/\log P\) this gives
\[
                 O_\lambda\!\left(
                     \frac{L^{1/4}P^{3/4-\lambda/2}}{\log P}\right)
\]
for the band. The normalization by \(M_T\) is made for each
realized permission set before expectation; no independence
of \(M_T\) from the set is used.

The initial and terminal energies are independent of the order.
Each positive increment \(\Delta\) contributes at most
\(\Delta/M_T\) to the logarithmic growth. The dyadic band sum
is dominated by the top scale, since \(3/4-\lambda/2>0\).
The other terms (3) sum to \(O_{\lambda,C}(L^{\frac32(1-3\lambda/4)})\)
even using all integers in place of primes, strictly smaller
than the exponent in (1). Taking expectations proves (1).

## 3. The remaining squarefree cross-coprime problem

The [cross-coprime comparison](polylog-friable-energy-cross-coprime-reduction.md#4-sharper-relative-loss-by-retaining-the-short-gap-divisors)
applies without changing the frozen squarefree restriction.
Every actual division by \(g,r,s\) in that proof preserves
squarefreeness. Subsequent positive enlargements can all
use the whole **squarefree** stock at the actual short height
with the same palette; the larger smooth Euler menus are
used only as upper bounds on weights. Keep the nonzero
difference and cross-shore coprimality in the resulting
Mellin count \(M_{\perp,\rm sf}\).

In particular any fixed \(\mu>(6-3\lambda)/5\), \(\mu<1\),
and \(c>0\) with a genuine contraction
\[
                   M_{\perp,\rm sf}
                        \le \exp(-c L^\mu)M_{\rm sf}
\]
would still suffice: first absorb it in the squarefree
comparison and then use (1). Alternatively, since
\((6-3\lambda)/5<\kappa_{\rm sq}\), the two comparisons give
\[
 M_{\rm all}
      \le \exp\!\left(O_{\lambda,C}\!\left(
                            L^{\kappa_{\rm sq}}/\log L\right)\right)
                   M_{\perp,\rm sf}+\exp(O(L^{\kappa_d}))
\]
for any fixed \(\kappa_d>\tfrac32(1-\lambda/2)\), \(\kappa_d<1\),
with constants also allowed to depend on \(\kappa_d\). Thus a
contraction \(\exp(-cL^{\kappa_{\rm sq}})\) relative to the full
\(M_{\rm all}\) would be sufficient as well. Neither contraction
is obtained here. This reduction does not treat the remaining
arithmetic of the squarefree cross-coprime words.

## 4. Remove the low primes and compare within the remaining stock

Fix \(1<b<3/(3-\lambda)\), and keep only the prime bank
\(B_{\rm r}=B\cap[L^b,\infty)\) in the squarefree stock. Denote
its Mellin norm by \(M_{\rm r}\), and its strict cross-coprime
norm by \(M_{\perp,\rm r}\), with exactly this palette and
squarefree cutoff at every height. Then
\[
 M_{\rm r}\le M_{\rm sf}\le
        \exp\!\left(O_{\lambda,b,C}\!\left(
               \frac{L^{\kappa_{\rm low}}}{\log L}\right)\right)M_{\rm r},
 \qquad \kappa_{\rm low}=\frac{1+b(3-\lambda)}4<1.                \tag{6}
\]
This comparison removes the low-prime bank entirely rather
than restricting words with a large part supported on that bank.

Start with all the genuinely retained primes and randomize
the order of adding **only** the missing primes \(p<L^b\);
all exponents remain at most one. At each arrival the new
column is exactly \(p\) times the actual old stock at \(H/p\):
the incoming \(p\) was absent, and both stocks are squarefree.
Its weighted \(L^4\) bound is \(p^{-\lambda/4}M_T^{1/4}\), where
\(M_T\) now denotes the squarefree Mellin energy on the current
palette, including the fixed initial bank. Terms with two
or more new slots again use positive physical Hölder and cost
\(O(p^{-\lambda/2})\) relative to \(M_T\).

For one new slot use the literal cubic on that same old stock
and its nonzero \(p\)-divisibility projection, as in Sections
1 and 2 with \(p\) instead of \(p^2\). The marked frequencies
are positive, so the zero projection pairs to zero. Conditional
on the arrival time \(t\), the other absent low primes have
the Bernoulli law conditioned on the receiving \(p\) still
being absent. The initial bank is held fixed and is never in
the receiving menu. The same interpolation and the integrable
factor \((1-t)^{-1/4}\) therefore give a band cost
\(O_\lambda(L^{1/4}P^{(3-\lambda)/4}/\log P)\); the divisor
bound is for the literal nonzero cubic frequency. Summing
up to \(L^b\) gives the logarithm in (6), while the multi-slot
cost sums to \(O(L^{b(1-\lambda/2)})\), of strictly smaller
exponent for these parameters. The terminal energy is
deterministic, so the expectation bounds its log ratio.
Equations (1) and (6) together compare \(M_{\rm all}\) with
\(M_{\rm r}\) at subpower cost.

Inside **this already restricted stock**, there is a sharper
version of the relative comparison. For any fixed
\(\kappa_b<\nu<1\) and
\(\tfrac32(1-\lambda/2)<\kappa_d<1\), it gives
\[
 M_{\rm r}\le \exp(O(L^\nu))\,M_{\perp,\rm r}
                         +\exp(O(L^{\kappa_d})),\qquad
 \eta_b=\frac{3\lambda-1}{2b+3},\quad
 \kappa_b=1-b\eta_b.                                             \tag{7}
\]
In fact, in
[the weighted proof](polylog-friable-energy-cross-coprime-reduction.md#4-sharper-relative-loss-by-retaining-the-short-gap-divisors),
the actual divisor weights on **nonzero** \(d\) involve only
primes in \(B_{\rm r}\). For a fixed positive weight exponent
\(u\) their Euler product has log at most
\[
 O\!\left(\sum_{\substack{p\mid d\\p\ge L^b}}p^{-u}\right)
                   =O_b(L^{1-bu}/\log L).
\]
There are at most \(L/(b\log L)\) such distinct primes for
\(1\le |d|\le V\). Use this both in the outer genuine
\(h\)-divisor weight and in the true short nonzero \(sj\)
inside the high-\(rs\) tail. The two competing log exponents
at weight \(\eta\) now are \(1-b\eta\) for literal divisors
and \(\tfrac32(1-\lambda+\eta)\) for the full height Euler
sum. They agree at the displayed \(\eta_b\). In the tail the
losses are perturbed by \(b\epsilon,\tfrac32\epsilon\);
take \(\epsilon>0\) sufficiently small so they stay below
\(\nu\), and absorb the tail exactly as in the weighted proof.
The diagonal is still an additive term, handled by weighted
Rankin. All true divisions preserve the rough squarefree
stock; no new small primes are introduced in a cofactor.

As \(\lambda\uparrow3/4\) and \(b\uparrow4/3\) from the
allowed side, \(\kappa_b\) tends to \(12/17\). Hence it would
suffice to prove a contraction \(\exp(-cL^\mu)\) relative
to the **same \(M_{\rm r}\)** for its \(M_{\perp,\rm r}\),
with fixed \(c>0\), \(\kappa_b<\mu<1\). After that internal
absorption (1) and (6) cost only subpower factors. The
\(12/17\) limit is not the exponent of a direct multiplier
from the full stock: such a comparison must also pay the
separate squarefree and low-prime costs. No relative
contraction or bound at the target exponent is proved.
