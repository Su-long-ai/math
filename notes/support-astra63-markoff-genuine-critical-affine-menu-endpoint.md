# A genuine critical-height endpoint for early affine-score menus

**Proved, ordinary integer conservation.** For \(f(x)=x^3\), and in fact every fixed cubic \(f(x)=a_3x^3+a_1x+a_0\) with \(a_3\ne0\), there are arbitrarily large \(n\), sets \(A\subset[1,M]\) with \(M\asymp n^2\), and a single actual four-score level with \(\gg n\) unordered quartets, every pair of which uses eight different true roots. They can all be required to form a raw transversal at a native \(p\asymp n\). For each source quartet, a genuinely nonconstant affine target-score row with any prescribed right side retains at most six target quartets in their indicated orientation, either for an **exact** reading or modulo \(p^j\) for any \(j\ge1\). The coefficients and RHS may be chosen after the source is fully known; no small-coefficient assumption is needed. Thus general \(o(n)\) per-source row menus of this type miss almost all of this genuine level, even though all the relevant score equalities hold over the integers. This does not claim a super-fifth, or even fifth-scale, total proper moment from this one level. It gives \(\gg n^2\) proper octets and sharp per-source order \(n\).

## 1. Explicit positive quadratic family

Let \(H\) be large, \(H/5\le s\le21H/100\) an integer, and put
\[
 a=100H^2,\quad \delta=H^2,\quad t=100Hs,\quad m=\frac{2t(t+\delta)}a=200s^2+2Hs.
\]
Use the four true raw roots
\[
 Q(s)=
 \big(2a+2t+\delta-m,\quad 2a-2t-\delta-m,\quad m+\delta,\quad m-\delta\big).
\]
All roots are integral. For \(s/H\) in the supplied interval their four ranges, divided by \(H^2\), lie respectively in \([232,235],\ [147,152],\ [9.3,10.3],\ [7.3,8.3]\). The first, third and fourth coordinates are strictly increasing in \(s\), and the second is strictly decreasing. Hence their ranges are disjoint, and distinct parameters have completely different raw roots.

The identity follows from the elementary Markoff mutation. Set
\[
 \begin{split}
 \mathcal R(u,v,w)&=(a+u+v+w,\ a+u-v-w,\ a-u+v-w,\ a-u-v+w),\\
 J(u,v,w)&=u^2+v^2+w^2+\frac{2}{a}uvw .
 \end{split}
\]
Expansion gives \(\sum \mathcal R_i=4a\) and \(\sum \mathcal R_i^3=4a^3+12aJ\). The seed \(u=-a,\ v=t+\delta,\ w=t\) has \(J=a^2+\delta^2\). The other root of the quadratic in \(u\) at fixed \(J,v,w\) is \(u'=a-2t(t+\delta)/a=a-m\). This gives exactly \(Q(s)=\mathcal R(u',v,w)\) and
\[
         \sum_i Q_i(s)^3=16a^3+12a\delta^2
                        =16{,}001{,}200 H^6 .
\]
The fixed linear term of a depressed cubic therefore contributes another constant \(4aa_1\); the leading and constant terms likewise preserve the common exact level. A fixed integer translation also permits cubics depressible by such a translation.

Choose \(p\) prime between \(H\) and \(2H\), and take \(H\) large enough to avoid all fixed exceptional small primes, including primes dividing \(a_3\). Each coordinate is a quadratic in \(s\) with a fixed nonzero leading coefficient modulo such \(p\). Since the parameter interval is shorter than \(p\), any specified raw residue occurs in at most eight ordered slots across all candidates. Also differences of distinct coordinates are nonzero polynomials modulo \(p\), except at a fixed list of small primes: the third minus the fourth is \(2H^2\), the first minus the second is \(400Hs+2H^2\), and the other pairs have different quadratic terms. Discard \(O(1)\) parameters with a repeated residue within their own quartet. Each surviving parameter conflicts with \(O(1)\) other parameters on any raw residue, so a greedy selection retains \(\gg H\) whole quartets with no repeated raw residue in their union. If desired, discard \(O(1)\) more covering any prescribed bounded list of bad derivative residues. Let \(A\) be the union of these four-root sets. Then \(n\asymp H\), \(M\asymp H^2\), \(p\asymp n\), and every source has \(\gg n\) proper oriented targets.

## 2. No small affine target menu can recognize this level

Write \(Y_i=Q_i(s)^3\). Their sum is constant. The following three polynomials in the true parameter \(s\) have respective degrees 6, 5 and 4:
\[
 \begin{split}
 Y_3+Y_4&=2m^3+6m\delta^2,\\
 Y_1-Y_2&=6(2a-m)^2(2t+\delta)+2(2t+\delta)^3,\\
 Y_3-Y_4&=6\delta m^2+2\delta^3 .
 \end{split}
\]
Their leading coefficients are units modulo every sufficiently large prime \(p>H\): they are nonzero fixed integers, or such integers multiplied by powers of \(H\). Therefore they are linearly independent modulo constants over \(\mathbb Q\) and over \(\mathbb F_p\). Together with the fixed total, these three combinations form an invertible change of the four score coordinates (away from 2). For a depressed fixed \(f\), the added linear readings have degree at most two in \(s\), so the same degree test and conclusion hold for the actual \(f(Q_i)\).

It follows that an integer row on the four scores is constant as a polynomial in \(s\) precisely when all coefficients coincide (and hence the row is just a multiple of the fixed total). Any other exact row at any RHS therefore hits at most six possible \(s\). For a modular row \(a_1',\ldots,a_4'\) modulo \(p^j\), first subtract \(a_4'\) times the known total. If the row is nonconstant modulo \(p^j\), divide the remaining coefficients and RHS by the largest common power of \(p\) allowed by the row, or conclude there are no solutions if the RHS is not divisible accordingly. Reducing now modulo \(p\) gives a nonconstant polynomial of degree at most six in \(s\); with the parameter interval shorter than \(p\), it has at most six admitted values. This argument works for arbitrary coefficients and any modulus \(p^j\), not just bounded-height ones. It applies to a two-shore row after freezing the source, as long as its remaining target-dependent row is not just a multiple of the known target total.

Only one labeling of each target has been used in the six-value bound. If every ordering is permitted, enumerate the at most 24 reorderings, and multiply the bound by 24. Any menu of \(o(n)\) rows therefore misses \(1-o(1)\) of the indicated true targets. This is an obstruction to getting an early short menu from **one level of degree \(\asymp n\)**, not to getting enough to dispose of a hypothetical excess.

The geometric example is deliberately transparent: the raw target coordinates trace a rational plane conic of their genuine cubic level. It is thus compatible with the existing absolute fifth-scale bound for [all common rational conics](../checkpoints/original-all-pure-cube-common-conics-at-arbitrary-height.md), and does not price or reproduce the residual full-sextic family. The [short affine-row receiver](support-astra63-critical-fourth-digit-distributed-modular-alias.md#7-a-true-thin-row-receiver-and-why-it-cannot-recognize-the-aliases) is likewise intact: per-source order \(n\) is the correct scale on the full level, and each genuinely resolving row is much thinner.

## 3. Related classical obstruction to a pointwise three-root route

For comparison, Mahler's well-known family (see [Maynard, *Sums of three positive cubes*, Eq. (1.2)](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/jlms.70554)) supplies the genuine identity
\[
 (9s^4)^3+(H^4-9Hs^3)^3+(3H^3s-9s^4)^3=H^{12}.
\]
At \(H/10\le s\le H/5\), the three branches are positive, monotone, and in disjoint macroscopic ranges; their union has \(\asymp H\) roots and supports \(\gg H\) triples at one exact level. The nonconstant \(s\)-polynomials from the first two cube scores have degrees 12 and 9, and the third is their complement. Thus no one nonconstant exact affine score row keeps more than 12 of these true triples. The same raw residue selection works at \(p\gg H\) by bounded polynomial degree. This classical three-root example rules out a generic pointwise subpower multiplicity shortcut: it gives \(r_3(d)\gg n\) at height \(M\asymp n^4\), or \(r_3(d)\gg n^{1/2}\) at critical height by padding to \(n\asymp H^2\). It does not contradict a global sixth-moment bound; a single high level contributes only its squared multiplicity. The quadratic four-root family above instead attains the per-source \(n\) scale directly at critical height without padding.

## 4. Both adjacent true secant readings move on every nonexceptional source fan

This family also admits an explicit check in the original Vieta language. For a source parameter \(s\) and target parameter \(s'\), use \(m=m(s)\), \(m'=m(s')\), \(d=m'-m\), and \(h=t(s')-t(s)\). In the source orientation and the adjacent orientation swapping target slots 3 and 4, their third-intersection **line parameters** are respectively
\[
      \lambda=\frac{2a-m}d,\qquad
      \lambda'=\frac{(2a-m)h^2+\delta^2m}{d(h^2-\delta^2)}.
\]
For the first formula, the underlying plane has \(v=t+\delta,\ w=t\) and its level factors as
\[
 J-(a^2+\delta^2)=(u+a)(u-a+2t(t+\delta)/a).
\]
The two chord endpoints lie on the conic, so the third point is where \(u=-a\). For a direct check of both formulas, let \(A_{\rm lin}=3\sum_i P_i^2(Q_i-P_i)\) and \(C_{\rm top}=\sum_i (Q_i-P_i)^3\). The third line parameter is \(A_{\rm lin}/C_{\rm top}\). Here \(C_{\rm top}=-24d h^2\) and \(A_{\rm lin}=-24(2a-m)h^2\). The target swap adds \(24\delta^2d\) to the cubic coefficient and subtracts \(24\delta^2m\) from the linear coefficient, giving the second formula. A depressed-cubic linear term cancels since the raw sum is constant under either chord.

For each fixed source this has bounded read multiplicity, not short support: each prescribed \(\lambda\) retains at most two targets and each prescribed \(\lambda'\) at most four. This is true over the rationals and modulo \(p\) for sufficiently large \(p>H\), after omitting at most two source parameters with \(2a-m\equiv0\bmod p\) and \(O(1)\) denominator-zero targets per source. Indeed \(d\) is genuinely quadratic in the target, the second denominator genuinely quartic, and the second numerator is not the zero polynomial modulo \(p\), even by itself (if \(2a-m=0\), its constant term \(\delta^2m\) is a unit). Values 0 and 1 may also be pruned at cost \(O(1)\). The parameter interval is shorter than \(p\); a deeper \(p\)-power menu cannot catch more targets per reading than the same menu reduced modulo \(p\). The same simple-root facts show the actual four-factor pole is not the explanation for the large fan, which has \(\asymp n\) target parameters.

Thus even paired menus with \(o(n)\) true third-parameter pairs fail to recognize this nonexceptional \(n\)-target fan in the ordinary integer ledger. The residual line is rational, so the known geometric receiver genuinely pays the example. Notably this does **not** refute early menus under a hypothetical global super-fifth excess, nor under an established condition excluding rational conic levels.

[GitHub Actions finite check](https://github.com/Su-long-ai/math/actions/runs/48996066425/job/150701436994) used \(H=4096,12000\), \(p=4099,12007\), and verified 84 and 248 distinct actual raw roots, respectively. The common integer level gives 241,920 and 2,178,432 ordered proper octets from the respective fans. It independently recomputed both exact Vieta ratios for 420 and 3,780 ordered pairs, with at least 20 and 60 nonexceptional targets per source. Actual maximum multiplicities for the two separate mod-\(p\) readings were 1 and 2 in both fixtures. There were 64 actual affine-row tests per fixture (exact and mod \(p^3\), including rows with nonunit common differences and \(f=x^3+2x\)). These are finite arithmetic checks of the identities and their row indexing, not empirical proof of asymptotic claims.
