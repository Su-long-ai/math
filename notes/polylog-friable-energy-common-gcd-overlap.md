# Same-gap gcd overlap and an actual four-root tail

18 December 2026 UTC. **A positive subregion bound, not a solution
of the thick marked receiver or S01.** Unlike the
[dense-top two-multiplier first moment](polylog-friable-energy-palm-gram-and-outgoing-radical.md#6-a-conditional-dense-top-first-pair-bound-for-the-large-gcd),
this bound does not change the physical gap. It does not need
a pointwise row-multiplicity cap.

## 1. Overlap on a single true gap

Use one frozen squarefree old palette \({\cal B}\), \(y\ll
L^{3/2}\), ceiling \(X\le e^L\), and fixed literal missing
\(q\)-menu, with its weight \(w(h)=\sum_q1_{q\mid h}\).
Keep the same \(H^{-\lambda}dH/H\) with \(2/3<\lambda<3/4\).
Let \({\cal E}^+\) be the full marked positive squared-row norm
of \(A_{\cal B}(H)\), including its actual diagonal as in the
[Palm calculation](polylog-friable-energy-palm-gram-and-outgoing-radical.md).
The long palette \({\cal V}\subseteq{\cal B}\) is genuine.

For a true nonzero gap \(h\), let \(R(H,h)\) count selected
ordered pairs \(P=(u,u')\) of genuine long-palette roots
at height \(H\), with \(u-u'=h\) and their **actual**
\(s_P=\gcd(u,u')\) satisfying \(\log s_P\ge L^\eta\).
Suppose the old prime union available to these actual
gcds has total logarithm at most \(L^\nu\). It suffices
that \(\log\operatorname{rad}_{\cal V}(h)\le L^\nu\);
only the primes used by some \(s_P\) are needed.
If there are no such pairs, the assertion is empty.

For each prime in this union write \(c_p=\#\{P:p\mid
s_P\}\). Since all \(s_P\) are squarefree, the actual
ordered self-pairing satisfies
\[
 \sum_{P,P'}\log\gcd(s_P,s_{P'})
   =\sum_p(\log p)c_p^2
   \ \ge\ \frac{(\sum_p(\log p)c_p)^2}{L^\nu}
   \ \ge\ R(H,h)^2 L^{2\eta-\nu}.                           \tag{1}
\]
This is Cauchy on actual prime occurrences, not a random
support calculation. If \(\kappa<2\eta-\nu\), subtract
the terms with \(g=\gcd(s_P,s_{P'})<\exp(L^\kappa)\).
Their sum is at most \(L^\kappa R(H,h)^2\); each
remaining log weight is at most \(L^\nu\).
Thus the number of high-\(g\) ordered pairings is at least
\[
              c\,L^{2\eta-2\nu}R(H,h)^2.                  \tag{2}
\]
Repeated witnesses are legitimate in this upper-comparison
argument: they are included in the actual positive norm and
have true common gcd \(s_P\), not a synthetic zero gap.
The marked difference is still the nonzero \(h\).

## 2. Pay the true common four-root factor

In each high-\(g\) pairing the four actual roots share \(g\).
Division gives the same actual additive equation at
height \(H/g\), with literal difference \(h/g\ne0\).
All the missing-prime moduli are units at \(g\), so
\(w(h)=w(h/g)\). The depleted squarefree palette can be
enlarged to the same frozen \({\cal B}\) in a positive
upper bound. With the genuine shortened endpoint \(X/g\),
summing actual \(g\) therefore costs at most
\[
 {\cal E}^+ \sum_{\substack{g\ge e^{L^\kappa}\\g\ {\rm old\ smooth}}}
                      g^{-\lambda}
 \ \ll\ {\cal E}^+
     \exp\bigl(-(\lambda-\sigma)L^\kappa
                    +O(L^{1.5(1-\sigma)})\bigr).
\]
Here \(\sigma<\lambda\) is fixed. This spends the \(q\)
menu only in the original \({\cal E}^+\).
Choose \(\sigma\) so that \(1.5(1-\sigma)<\kappa\).
Combining with (2) pays the whole self-pairing norm
of this side by \({\cal E}^+\exp(-c' L^\kappa)\), up to
absorbed polynomial factors. Cauchy against the other
actual side, bounded in the same marked norm, pays the
mixed outgoing count at all row multiplicities.

The general open parameter condition for this argument is
\[
                       2\eta-\nu>1.5(1-\lambda).
\]
For example at \(\lambda=.748\):

* \(\eta=.55,\ \nu=.715,\ \kappa=.382,\ \sigma=.746\)
  has \(.385>.382>.381\). It pays this high-gcd sector
  even with arbitrary true row thickness, without requiring
  the large \(s\) to have a small low-prime part.
* \(\eta=.690,\ \nu=1,\ \kappa=.3795,\ \sigma=.7475\)
  has \(.380>.3795>.37875\). Since \(|h|\le X\), this
  example needs no smaller old-radical cutoff.

These are unweighted in the actual gcd labels and use only
the indicated old-prime union and genuine marked norm. They
do not imply a bound in the intermediate \(s\)/old-radical
region where the strict parameter inequality fails.

## 3. Application to a copied receiver with a shorter actual part

For completeness the existing conditional macro-heavy transfer
can use this payment, but **not** with a short-part menu loss of
size \(\exp(O(L^{.515}\log L))\). In the
[weighted copy](polylog-friable-energy-weighted-copy-thick-receiver.md)
keep \(j=\lfloor L^{.515}\rfloor\), the original actual
missing menu and actual \(H\) integral, and take the short
log scale \(Z=L^{.30}\). Require the same pre-color macro
source to have mass at least \({\cal E}^+/\operatorname{poly}(L)\)
(or explicitly sufficient comparable mass); none of this asserts
that a general failure supplies that source.

Choose the actual largest-root dyad by mass while retaining
the original integration heights \(H\). Its logarithmic height
is \(\asymp L\) as in the earlier macro hypothesis.
Color each actual old prime into the short bank with probability
\(Z/\log(\text{dyad top})\). The complete short part of the
designated root has mean log \(Z(1+o(1))\), variance
\(O(Z\log L)\), and hence lies in the broad actual window
\([Z/2,2Z]\) with probability \(1-o(1)\).
If the unshortened side must be entirely in the long bank,
first pay the true macroscopically large cross gcd by the
marked two-slot Hölder argument and condition on the real
unshortened root avoiding the short bank. Its cost is
\(\exp(-O(Z/\log L))\), not a polynomial. The private
log mass of the chosen root still gives the same broad
window with the previously verified fixed slack.
The good long-bank prime count and any needed Markov
bounds can be required simultaneously, with failure
probability smaller than this retention cost.
Then choose one real dyadic part bin at polynomial cost;
its menu is at most \(\exp(O(L^{.30}))\).

The actual copied diagonal is still dominated by the original
\(Q_H/N_H^2\ge e^{L^{.60}}\) hypothesis, even after the full
literal \(j\)-menu and this bin/selection cost.
The low missing-count output comparison still has the
\(.600-.620\) factorial exponent; the new menu cost is
\(o(j\log L)\). For the thin output use the same actual
long-bank AP and the true injection
\(N_aN_{\cal V}(2H/A)\le N_{\cal B}(2H)\)
in the chosen bin. Its previous margin
\(.10+.001-.105=-.004\) is unchanged,
with all statements at actual \(H\).
Thus the appropriately normalized outgoing lower loses only
\(\exp(O(L^{.30}))\) from the same positive marked norm.
Both tails in §2 can be subtracted on this scale. On the
old larger \(Z\)-scale this subtraction would not follow.

The copy with this choice still requires true high-label and
thick output, but the genuine shared short part is now of
log scale \(L^{.30}\), not the larger previous one.
The stated old-radical/high-gcd sectors are paid regardless
of row multiplicity. This leaves the other high-gcd sectors
and the small-gcd extreme rows open.
