# All true nonzero cubic chords in a centred progression, and an adaptive long-band obstruction

**PROVED unconditionally.** For any fixed integral cubic and **all**
integers in the input range, the number of nonzero ordered score
differences in \(q[-U,U]\) is at most \(M^{o(1)} U^{2/3}\), with no
derivative-unit proviso. This is a count of actual pairs, not a bound
per first root. At sufficiently fine resolution it gives a
simultaneous bound for *every* strided band of a genuine, weighted
eighth-moment ledger, even if the stride itself is chosen after the
modulus. There is no assumption that the high set concentrates in
one such band. The scalar cut remains OPEN.

## 1. Centred progressions with arbitrary step

Let \(f(x)=a x^3+b x^2+c x+e\in\mathbb Z[x]\), \(a\ne0\), be fixed,
\(M\ge3,\ L=M^{o(1)}\) changing from use to use. Uniformly for
integers \(q\ge1\) and real \(U\ge1\),
\[
 \boxed{\quad
 \#\{x,y\in[-M,M]\cap\mathbb Z:
       0\ne f(x)-f(y)\in q\mathbb Z,\ |f(x)-f(y)|\le qU\}
       \ \le\ L U^{2/3}.\quad}                                                \tag{1}
\]
For \(f(x)=x^3,\ q=m^3\), taking distinct \(x,y\) among the positive
multiples \(m,2m,\ldots,\lfloor U^{1/3}\rfloor m\) up to \(M\) shows
the exponent is sharp when the whole example fits. The progression
in (1) is **centred at zero**; a translation cannot be passed through
the following factorization.

It suffices to take \(q\ll_f M^3\) since otherwise there is no pair.
Set
\[
 h=x-y,\qquad H= a(x^2+xy+y^2)+b(x+y)+c,\qquad
                   f(x)-f(y)=hH.
\]
In a dyadic shell \(R\le\max(|x|,|y|)<2R\) outside a fixed compact
region, \(|H|\asymp_f R^2\) by definiteness of the leading form.
All smaller shells together cost \(O_f(1)\) pairs. Split \(q=q_1 q_2\)
with \(q_1\mid h,\ q_2\mid H\), e.g. \(q_1=(q,|h|)\); there are at
most \(L\) splits, not necessarily coprime. Count in each split in
two ways.

1. There are \(O_f(R^2/q_2)\) possible nonzero values of \(H\),
   each with at most \(L\) representations. Indeed
   \[
     (3ax+b)^2+(3ax+b)(3ay+b)+(3ay+b)^2
                           =9aH-9ac+3b^2
   \]
   is an Eisenstein norm. A positive integer \(v\) has at most
   \(6\tau(v)^2\) representations: the norm ring
   \(\mathbb Z[\omega]\), \(\omega^2+\omega+1=0\), is Euclidean
   by nearest-coordinate rounding (norm of the error at most
   \(3/4\)). Each element of norm \(v\) divides \(v\) in the ring;
   counting the at most two prime factors over each rational
   prime and the six units gives the stated bound, also at a
   ramified prime since \(2j+1\le(j+1)^2\). Zero has one representation.
2. There are \(O_f(q_2 U/R^2)\) choices for the **nonzero** multiple
   \(h\) of \(q_1\). For each, \(H(x,x-h)\equiv0\bmod q_2\) is a
   quadratic congruence in \(x\) with fixed leading coefficient
   \(3a\). Its solutions are contained in at most \(L\) classes of
   a common step \(\gg_f\sqrt{q_2}\). For a prime power \(\ell^j\)
   dividing \(q_2\) exactly, set
   \(v=\lceil (j-v_\ell(3a))_+/2\rceil\). Three solutions distinct
   modulo \(\ell^v\) would, by quadratic Lagrange interpolation,
   give the leading coefficient valuation at least
   \(j-2(v-1)>v_\ell(3a)\) when \(v>0\). For \(v=0\) no condition
   is needed. Combine over the primes by CRT. Thus each \(h\)
   costs at most \(L(1+R/\sqrt{q_2})\) true roots.

Put \(t=R/\sqrt{q_2}\), which is \(\gg_f1\) on every nonempty
shell and split. The smaller of the two counts is at most
\(L\min(t^2,U/t)\le L U^{2/3}\). This proves (1) on summing.
In particular this argument does not assume the individual
quadratic residues are nonsingular, nor that the roots are positive.

## 2. A long bank with a completely adaptive real stride

Take any \(A\subset[-M,M]\cap\mathbb Z,\ |A|=n\), and put
\[
   F_w(v)=\sum_{x\in A}w_x e(v f(x)),\qquad |w_x|\le1,\qquad
   B=\max_{x,y\in A}|f(x)-f(y)|.
\]
When \(B=0\) the estimates below are trivial since \(n\le3\).
For a real stride \(\eta\) write
\(\lambda=\min_{1\le b\le B}\|b\eta\|\), distance to the nearest
integer. For every integer \(K>2B,\ \lambda>0\) we have
\[
 \boxed{\quad \sup_{\theta,w}
     \frac1K\sum_{j=0}^{K-1}|F_w(\theta+j\eta)|^2
      \ \le\ L\big(n+(K\lambda)^{-2/3}\big).\quad}                            \tag{2}
\]
The coefficients are fixed across the \(K\) positions but may be
selected after the bank, stride and centre. In particular for
\(\eta=d/D\) with order \(D/(d,D)>B\), the right side is at most
\[
               L\left(n+\left(\frac{D}{K(d,D)}\right)^{2/3}\right).         \tag{3}
\]
There is no typical-prime condition. This is different from
selecting a stride from a prescribed list with a single exceptional
set of primes. It pays for this freedom by requiring a long bank.

To prove (2) divide the circle into \(K\) equal half-open intervals
and put \(m_i=\#\{x\in A:\eta f(x)\bmod1\) lies in interval \(i\}\).
A standard positive majorant gives the upper bound \(O(\sum_i m_i^2)\)
for the left side: replace the sum by twice the triangularly
weighted sum over \(|j|<2K\). After division by \(K\) the resulting
kernel is \(O((1+K\|\cdot\|)^{-2})\) by the geometric progression
formula. Use \(\sum_i m_i m_{i+l}\le\sum_i m_i^2\) for every circular
offset \(l\) and sum this kernel bound. The argument allows arbitrary
phases on the true roots.

Pairs in the same interval have \(\|\eta\Delta\|\le1/K\) for
\(\Delta=f(x)-f(y)\). Equal-score pairs cost at most \(3n\).
For each of the remaining pairs write
\(|\eta\Delta-m_\Delta|\le1/K\), \(m_\Delta\in\mathbb Z\).
For any two such pairs
\[
              |m_\Delta\Delta'-m_{\Delta'}\Delta|\le2B/K<1 .
\]
Consequently the ratios \(m_\Delta/\Delta\) agree **exactly**.
If any such pair exists, write that common rational as \(u/q\)
in lowest terms. All the gaps are multiples of \(q\le B\), and
\[
          0<|\Delta|/q \le (K|q\eta-u|)^{-1}\le(K\lambda)^{-1}.
\]
Apply (1). In particular there is no dyadic-tail loss in passing
from the common exact relation to the actual Gram upper.

## 3. The true weighted bank at arbitrary fixed excess

Let \(M\le n^{C_*}\) and \(T=\int_{\mathbb T}|F_1|^8\ge n^{5+\delta}\)
for some fixed \(\delta>0\). Take \(C_0\asymp n^8/T\) an integer and
\(D=P C_0\), with \(P\) an arbitrary positive integer chosen large
enough that \(P>2B\); one can for instance take a power of a
previously selected native prime. Write
\[
 G(v)=\prod_{l=1}^{8} F_{w_l}(v+d_l)
\]
with any factors optionally conjugated. Every weight system and
every \(d_l\in\mathbb T\) may be chosen after the grid, subject only
to being common across its teeth. For any \(K\ge P\), and **any**
\(d\bmod D\) of additive order at least \(K\), let \(J\) be any
\(K\) consecutive positions of the stride-\(d\) progression modulo
\(D\). Then
\[
 \boxed{\quad
 \frac1D\sum_{a\in J}|G(\theta+a/D)|
   \ \le\ L T\left(\frac{K/P}{n}+
                (K/P)^{1/3}\frac{C_0^{2/3}}{n^2}\right).
 \quad}                                                                      \tag{4}
\]
Indeed bound six factors by \(n\), apply Cauchy to the remaining
two and use (3). For \(P\le K\le Pn^\kappa\) the right side is
power-smaller than \(T\) for **any**
\(\kappa<\min(1,2\delta)\). This is a uniform bound on actual
eighth weight in the band, not just a count at some post-selected
amplitude. The long progression need not be consecutive in the
ordinary ordering. It must have distinct teeth. Positivity is
necessary only for the following lower transfers, not for (4).

## 4. Dense actual lower digits and simultaneous delocalization, with weights

Here one can keep the original balanced prime \(p\asymp n\).
Take \(Q_*\asymp n^8/(Tp)\), \(Q\) a prime in its dyad and
\(C_0=pQ\). Choose the scale of the \(Q\)-dyad, if comparable to
\(p\), so that its primes can be chosen distinct from the first
bank; individual coincidences may also just be discarded.
For almost all such \(p\), almost all such \(Q\) work **uniformly**
in all the following subsequent choices:
\[
       \sum_{a\bmod C_0}\frac{|F_w(v+a/C_0)|^8}{C_0}
                            \le L T\qquad(\forall v,\ \forall |w|\le1).
                                                                            \tag{5}
\]
In fact the left side is at most the number of eight-root
congruences modulo \(C_0\) by the orthogonality of the full grid
and the triangle inequality. True equalities cost \(T\).
Each nonzero true gap has at most \(L\) prime divisors, so the
mean remaining cost over the two banks is at most
\(L n^8/(pQ)\ll LT\). Here \(p,Q\) are each of fixed positive
polynomial size since \(T\le n^4 T_4\le Ln^6\), the last estimate
by factoring nonzero score differences and counting score-zero
pairs separately. If the \(Q\)-dyad depends on \(p\), fix a common
dyad comparable to \(n^7/T\) instead. Apply Markov twice. The
same proof works at any two such polynomial scales of product
\(\asymp n^8/T\). For a **single** prescribed \(p\), (5) also
holds on typical \(Q\) if the number of congruences at that
\(p\) is \(\le Ln^8/p\), by the same second divisor average.

Let \(G\ge0\) be such a product with \(\int G\ge T/L\), in
particular
\[
      G(v)=|F_1(v)|^4|F_1(v+d_0)|^4,\qquad H(d_0)\ge T/L .
\]
The actual real displacement \(d_0\) can be chosen after both primes.
For any integer \(P>8\max_{x\in A}|f(x)|\), the \(D=P C_0\) grid
average of \(G\) at **every** centre equals its integral by exact
orthogonality. This uses only the bandwidth of the original
polynomial, not a small-doubling model. For each bottom label
\(b\bmod P\), the average over the \(C_0\) teeth \(a=b+Pj\) is at
most \(LT\) by (5) and Hölder. Consequently at least \(P/L\)
different bottom labels have average \(\ge T/L\), with changing
subpower constants.

At a cost of a negligible part of the full integral the slot
amplitudes in the displayed example can both be required to be
at least \((T/(Ln^2))^{1/4}\). Indeed the average fourth power on
the full grid is the true fourth moment, at most \(Ln^2\), and
one can choose the threshold loss sufficiently large. The same
lower-label conclusion holds after this trimming. But by (4)
**no** union of subpower many bands of length at most
\(P n^\kappa\), even of different adaptively selected nonrepeating
strides and arbitrary starting points, carries a substantial
fraction of that weight. For lengths below \(P\), either extend a
band to \(P\) if its order permits or restrict the assertion to
strides of order at least \(P\). Thus the assertion is for
bands with step order at least the larger of \(P\) and their
length. Neither a count of distinct labels alone nor the existence
of individual high points is substituted for this weighted statement.

**Boundary and next test.** This is an unconditional delocalization
receiver with an arbitrarily large fine grid. It is not a theorem
about a band of length \(K\ll B\) with freely chosen stride: the
integer determinant in §2 no longer has to vanish. It does not rule
out a high set distributed over power-many bands in a
higher-dimensional progression. A next test is whether the same
two-count estimate in §1 holds for an actual rank-two centred
chord progression with its volume in place of \(U\), at least
when one axis comes from a genuine real/congruence chart.

The [regression](../experiments/original_long_adaptive_band.py)
checks the shell counts on literal integer chords, a sharp
multiple-cube family, rational ratio recovery over all invertible
strides of a finite bank, the original fifth-scale moments, and
the weighted true-grid identity. It is not an asymptotic proof.
