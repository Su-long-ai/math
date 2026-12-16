# Genuine short-pair gcd for the one-prime mixed receiver

2026-12-16 UTC. Proved parts of an exact comparison norm, not an upper on
the full additive energy. Start with the [one-prime increment](polylog-friable-energy-one-prime-increment.md#9-finite-exact-fixture-on-real-smooth-stocks).
All differences below are actual signed integer differences.

## 1. Primitive short-pair slices have a same-cutoff donor

At height \(T\), put \(A=\mathcal S_{<p}(T)\),
\(B=\mathcal S_{<p}(T/p)\), and let \(r_A\) be the ordered
difference multiplicity. The exact two-by-two count in the centered
cubic estimate is
\[
 D_p=\sum_j r_A(pj)r_B(j).
\]
The \(j=0\) term is \(|A||B|\). For the exact gcd \(g\) of the two
short roots put
\[
 s_g(j)=\#\{(u,v)\in\mathcal S_{<p}(T/(pg))^2:
                  (u,v)=1,\ u-v=j\},\quad
 D_{p,g}=\sum_{j\ne0}r_A(pg j)s_g(j),\quad
 G^*_{pg}=\sum_{j\ne0}r_A(pg j)^2.
\]
Then \(D_p-|A||B|=\sum_g D_{p,g}\), exactly. Crucially
\(\sum_{j\ne0}s_g(j)^2\) consists of genuinely primitive
four-root words: either one of its two pairs already has gcd one.
Expand each of these words by every actual \(<p\)-smooth integer
\(m\le pg\). The lifted word has common gcd exactly \(m\),
so these copies enter the same \(E_A(T)\) without overlap. Thus
\[
 D_{p,g}^2
 \le G^*_{pg}\sum_{j\ne0}s_g(j)^2
 \le \frac{G^*_{pg} E_A(T)}{\Psi(pg,<p)}.                    \tag{1}
\]
This is not the earlier, generally false replacement of an
unrestricted short fourth moment by a primitive one. Here
primitivity is imposed on the actual comparison pair before
squaring. For a dyadic restriction the upper \(E_A(T)\) in the donor
argument is the full prefix, unless one supplies a separate
height-safe donor.

In particular \(\Psi(p,<p)=p-1\). Uniformly \(g\le p\) one
has \(\Psi(pg,<p)\gg pg\): subtract all multiples of primes
in \([p,p^2]\), whose reciprocal sum is \(\log 2+o(1)<1\).
For \(G\le P/2\) and \(p\asymp P\) this gives
\[
  D_{p,\le G}\ll \sqrt{G}\sqrt{G_p^* E_A(T)/P}.
\]
Let \(L=\log X\), \(T\le X\), \(M\ll P/\log P\) bank size, and
use a **common** reference \(E_{\rm ref}\) dominating the full
frozen-stock energy at that height. Then
\(\sum_p G_p^*\le O(L/\log P)E_{\rm ref}\) by the true
prime divisor count on each nonzero gap. The contribution of
this sector to the centered square-root budget is therefore
\[
 \sum_{p\asymp P}\sqrt{D_{p,\le G}/E_{\rm ref}}
 \ll \frac{P^{1/2}(G L)^{1/4}}{\log P}.                      \tag{2}
\]
At \(P=(\log X)^{3/2}\), this is \(o(L)\) for
\(G\le(\log L)^{4-\epsilon}\). For \(g=1\) it is \(O(L/\log L)\),
and smaller dyadic \(P\) are geometric. This is a paid piece of
the comparison budget, not a count of a subset of cubic words.
In a varying cutoff argument it does not, by itself, bound the
sum after dividing each term by its own earlier cutoff energy.

A further small-prime sector is paid without restricting the
total size of its tiny-prime part. Suppose \(p\ge L^{b_0}\) for
a fixed \(b_0>1\), and choose \(0<\gamma<\min(1/2,1-1/b_0)\).
For \(1\le g\le T\) one has
\[
                  \Psi(pg,<p)\gg p\,g^\gamma.              \tag{3}
\]
For \(g\le p\) use the preceding reciprocal-prime bound. For
\(g>p\), independently choose \(m\le p/2\) and a product of
\(k=\lfloor\log g/\log p\rfloor\) distinct primes in \((p/2,p)\).
This gives distinct old-smooth numbers at most \(pg\) since
the two factor palettes are disjoint. There are
\(M_0\gg p/\log p\) candidate primes and
\(\binom{M_0}{k}\ge(M_0/k)^k\).
If \(k\le p^\zeta\) for fixed small \(\zeta>0\) with
\((1-\zeta)/2>\gamma\), use \(k/(k+1)\ge1/2\).
Otherwise \(k/(k+1)=1-o(1)\) and
\(k\ll L/\log p\) give exponent \(1-1/b_0-o(1)>\gamma\).
This proves (3) uniformly in the active height.

Take \(w=\log\log L\). For \(w\)-smooth \(g\), the sum of
\(g^{-\gamma/2}\) is at most
\(\exp(O(w^{1-\gamma/2}))=(\log L)^{o(1)}\).
Together with (1), the square-root bank cost is therefore
\(O(L(\log L)^{-1+o(1)})\) at the endpoint even for arbitrary
powers of these tiny primes in \(g\). More generally write
\(g=g_0g_1\) with \(g_0\) its actual \(w\)-rough part and
\(g_1\) its \(w\)-smooth part. If \(g_0\le G\le(\log L)^{4-\epsilon}\)
and \(g\le p\), the previous sum of reciprocal square roots costs
at most \(O(\sqrt G)(\log L)^{o(1)}\).
For \(g>p\), \(g_1>p/G\). Using (3), the Euler tail for
\(g_1^{-\gamma/2}\) obtains an additional
\((p/G)^{-\gamma/4}\) by applying the convergent finite-prime
Euler sum at exponent \(\gamma/4\). This exceeds the cost
from the \(G\)-bounded \(g_0\). Thus this enlarged sector is
also paid in (2) with the harmless \((\log L)^{o(1)}\) factor.
It does not cover common gcds with many genuine non-tiny primes.

## 2. Two-donor comparison retains a same-gap shared-prime fraction

For \(p\asymp P\), choose a set \(Q_p\subset[p/2,p)\) of
\(m_p\gg L/\log P\) actual old primes. In \(D_p^{*}=D_p-|A||B|\)
scale each actual short pair at gap \(h/p\) by each \(q\in Q_p\)
with \(q\nmid h\). The donors are still old roots at height
\(T\); the omitted \(q\)'s are at most \(K=O(L/\log P)\)
per word. For a donor pair at actual gap \(v=q h/p\), with
common gcd \(d\), the preimage satisfies \(q\mid d,\ q\parallel v\),
and the prior long gap is \(p v/q\). Excess donor roots outside
the inverse height can be included only for this upper.

Condense a donor gap row uniformly over its \(r_A(v)\) pairs.
Cauchy over rows gives
\[
 (m_p-K)^2(D_p^*)^2
 \le E_A(T)\sum_{v\ne0:r_A(v)>0}
       \mathbb E_{(x,x'):\,x-x'=v}
       \left(\sum_{\substack{q\in Q_p:\\q\mid(x,x'),\ q\parallel v}}
                         r_A(pv/q)\right)^2 .             \tag{4}
\]
The same statement holds on any fixed class of long pairs
by replacing their \(r_A(pv/q)\) by that class count (the
donor row and its energy stay unfiltered).
The equal-\(q\) comparison is bounded by \(m_p G_p^*\).
For distinct \(q_1,q_2\) with \(v=q_1q_2 t\), its exact summand is
\[
 r_A(p q_1 t)\,r_A(p q_2 t)
           \frac{r_{\mathcal S_{<p}(T/(q_1q_2))}(t)}
                {r_A(q_1q_2 t)},                         \tag{5}
\]
with \(t\ne0,\ q_1q_2\) coprime to \(t\) and nonzero denominator.
The fraction is between 0 and 1. It is exactly the proportion
of actual donor pairs on this very gap sharing both primes,
not the probability of an unrelated root residing in a
projected class. This both gives a real point of leverage
and explains why deleting the fraction and paying a divisor
cap loses the original gain.

There is also a proved clean sector of (5) even after discarding
that fraction. Keep only long comparison pairs whose gcd
contains **no** member of \(Q_p\). To count their two long
pairs at gaps \(p q_1t,p q_2t\), multiply by \(q_2,q_1\),
respectively. They now have the same gap \(p q_1q_2t\);
their new gcds have precisely one prime from \(Q_p\) each,
so for fixed \(p\) both true labels are reconstructible.
The destination is an ordinary old/full-stock four-root
word at height at most \(2PT\). Given the destination,
\(p\) is one of at most \(O(L/\log P)\) actual prime divisors
of its nonzero gap. Thus the raw clean cross sum over
\(p,q_1,q_2,t\) is at most \(K E_{\rm full}(2PT)\).
On a common reference satisfying the additional height bound
\(E_{\rm full}(2PT)\ll P^\beta E_{\rm ref}\), for a bank of
\(M\) insertion primes and \(m_p\asymp m\) this gives
\[
 \sum_p D_{p,\rm clean}^*/E_{\rm ref}
 \ll \sqrt{M K/m}+\sqrt{M K P^\beta}/m .
\]
With \(m\asymp M\asymp P/\log P\) the distinct-donor term
is \(L^{5/16+o(1)}\) at the limiting \(P=L^{3/2},\beta=3/4\).
It still has fixed room with \(m\asymp P^{.9}\)
(and the separate diagonal bound then becomes larger; only
the full-size donor bank here pays both without additional work).
No same-height or bidirectional envelope is silently assumed.

The obstacle is the actual shared-prime contamination of a long
pair in (5). Inserting a donor into either output changes its
gcd exactly, but when that gcd already contains several
candidate donor primes the label is no longer unique. Controlling
the simultaneous numerator/denominator and this true label
overlap is a plausible next arithmetic test. Suppression in an
independent marginal, or using only the typical number of
prime factors of a random integer, does not establish it.

## 3. Exact finite experiments

* [18 cutoff/full and dyadic cases and 54 q-conditionals](https://github.com/Su-long-ai/math/actions/runs/49701457561/job/153099556079)
  at development commit [f536b864](https://github.com/Su-long-ai/math/commit/f536b864aa3365ee7f88882121820e73e15eb510)
  check the centered \(2+2\) estimate with exact integer ledgers.
  The conditioned \(q\)-divisibility fraction of the short root
  divided by its unweighted short fraction was \(0.909\)--\(0.970\)
  on full prefixes, but \(0.918\)--\(1.022\) on actual dyads.
  Thus even the finite undershoot is not an invariant of the window.
* [Exact gcd-partition and donor replay](https://github.com/Su-long-ai/math/actions/runs/49702537130/job/153103128492)
  at development commit [944163d4](https://github.com/Su-long-ai/math/commit/944163d455c799de13d768d6cf593e1c64e48c71)
  independently reconstructs \(s_g\) from each shortened original
  root stock, sums the exact off-diagonal \(D_{p,g}\), and verifies
  both inequalities in (1) with integer arithmetic. It uses the
  full-prefix energy for the dyadic donor. At \(T=131072,p=37\),
  \(g=1\) carries 17.64% (full) or 10.30% (dyadic) of real
  off-diagonal mass; \(g\le16\) carries 70.07% or 57.68%.
  The \(g>256\) tails are 1.39% or 2.82%, respectively.
  All are finite diagnostics, not an inference about asymptotic
  capture or the remaining relative aggregate.


## 4. Prime-local own-mark sectors of the two-donor comparison

If the long pair at \(p q_1t\) shares its own mark \(q_1\),
write its count \(U=r_{A/q_1}(pt)\) exactly. Put
\(R=r_A(pq_2t)\), \(J=r_{A/(q_1q_2)}(t)\), and \(d=r_A(q_1q_2t)\);
the comparison is \(URJ/d\).
* If \(R/d\le\Lambda\), multiply the \(U\)-pair by \(q_1\),
  and the \(J\)-pair by \(p q_1\). Both are actual pairs
  at gap \(p q_1t\) at height at most \(2T\). The unique
  largest prime appearing in the new four roots is \(p\).
  The label \(q_1\) is an actual common divisor of the
  four roots, and \(q_2\) can be omitted at a cost of at
  most \(M\). For common height envelopes this comparison
  sum costs at most
  \(\Lambda M\sum_{q_1}E_{\rm full}(2T/q_1)
     \ll\Lambda M^2 P^{-\beta}E_{\rm ref}\).
  This pays the sector for \(\Lambda\le P^{5/12-\epsilon}\)
  in the limiting budget.
* If \(U/d\le\Lambda'\), keep the \(R\)-pair unchanged
  and scale the \(J\)-pair by \(p q_2\). The same physical
  height bound and recoverable largest \(p\) apply; \(q_2\)
  divides the second pair, and \(q_1\) is omitted at cost
  \(M\). For fixed \(q_2\) the true pair-divisible
  contribution is at most
  \(\sqrt{E_{\rm full}(2T)E_{\rm full}(2T/q_2)}\).
  This pays the sector for \(\Lambda'\le P^{1/24-\epsilon}\).
  When the other arm also shares its own \(q_2\), that
  divisor is common to all four and this improves to the
  same \(P^{5/12-\epsilon}\) threshold.
* If both arms are own-marked, their normalized old
  pairs have the **same** physical gap \(pt\). Scale both
  by \(q_1\); the label belongs to the output gcd of
  whichever normalized pair has the smaller bank gcd
  support, so there are at most \(J_0+1\) possibilities
  if that support has at most \(J_0\) primes. Omit \(q_2\)
  at cost \(M\) and count the at most \(O(L/\log P)\)
  actual gap divisors \(p\). This gives an endpoint
  square-root bank budget with \(J_0\le(\log L)^{3-\epsilon}\).
  This part does not require the favorable ratios.
  In the remaining both-own case, for the physical
  output gap \(H=pq_1t\) and fixed \(q_2\), the original
  donor denominator is \(r_A(q_2H/p)\), independent of
  the label \(q_1\). The candidate labels form an exact
  common-prime statistic of the output four-root gcd
  and an actual donor pair on that gap, rather than a
  lost independent divisor cap. The two-large-ratio,
  large shared-bank support sector is still open.

The common-sharp-height and primitive transfer issues are
separated in the [Mellin cutoff note](polylog-friable-energy-mellin-cutoff-transport.md).
