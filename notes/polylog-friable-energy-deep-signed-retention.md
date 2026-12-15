# Deep signed Gram and one-sided real weak retention

This note refines the [square-level crossed Gram](polylog-friable-energy-signed-cross-moduli.md#3-square-level-crossed-kernel-cross-covariance).
It proves signed identities on literal words and retains a weak fourth
moment at higher prime powers. It does not supply the needed cancellation
with the actual cutoff-dependent weights on the true zero shift.

## 1. Keep the true weak energy at every fixed prime-power level

Let \(q=p^j\) with \(j\ge2\), \(p\asymp P=X^\nu\) ordinary and
larger than the smoothness bound. At real offset \(\theta\),
expand \(F(\theta+a/q)=W(\theta,a)+S(\theta,a)\) on the unit
numerator group, with \(S\) selecting the primitive Mellin
coefficients \(|c_\chi(\theta)|\ge t\). Imprimitive characters
have no Gauss amplitude. Write \(E=\int|F|^4\), \(N=|A|\).
For typical primes the integrated fourth norm of the Mellin
coefficients satisfies
\[
 \int\sum_\chi |c_\chi|^4
   \ll X^{o(1)}\left(q/N^2+(q/P)E/N^4\right).
\]
Real orthogonality first forces the genuine additive equality,
and then \(ab-cd=0\) is the unordered diagonal; every nonzero
integer defect has boundedly many prime divisors in this bank.

For any fixed \(j\) use Parseval and weak/strong **second** norm,
rather than strong fourth-norm Hausdorff--Young:
\[
 \|S\|_{2,\theta,a}^2\ll X^{o(1)}t^{-2}
                  \left(1+\frac{E}{P N^2}\right).
\]
Indeed the Gauss prefactor in the second norm is
\(qN^2/\varphi(q)^2\) and on the strong part
\(\sum |c|^2\le t^{-2}\sum |c|^4\). Convexity gives
\(|F|^4\le |W|^4+4|S||F|^3\).
Also the one-cut mixed test differs from \(E\) by at most
\(\|S\|_2\|F\|_6^3\), and
\(\|F\|_{6,\theta,a}^6\le N^2E\) by real shifting and
the pointwise bound \(N\). Thus the one-sided loss is
\[
       X^{o(1)}t^{-1}\left(N\sqrt E+E/\sqrt P\right)=o(E)
\]
at a hypothetical \(E\ge X^{3/4-o(1)}\) if \(t=X^{-\kappa}\),
\(0<\kappa<\min(1/24,\nu/2)\).
Consequently both
\(\|W\|_4^4\ge(1-o(1))E\) and
\(\|WF\|_2^2\ge(1-o(1))E\), the latter by Cauchy against
\(F^2\) in the one-cut mixed test. This is a *one-sided*
retention, not a claim that \(\|S\|_4=o(E^{1/4})\).

In \(\|WF\|_2^2=\langle |W|^2,|F|^2\rangle\) the entire
imprimitive **ratio** sector costs \(o(E)\). Let \(P_0\) be
multiplicative projection onto characters induced modulo \(p^{j-1}\).
It averages \(a\) over \(a+z p^{j-1}\), so
\(P_0|F|^2\) consists exactly of genuine raw differences
\(h=x-y\) divisible by \(p\). Thus
\[
 \|P_0|F|^2\|_{2,\theta,a}^2
 =N^2+\sum_{h\ne0:p\mid h}r(h)^2
 \ll N^2+X^{o(1)}E/P .
\]
The ratio sector is the nonnegative inner product
\(\langle P_0|W|^2,P_0|F|^2\rangle\).
Use \(P_0|W|^2\le2P_0|F|^2+2P_0|S|^2\) and
\(P_0|F|^2\le N^2\) to pay it by
\(X^{o(1)}t^{-2}(N^2+E/P)\).
The mixed test therefore keeps only genuinely primitive ratio
\(\eta/\rho\) and true \(p\)-unit raw chords. Completing the
two full primitive Gauss weights on a fixed such chord \(h\)
leaves a convolution kernel in \(\eta/\rho\) with unitary
Fourier multiplier \(e_q(ah)\), up to unit diagonal factors.
Removing induced ratios does not itself reduce its norm:
those kernel entries were already zero. A gain must couple
different chords and the actual residual weights.

## 2. Exact odd-level Gram

For the crossed polynomial
\(F_x(v,w)=avw+bv-cw-d\), assume the two word determinants
are units. At every valid base \(v\bmod p\) the roots \(w_x(v)\)
and \(w_{x'}(v)\) are units and the denominators are units;
other base cells contribute zero. For normalized primitive
Ramanujan sums \(R_q\), the exact \(w\)-average is
\[
 \mathbb E_{w\in U_q}R_q(w-w_x)R_q(w-w_{x'})
       =q\,R_q(w_x-w_{x'})/\varphi(q)^2.
\]
One can complete \(w\) over all residues because the terms
vanish off unit base cells. Orthogonality gives the formula.
The difference of the roots is the eliminant quadratic
\[
 P(v)=(aB-bA)v^2+(dA+bC-Da-Bc)v+(Dc-dC)
\]
divided by units. On a regular repeated-root base cell with
unit leading coefficient and \(p\) odd, let \(Z_i\) be the
number of square roots of its discriminant \(\Delta\) modulo
\(p^i\). Simple root cells cancel. The actual contribution
after multiplying the word Gram by \(q^2\) is
\[
                     Z_j-Z_{j-1}.
\]
Indeed \(q^2\) leaves the scalar \(\varphi(q)/q\) times the
literal \(v\)-sum of \(R_q(P(v))\); the Ramanujan projection
in that base cell gives \(p/(p-1)\) times the difference
of root counts. The scalars cancel.

At odd \(j=2m+1\) this equals
\[
      p^m\left(\frac{\Delta/p^{2m}}p\right)
                         \mathbf1_{v_p(\Delta)=2m},
\]
with zero also at exact rational \(\Delta=0\).
At even \(j=2m\) it is \(p^{m-1}(p-1)\) when
\(p^{2m}\mid\Delta\), \(-p^{m-1}\) when
\(v_p(\Delta)=2m-1\), and zero otherwise.
This is a real sign on genuine modular-only tangencies,
not just an absolute root count.

There is a phase-preserving translated cancellation on
some nonzero real shifts. In the shifted coordinates
of the earlier ledger, with common real shift \(h\),
differences \((0,S,T,A)\), and \(J=ah-st\),
\(\Delta=(hA-sT-tS)^2+4JST\).
Apply the same four-slot shift
\((\delta,-\delta,\delta,-\delta)\) to both words.
This preserves the literal equality gap and all real phases
of that relation, changes \(J\) by \(\delta h\), and
changes \(\Delta\) by \(4hST\delta\).
Take \(\delta=p^{j-1}z\) uniformly over the top digit,
so all lower-base validity conditions are unchanged.
If \(p\nmid hST\) and the lower discriminant divisibility
holds, the quotient's top digit sweeps the field. The odd
Legendre contributions sum exactly to zero; the even positive
case and the \(p-1\) negatives cancel too. This is a genuine
receiver for **digit-independent** pair weights only.
A cutoff-adaptive weight is not digit-independent by definition.

At the true zero shift \(P(1)=0\) and
\(\Delta=P'(1)^2\) over the integers. The generic odd-level
sign is then nonnegative, for \(j=3\)
\(p\,\mathbf1_{v_p(P'(1))=1}\), not a fluctuating Legendre
symbol. Even uniform modular slope pairs leave a baseline
of order one after restoring normalization. Translating
four slots with shifts summing equally on both shores
keeps the original fourth moment unchanged and randomizes
unit nonzero differences of slope reads, but does not
remove the universal zero-shift atom. The original weighted
reference component is not paid by this calculation.

A common mask can be made independent of the top digit for an
**odd** level without ranging over all \(p\) shifts.
Take a consecutive block of \(B=p^{1/4+\epsilon}\) shifts
\(\delta=p^{j-1}z\). Call a character strong if the maximum
of either translated coefficient \(c_\chi^{+\delta}\),
\(c_\chi^{-\delta}\) in the block exceeds \(t\).
For every \(z\), modulo-\(p\) units are unchanged and the physical
real additive-equality product defect in the four **same-stock**
coefficients is translation invariant. The maximum fourth
moment of the block is bounded by \(2B\) times the preceding
integrated \(M\) estimate. The new strong second-norm cost is
therefore at most \(B X^{o(1)}t^{-2}(1+E/(P N^2))\).
The mixed weak lower survives by
\[
 |W_+ W_-|^2\ge |F|^4
               -2|F|^3\bigl(|S_+|+|S_-|\bigr),
\]
using \(|F_+|=|F_-|=|F|\); this inequality follows by clipping
each \(|W_\pm|\) at \(|F|\) then bounding the deficit of the
product by the sum of the two deficits. The loss is \(o(E)\)
provided
\(\kappa+\nu(1/8+\epsilon/2)<1/24\) and
\(2\kappa<(3/4-\epsilon)\nu\).
For the unit nonzero-shift receiver the remaining top digit
is \(d+4hSTz\); Burgess over the prime field at this block
length supplies power cancellation relative to \(B\).
This controls the common mask's **top-digit dependence** in that
chart, but does not justify any completion across the two retained
character axes or the true-zero-shift reference atom.


If only fourth weakness **averaged over the top digit** is needed,
one can instead use the full \(p\)-orbit with no union cost:
cut a character when the orbit mean fourth power exceeds \(t^4\).
On the cut, its mean second power is bounded by \(t^{-2}\)
times its mean fourth power. This recovers the same averaged
strong second bound as without any translation, while all retained
coefficients have orbit-\(L^4\) norm at most a constant times \(t\).
Four fixed-character factors then have an orbit mean bound by
Hölder. Exact sign averaging is available on the **digit-independent**
receiver. If one retains actual \(\delta\)-varying coefficient
values, an \(L^4\) bound alone does not permit pulling them out of
a signed digit average.
