# Cubic power sieves on critical balanced rank-two integer boxes: absolute obstruction and signed translation law

**Unrestricted cubic eighth moment OPEN.** This is an exact check of a different route from the [long-axis occupancy theorem](https://github.com/Su-long-ai/math/blob/75e016091b35223b8ee349522ca1eb1c1ddd1454/notes/support-fixed-rank-long-axis-cubic-occupancy.md). It concerns genuine fixed balanced integer coefficient boxes, including the critical score height, not prime-field surrogate root rows.

## 1. The literal sieve and what the standard theorems give

Let \(Q\) be the set of integer values of a proper rank-two coefficient box, \(|Q|=V\), and let \(\mathscr P\) be \(J\asymp P/\log P\) split rational primes \(p\equiv1\bmod3\) in \([P,2P]\). At each \(p\) choose one exact order-three character \(\chi_p\), extended by zero. For a nonzero integer cube \(z\) of polynomial height, \(\chi_p(z)=1\) outside \(O(1)\) bank primes, uniformly for a polynomial prime scale. Thus the critical fixed translated box is tested by the genuine nonnegative statistic
\[
 C(s)=\sum_{a\in Q}\left|J^{-1}\sum_{p\in\mathscr P}\chi_p(s+a)\right|^2
     =D(s)+A(s),
\]
\[
 D(s)=J^{-2}\sum_{p,a}|\chi_p(s+a)|^2\le V/J,\quad
 A(s)=J^{-2}\sum_{p\ne q}S_{pq}(s),\quad
 S_{pq}(s)=\sum_{a\in Q}\chi_p(s+a)\overline{\chi_q(s+a)} .            \tag{1}
\]
Every nonzero cube contributes \((1-O(J^{-1}))^2\); the zero score, if any, is handled separately.

The primary [Shao, arXiv:1206.0521v2, Thm. 1.1](https://arxiv.org/pdf/1206.0521v2#page=2) applies to a primitive character modulo \(pq\) and a GAP **proper modulo \(pq\)**, yielding \(O(\sqrt{pq}(\log(pq))^2)\), not the corresponding bound from properness only over the integers. The paper exhibits why that distinction matters. For a genuine integer GAP, there are only \(O(V)\) different coefficient-box differences, and any one nonzero difference of polynomial height has only \(O(1)\) band prime divisors; hence at most \(O(V)\) ordered pairs \(p,q\) can violate modular properness. This makes such pairs sparse with power margin if \(P\gg V^{1/2+\epsilon}\), but does not by itself bound their total contribution in an upper where a bad pair could cost \(V\). Even ignoring them, the usual estimate \(V/J+\sup|S_{pq}|\) has the square-root-of-\(V\) barrier.

The [Alsetri–Shao, arXiv:2509.07765v2, 5 January 2026, Thm. 1.1 and §5](https://arxiv.org/pdf/2509.07765v2#page=2) rank-two Burgess theorem is on **proper GAPs in a prime field**. At \(p\asymp H\) a box of \(H^2\) points cannot be proper in \(\mathbb F_p\), and the relevant \(S_{pq}\) here is a character modulo \(pq\). Even an optimistic application of classical Burgess's numerical expression to the *whole* box instead of one interval leg would have exponent
\[
  (2+\varkappa)(1-1/r)+a(r+1)/(2r^2)>1
\]
for \(V=n^{2+\varkappa},\ P=n^a,\ a\ge1,\ r\ge2\); actual row-by-row Burgess is weaker. A fixed \(2k\)-th positive moment controlled only by pointwise square-root completion pays \(V/P^k\) from the fully principal patterns and \(P^k\) from the full distinct-index patterns. Order-three cancellations do not remove those latter patterns. The tempting third harmonic is not a nonnegative majorant: if the character values \(\omega,\omega^2\) occur equally, the sum is a negative real number and its real cube is negative.

[Heath-Brown–Pierce, arXiv:1109.1455v1, Thm. 1 and Prop. 1](https://arxiv.org/pdf/1109.1455) do use products of primes and \(q\)-van der Corput. Their global theorem stipulates degree at least three and nonsingular leading form in the coefficient variables. The tested integer value here is *linear* in two variables. For a complete linear character sum in two coordinate variables, a slice transverse to the tested linear form remains free; with an additive twist parallel to that form the complete sum can have size \(p^{3/2}\), not general two-dimensional square-root \(p\). Explicitly solve for one unit-stride coordinate, sum over the free variable, and retain its factor \(p\) times the one-variable Gauss sum. Thus one cannot import their nonsingular full-dimensional cancellation or discard their dimension-two error term. These scope checks do not exclude a new signed estimate specialized to this linear surface.

## 2. Exact CRT autocorrelation and a true full-span no-go for absolute averaging

For any squarefree modulus \(m\) and primitive character \(\chi_m\), and any genuine integer box \(Q\), write
\[
 R_d=\#\{(a,b)\in Q^2:a\equiv b\bmod d\}.
\]
The exact translation variance is
\[
 {1\over m}\sum_{s\bmod m}\left|\sum_{a\in Q}\chi_m(s+a)\right|^2
     ={1\over m}\sum_{d\mid m}\mu(m/d)d R_d .                          \tag{2}
\]
Indeed the local complete autocorrelation is \(p-1\) at zero and \(-1\) off zero: in the latter case the nonzero ratio \((x+a)/(x+b)\) parametrizes all field elements except one, ignoring the denominator pole, so the complete nonprincipal character sum loses exactly the contribution at one. Multiply these factors by CRT and expand. This is independent of which nontrivial local cubic characters are chosen.

In particular take genuinely gapped proper rank-two **integer** boxes 
\[
       Q_D=\{i+Dj:0\le i,j<H\},\quad D\in[H^5,2H^5],\quad V=H^2 .
\]
Their score diameter is \(\asymp H^6\), not a short interval at the relevant critical height. Let \(\mathscr P\) be the split prime bank in \([CH,2CH]\) for a sufficiently large fixed \(C\). For a fixed \(m=pq\) in it, all failures of properness modulo \(m\) require a nonzero coefficient displacement \((u,h)\), \(|u|,|h|<H\), with \(u+Dh\equiv0\bmod m\). Here \(h\ne0\), since if \(h=0\) then \(u=0\). For each \(h\), write \(g=\gcd(h,m)\le|h|<H\). There are at most \(O(H/g)\) possible \(u\) divisible by \(g\), and at most \(g\) solutions \(D\bmod m\) for each. Thus only \(O(H^2)\) residues \(D\bmod m\) can fail, and averaging genuine integers \(D\in[H^5,2H^5]\) gives some one \(D\) for which a positive proportion (arbitrarily close to one for large \(C\)) of all prime pairs are proper. Marginally \(R_p,R_q\le VH\), because a fixed score residue permits at most one \(i\) in each \(j\)-row when \(p,q>H\). On each retained pair (2) therefore gives
\[
                  \mathbb E_{s\bmod pq}|S_{pq}(s)|^2
                      = V-R_p/q-R_q/p+V^2/(pq)\ge(1-2/C)V.
\]
Shao's valid proper bound \(O(H(\log H)^2)\) converts this to a translation mean \(\mathbb E_s |S_{pq}(s)|\gg H/(\log H)^2\). Average every retained pair over the *same* true translation interval \([H^6,2H^6]\); whole periods alone retain a fixed fraction of each bound.

We may choose the eventual shift to have **no actual cube** in its box. All treated score values are in \([H^6,4H^6]\) with \(O(H^2)\) possible raw cube roots. Each such cube can belong to at most \(V\) translated boxes as \(s\) ranges over this interval. Thus the fraction of shifts containing even one cube is \(O(H^{-2})\). The omitted contribution to the average over retained pairs is \(O(H^{-1}(\log H)^2)\) by the proper per-pair bound. Consequently for some actual cube-free translation of this genuine full-score-span proper integer GAP,
\[
          J^{-2}\sum_{\substack{p\ne q\\\text{retained proper}}}
                 |S_{pq}(s)|\gg H/(\log H)^2 .                       \tag{3}
\]
The claim concerns a deterministic fixed bank, with arbitrary choices of local cubic-character orientations. It blocks turning the standard absolute off-diagonal estimate at the critical conductor scale into a uniform power-saving cubic occupancy theorem. It is not a large-cube counterexample, and it does not assert an identical lower at every much larger prime scale.

The same construction works for a bank of squarefree products with a fixed number of prime factors, testing pairs with disjoint prime supports, total modulus \(m\asymp C^2 V\), and all primes growing. For each proper divisor \(d\mid m\),
\[
                    \mathbb E_{D\in[H^5,2H^5]} R_d\ll V+V^2/d .
\]
To see it, expand with weights \((H-|u|)(H-|h|)\). When \(h=0\), use only \(u\equiv0\bmod d\). When \(h\ne0\), the chance over \(D\bmod d\) is \(\gcd(h,d)/d\) if \(\gcd(h,d)\mid u\), zero otherwise, and there are \(O(H/\gcd(h,d))\) compatible \(u\). Integer averaging has bounded period loss uniformly. Hence the expected absolute size of all proper-divisor terms of (2) together is
\[
   \ll_k V\Bigl({1\over p_{\min}}+{V\over m}\Bigr)
\]
for a fixed factor bound \(k\), since \(d/m\le1/p_{\min}\). Also properness failure at \(m\) has probability \(O(V/m)\) by the preceding collision argument, not just a first-moment estimate on \(R_m\). Markov and averaging over the proposed conductor list give a single \(D\) with a large proportion of proper moduli and variance \(\gg V\). The same common translation argument then gives (3) for the average over this list. Fixed nonnegative smooth coefficient-box weights with a bounded mixed-derivative norm can be used as well (Shao's properly reduced subbox bounds transfer by two-coordinate partial summation): on a proper reduction the diagonal is \(\sum w^2\asymp V\) if the weight is bounded below on a fixed proportion, and the preceding divisor terms are only enlarged by fixed constants. A smooth taper supported in a fixed enlargement follows by using that larger coefficient box. Products with shared factors are not counted in this obstruction.

At a larger prime dyad \(P\) with \(H\lesssim P\) and \(P^2\ll H^5\), the same argument gives the lower \(\gg V/(P(\log P)^2)\), since the proper completion bound is \(O(P(\log P)^2)\), while the variance remains order \(V\). This is weaker for polynomial \(P/H\), and should not be reported as an all-scale square-root lower.

## 3. Signed CRT averaging works on an interval of translations, not on a chosen translation

The signed \(A(s)\) in (1) is quite different from the average of absolute values. Each \(S_{pq}\) has additive Fourier frequencies with *reduced* denominator exactly \(pq\) by primitivity. Different unordered prime pairs therefore have disjoint frequency supports. Combining the two orientations of a pair by Cauchy, Parseval for each primitive character gives over a common complete periodic group 
\[
                         \mathbb E_s |A(s)|^2
                               \ll J^{-4}\sum_{p\ne q} R_{pq}.        \tag{4}
\]
In fact a primitive Gauss transform has amplitude \(\sqrt{pq}\) on its unit frequencies, zero otherwise, so each pair's normalized \(L^2\) mass is at most \(R_{pq}\). For a proper reduction \(R_{pq}=V\), giving \(O(V/J^2)\) if all the pairs are proper. For an arbitrary original integer proper GAP of polynomial height,
\[
                     \sum_{p\ne q} R_{pq}\ll J^2V+V^2
\]
because each nonzero exact difference attaches to only \(O(1)\) bank prime pairs. Thus no geometry-of-numbers estimate for the *individual* bad pairs is needed in (4). For \(P\gg\sqrt V\) with fixed exponent margin, the same \(O(V/J^2)\) holds up to the usual harmless logarithms.

Using the standard additive large sieve instead of a full common periodic average, the actual signed statistic obeys
\[
                   \sum_{s\in I}|A(s)|^2
                     \ll (|I|+P^4)\left(V/J^2+V^2/J^4\right)         \tag{5}
\]
on any true interval of integer translations. The scale \(P^4\) is from the minimum spacing of two distinct reduced fractions with denominators \(pq,p'q'\), each \(O(P^2)\). Repeated frequencies from the two orientations were already combined. There is no claim that all attainable frequencies have larger spacing in a particular selected box.

This is a real signed cancellation statement; e.g. (5) and the elementary diagonal \(V/J\) can pay most translations of a prescribed box. It does not pay one after-the-data translation. At the full critical shift length \(|I|\asymp n^6\), \(V=n^{2+\varkappa}\) in the small-volume range, the optimal \(P\) in (5) is of order \(n^{3/2}\) up to logarithms. Then, at a putative \(n^{1-\eta}\) occupancy level (where the diagonal is negligible with margin), the exceptional set is bounded by \(n^{3+\varkappa+2\eta+o(1)}\). The diagonal check here needs \(\varkappa+\eta<1/2\) with margin. This is still too large for a true high-amplitude supplier with only \(n^{2+\varkappa-o(1)}\) actual anchors; their cardinality is not an interval span. In fact merely shortening their containing interval is not enough in this same cardinality regime. To make \(V/J\) negligible compared with \(n^{1-\eta}\) requires \(P=n^a\) with \(a>1+\varkappa+\eta\) and fixed margin. Even if the interval term in (5) is smaller, its \(P^4\) term gives exceptional-count exponent \(2a+\varkappa+2\eta\), which would need \(a<1-\eta\) to beat \(n^{2+\varkappa}\). This is a numerical limitation of this large-sieve comparison, not a lower bound on the actual number of exceptional shifts. One needs a stronger signed estimate on the true list (e.g. weighted local frequency separation), or many more actual anchors than \(V\), not merely a coarser designation of the shift set.

The unrestricted main problem and the stronger balanced-box occupancy problem are consequently not closed by these sieve identities. The new conclusions are the full-score-span barrier for absolute completion, and the exact signed averaging range that a real translation supplier would have to meet.

[Exact finite script](../experiments/support_balanced_cubic_sieve_crt_checks.js) compares the integer numerator of (2) for five cases, including a nonproper reduction and two four-factor moduli; verifies exact cancellation between three different pairs of reduced conductors; and checks a literal cube-free gapped rank-two box \(H=4,D=1087,s=4506\) whose six split-prime pair sums have squared norms \(61,36,52,81,7,39\). These are arithmetic checks, not evidence for an arbitrary pairwise distribution.

## 4. Weighted local spacing also admits a critical-span obstruction

One natural attempt to improve (5) is to keep the true Fourier coefficients of the coefficient box and use local rather than minimum spacing. If \(\mathcal I\) is the subdivision of the frequency circle into arcs of length \(1/X\), a weighted absolute local-spacing estimate involves
\[
             X\sum_{I\in\mathcal I}\Big(\sum_{\alpha\in I}|b_\alpha|\Big)^2,
 \qquad A(s)=\sum_\alpha b_\alpha e(\alpha s).
\]
The standard inequality bounding the translation-interval square norm by a constant times this expression follows by periodizing a smooth majorant of the tested integer interval with Fourier support \(O(1/X)\), then expanding and pairing adjacent frequency intervals. The question here is the size of this *upper-bound expression* on a true box, not a lower for the signed square norm it bounds.

With \(V=H^2,\ X\asymp H^6\) and \(H^{1+\epsilon}\le P\le H^{5/2-\epsilon}\), some true gapped rank-two box \(Q_D\) above, even with a cube-free high translation if desired, satisfies
\[
                     \sum_{I\in\mathcal I}
                            \Big(\sum_{\alpha\in I}|b_\alpha|\Big)^2
                     \gg P^2/H^4 .                                   \tag{6}
\]
In particular \(X\) times (6) is \(\gg P^2 V\), the \(P^4 V/J^2\) loss up to logarithms. This treats the actual coefficients of the **signed** statistic after combining the two orientations with equal reduced denominator; the absolute values are then taken inside the local spacing estimate. It is stronger than just observing that two reduced fractions can be as close as \(P^{-4}\).

Here are the details. Fix an unordered bank pair with \(m=pq\) and its primitive order-three product character \(\chi_m\). Put \(D_H(u)=\sum_{i=0}^{H-1}e(iu)\). On small positive reduced fractions \(t/m\le c/H\), for a small fixed \(c>0\), the true coefficient is
\[
 b_{t/m}={1\over J^2}\,
          {2\Re(\tau(\chi_m)\overline{\chi_m(t)})\over m}\,
          D_H(t/m)D_H(Dt/m),
\]
up to the common harmless sign convention or a unit translation factor. Both cubic characters are even, so the reversed orientation conjugates the Gauss coefficient at the same frequency. By ordinary Pólya–Vinogradov in the integer numerator interval of length \(\asymp m/H\), the three classes of \(\chi_m(t)\) among units each have \(\gg m/H\) points: use the two nontrivial powers of \(\chi_m\), both primitive, and \(P\log P=o(m/H)\). At least one of the three rotations of the Gauss phase has the absolute real part \(\gg \sqrt m\), independently of both chosen prime orientations. On that true set of numerators, \(|D_H(t/m)|\gg H\).

Pick a genuine integer \(D\in[H^5,2H^5]\). For each such unit numerator, averaging over \(D\) meets \(\|Dt/m\|\le c/H\) with probability \(\gg 1/H\), because \(D\) covers whole periods and \(m=o(H^5)\). This condition also gives \(|D_H(Dt/m)|\gg H\). Taking one \(D\) by averaging therefore gives \(\gg J^2P^2/H^2\) **different** frequencies with \(|b_{t/m}|\gg V/(P J^2)\). Their total absolute mass is \(\gg P\). Differences across unordered prime pairs cannot coincide, as these frequencies are reduced. All of them lie in only \(O(H^4)\) frequency intervals of width \(O(1/X)\): the condition \(0<t/m\le c/H\) and the second peak place them within \(O(1/(DH))\) of \(k/D\) with \(0\le k\ll D/H\). Cauchy proves (6). Translating the score box only changes each coefficient by a unit phase, so the earlier genuine cube-free shift choice applies. No modular properness is used for this spacing obstruction; the additive Fourier expansion of a primitive character summed over the actual integer box holds in all cases.

Thus a replacement for (5) on the genuine carrier cannot generally come from bounding a local density of the additive frequencies even with their correct magnitudes. It would have to exploit **signed** cancellation inside exactly these arcs or impose an additional verified physical condition.

The literal local signed problem can be written without complex rational frequency ambiguity. In the arc at \(k/D\) put \(\Delta=Dt-kpq\), with \(|\Delta|\ll pq/H\) and \(\Delta\equiv-kpq\bmod D\). Outside the finitely many large primes dividing the actual stride \(D\), primitivity makes \(\Delta\) a unit at \(pq\). The still-signed orientation, before adding its conjugate at the same frequency, has Gauss factor
\[
 { \tau_p(\chi_p)\overline{\tau_q(\chi_q)}\over pq}
   \chi_p(q)\overline{\chi_q(p)}\,
   \overline{\chi_p(\Delta)}\chi_q(\Delta)\,
   \chi_p(D)\overline{\chi_q(D)} .
\]
This follows directly by CRT in the Gauss sum and \(Dt\equiv\Delta\bmod pq\). The coefficient-box factor is the actual \(D_H(t/(pq))D_H(\Delta/(pq))\), and a fixed true translation contributes \(e(st/(pq))\). On each small arc the translation is a common phase times \(e(s\Delta/(Dpq))\), with bounded angle variation at critical score height. A theorem for an unconditional first moment of individual cubic Gauss sums is not a theorem for this pairwise, moving-numerator, same-arc congruence. The needed signed estimate on these literal lists is left open. The regression also compares this CRT factorization against the direct complete Gauss sum at three actual frequency numerators (numerical complex arithmetic with a \(10^{-9}\) tolerance).
