# A same-height marked entry and a genuine exterior support ceiling

18 December 2026 UTC. **A full-stock entry to the small-mark
angular reductions at one calibrated height, not a bound for
the remaining exterior or for S01.** This separates actual
same-height estimates from those which really require a frozen
extremal envelope at shorter heights.

Fix a large actual \(H\), freeze \(y\le C(\log H)^{3/2}\), and
set \(\beta=.7498,\ a=.0025,\ s=2a=.005\). If the full energy
at \(H\) is already below \(H^\beta\), there is nothing to
reduce there. Otherwise take the first ascending prime prefix
\(B\) of the actual palette \(\{p:p\le y\}\) reaching \(H^\beta\)
at this **same** height. Throughout use this true initial prime
segment at every height mentioned below. Write \(E=E_B(H)\),
\(A=A_B(H)\), \(N=|A|\), and \(F\) for its true Fourier sum.

## 1. Calibration and genuine coprime marks without cross-coprimality

Adding a single actual prime \(\ell\) at the crossing gives
the disjoint valuation slices
\(F_{\rm old,H/\ell^j}(\ell^j\theta)\),
\(0\le j\le\log H/\log\ell\). The full fourth energy of each
old short stock is at most the old energy at \(H\), by
positivity of the actual word count. Integer dilation
preserves its norm. Thus Minkowski incurs at most a
polylogarithmic factor and the first crossing gives
\[
                      H^\beta\le E\le H^{\beta+o(1)} .          \tag{1}
\]
In particular this is **not** the envelope
\(E_B(H/q)\le E q^{-\beta}\).

Discard the genuine roots with \(\operatorname{rad}(n)<H^{.10}\).
Write such a root \(n=a_0b_0\) with \(a_0\) its product of
primes of valuation exactly one and \(b_0\) its squarefull
part. The possible \(a_0\)'s cost \(H^{.10/3+o(1)}\).
A squarefull smooth integer \(b_0\le H\) has a true
representation \(u^2v^3\), with \(v\) squarefree and both
factors smooth. Summing the smooth count at
\((H/v^3)^{1/2}\) over \(v\) gives \(H^{1/6+o(1)}\):
the weighted smooth \(v^{-1/2}\) sum is \(H^{o(1)}\).
The bad inventory thus has size at most \(H^{.20+o(1)}\)
and energy at most \(H^{.60+o(1)}\). A true fourfold
Hölder comparison pays all words with a bad slot relative
to (1), without invoking shorter-height energy decay.
The literal \(k=0\) or cross-gap zero diagonals cost at most
\(2N^2\).

In each remaining actual oriented word
\(x-x'=z-z'\), independently colour the primes, not the
root slots, fair red or blue. In either good root the sum
of the **distinct** prime log weights is at least
\(.10\log H\); individual weights are \(O(\log\log H)\),
and the variance of either colour sum is
\(O(\log H\log\log H)\). Thus by Chebyshev and a union
bound, the original pair \(x,z\) has at least \(a\log H\)
red weight on \(x\) and at least \(a\log H\) blue weight
on \(z\) with probability \(1-o(1)\), uniformly.
There is no independence claim between the two roots.
Fix a single colouring keeping that fraction of the
original positive word count. On each retained word
take genuine greedy products of distinct red primes of
\(x\) and blue primes of \(z\), at their first crossing
of \(H^a\), giving squarefree
\(q\mid x,\ p\mid z\) in \([H^a,yH^a]\) and \((p,q)=1\).

This step is on the original positive words and does
**not** require them to be cross-shore coprime. The
colouring only chooses labels. After choosing them one
may enlarge the physical marked count for every \(p,q\)
to the full \(A\) stocks in
\(\int (P_qF)\overline{P_pF}|F|^2\). The possible
common CRT block is not deleted; the original
[three-high-angle argument](polylog-friable-energy-three-high-angle-native-projections.md)
does not require its deletion. Truncated left factors
are not thereby identified with whole short stocks.

The native short-block ratio, amplitude, real rotation
and true Fourier-gap zero charges, effective denominators,
and the \(P_qR,P_pR,P_{pq}R\) certifications of the
[small-mark routes](polylog-friable-energy-small-mark-long-exterior.md)
use only \(E(H)\), actual cardinalities (including
\(N(H/p),N(H/q)\)), genuine smooth gap bounds, and
divisor recovery. They therefore apply with (1) and
this entry. The same is true of the positive short-leg
payment and the ordinary exterior convolution itself.
The smooth-output comparison at \(2H\) uses the
least actual prime factor and \(E(2H)\le H^{o(1)}E(H)\)
at this frozen palette, not extrapolation of (1) to
an extremal envelope. The old independent double-bank
CRT and physical factorial estimates **do** use
shorter-height energies, as does the earlier sharper
rough-output menu comparison.

## 2. A smaller genuine growth exponent pays sparse mark menus

There is a shorter-height comparison available from
(1), but its exponent below is \(\gamma\), not \(\beta\).
For any fixed \(1<\kappa<1/(1-\beta/3)\) the actual initial
segment \(B\) contains all primes up to
\((\log H)^\kappa\) for large \(H\). Indeed \(N\ge H^{\beta/3}\)
by \(E\le N^3\). If the largest prime allowed were below
this scale, Rankin with
\(1-1/\kappa<\alpha<\beta/3\) would give
\(N\le H^\alpha\exp(o(\log H))\), a contradiction.
For an actual polynomial scale \(q\) choose
\(\lfloor \log q/(\kappa\log\log H)\rfloor\) distinct
primes in \([(\log H)^\kappa/2,(\log H)^\kappa]\).
Their products are genuine elements of \(A_B(q)\),
and the binomial lower bound gives
\[
 N_B(q)\ge q^{1-1/\kappa-o(1)} .
\]
Thus one may use any fixed \(\gamma<\beta/3\), uniformly
on fixed polynomial ranges of \(q\).

Multiply a true ordered equality at \(H/q\) by any
\(d\in A_B(q)\). Its output is a true word at \(H\).
For a given ordered output the actual multiplier is a
divisor of the four-root common gcd, and division then
recovers the original word. This gives
\[
                  E_B(H/q)\le E\,q^{-\gamma+o(1)} .            \tag{2}
\]
It applies equally to a polynomial real shrink scale,
with integer roots and the indicated actual floors.
No distributional model for the smooth multiplier is
being used.

For fixed original marks the absolute integral of the
**full** left factors against \(|F|^2\) is at most
\[
 (E_B(H/q)E_B(H/p))^{1/4}E^{1/2}
                    \le E (pq)^{-\gamma/4+o(1)} .
\]
It follows that any menu of at most \(H^{\eta+o(1)}\)
true mark pairs with \(0<\eta<s\gamma/4\) is paid with
fixed relative slack. In particular one can discard,
before angular masks, all pairs whose real common modulus
\(m=pq\) satisfies
\[
                E_m^\circ:=\sum_{0\ne h:m\mid h}r_H(h)^2
                            \ \ge E H^{-\eta}.
\]
Indeed \(\sum_{p,q}E_{pq}^\circ\le H^{o(1)}E\), by
recovering the two actual marks on the literal nonzero
\(h\). There is no such divisor argument at \(h=0\).
For instance \(\gamma=.249,\ \eta=.0002\) are admissible.
On each remaining actual pair \(E_m^\circ<E H^{-\eta}\);
the discarded original positive subtotal is \(o(E)\), so the
true marked cover still carries a fixed fraction of the source.

For clarity, the nonzero term in the earlier
[rough-part menu comparison](polylog-friable-energy-pay-smooth-exterior.md#4-a-genuine-rough-part-menu-with-separate-zero-difference)
can now use \(R^{-\gamma/2}\) in place of \(R^{-\beta/2}\):
at polynomial \(R\approx r\) apply (2) with actual scale
\(r/2\) to the genuine \(2H/r\) cofactor stock. The
literal internal zero term stays as before. At
\(t=.44,\ b=1/12\) this gives an arbitrary rough-part
payment up to exponent approaching
\(.08/(3-\gamma)\), about \(.02908\) at \(\gamma=.249\),
not the old \(.03555\) from a stronger frozen envelope.
All other hypotheses of that exterior sector remain.

## 3. Real density gates and the actual spectral ceiling

On a retained high angular piece use the original
full-coset density masks \(\alpha_i\asymp H^{-d_i}\)
for \(i=p,q\), nonnegative \(d_i\), and actual amplitudes
\(H^{t_p},H^{t_q},H^\sigma\). Put \(d=d_p+d_q\),
\(t=t_p+t_q\), and \(\omega=2\sigma-t\).
Fix a small positive slack \(\xi\).
The whole-circle positive same-difference estimate
already pays \(\omega<-\xi\). The literal scalar cap
on that original source and \(\int_{\text{right band}}X
\ll H^{-2\sigma}E\) give a total cost
\(E H^{s/3-d-\omega+o(1)}\). Hence it also pays
\(d+\omega>s/3+\xi\), leaving \(d\le s/3+2\xi\).

Suppose \(t_q\ge t_p\) and put \(\Delta=t_q-t_p\).
The weak actual left supremum is \(H^{t_p}\alpha_p\).
The strong masked factor is bounded by
\(\sqrt{\alpha_q P_q(X1_{\rm actual\ band})}\)
at the original anchors, using the true coset density
and Cauchy. Its integrated \(L^2\) bound is
\(\sqrt{\alpha_q}H^{-t_q}\sqrt E\).
This also bounds arbitrary actual subaverages, by first
replacing them with the full absolute coset average.
Therefore the marked menu pays
\(\Delta+d_p+d_q/2>s/3+\xi\), and the reversed statement
holds when the stronger side is \(p\).
Put \(u=\left|\Delta+(d_p-d_q)/2\right|\) in the
first orientation, or interchange the labels. The
surviving constraints imply
\[
                         u+d/2\le s/3+2\xi .                  \tag{3}
\]
Indeed for a nonnegative quantity inside the absolute
value the left side is \(\Delta+d_p\); for the other
sign it is \(d_q-\Delta\le d\).

On the same original anchor use the **maximum** of the
two actual bounds \(\alpha_q H^{2t_q}/p\),
\(\alpha_p H^{2t_p}/q\) for \(P_mX\). Compared with
their geometric mean, it strengthens the certified
\(P_mR\) lower amplitude by \(H^{u+o(1)}\).
The chosen true Fourier layer \(D\subset m\mathbb Z\setminus
\{0\}\), with \(r_H(h)\asymp H^b\), must have
\[
 \sum_{h\in D} r_H(h)\ge H^{t+u-(s+d)/2-o(1)} .
\]
This follows from the actual lower amplitude after the
polylogarithmic layer selection, followed by absolute
values on its coefficients. As
\(E_D\asymp H^b\sum_{h\in D}r_H(h)\le E_m^\circ\),
(1) and the deletion of heavy \(m\) imply the ceiling
\[
                b\le \beta-t+(s+d)/2-\eta-u+o(1).             \tag{4}
\]
This is a restriction on the real signed source's
certified layer, not just on a separately enlarged
positive count.

## 4. Why the bare high-multiplicity Gram does not pay a new band

Use the original incidence matrix
\(K_{x,h}=1_{x-h\in A}\) on the true \(D\); neither the
output nor the other leg is resampled. Its exact Gram
is \(r_H(h'-h)\). Schur on each actual row gives
\[
 \|K\|^2\le N+\sqrt{|D|\,E_m^\circ}
          \le N+H^{\beta-b-\eta/2+o(1)} .
\]
In the exterior conversion the strengthened lower
amplitude contributes \(H^{-2u}\), so the angular
charge from the strict part would save if
\(b>\beta+s-t-\eta/2-2u\) with fixed slack.
The displayed threshold is **above the permitted**
(4) by
\[
           (s-d)/2+\eta/2-u\ \ge\ s/6+\eta/2-2\xi .
\]
In particular even without the refinements (3) and
with the original \(d\le.0034,u=0\), the gap in
this one-sided bound is at least \(.0008+\eta/2\).
One can also use the light modulus in both true
factors, since \(|D|\le E_m^\circ H^{-2b+o(1)}\):
then the strict Gram term is at most
\(E H^{-b-\eta+o(1)}\), not \(E H^{-b-\eta/2+o(1)}\).
The strengthened payment threshold is still above
(4) by \((s-d)/2-u\ge s/6-2\xi\) (or at least
\(.0008\) at the old \(d\)-cut if \(u=0\)).
Thus neither version pays an additional genuine
high-\(b\) surviving sector in this calibration. Ordinary
smooth-output payment has its own bound on \(b,t\)
and remains a local statement, not a general bound
on the high rough outputs. The gap here describes
this Schur estimate with its actual masks, not the
impossibility of better joint arithmetic. The
general long and signed parts remain unproved.
