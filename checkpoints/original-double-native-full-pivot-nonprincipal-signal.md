# Double nonprincipal signal on complete true pivot stocks, before either kernel filter

Let \(A,f,n,M,T\) be as in [the full native prime-support supplier](original-single-native-full-prime-support-supplier.md), with polynomial ambient height. Assume \(T\ge n^{5+\delta}\) and fix an adjacent \(2+2\) swap of the original octet. On the two swapped physical roots \(i,j\) write \(c=f(j)-f(i)\ne0\). Before choosing any modulus define \(w(t)\) to be the number of **all** actual original completions of these two pivots with oriented \(2+2\) lag \(t\); the neighboring lag is \(t+c\). Set \(w(0)=w(-c)=0\). This removes just the exact zero-cut degeneracies (globally \(O(T_4^2)\)); pivots \(c=0\) cost \(Ln^5\). Nothing here restricts \(w\) to a selected prime palette, a kernel class, or an exact-lag group. Set \(\widehat w(\theta)=\sum_t w(t)e(\theta t)\), \(W=\sum_t w(t)\).

Fix \(\epsilon>0\) small compared with \(\delta\), put \(B=n^{1+\delta-\epsilon}\), and call the following pairs *active*: for at least one genuine \(t_0\) with \(w(t_0)>0\), take
\[
 q=\operatorname{rad}_{p\nmid c}|t_0|,\qquad q'=\operatorname{rad}_{p\nmid c}|t_0+c|,\qquad q,q'>B .
\]
They are coprime; either divides its own original integer lag. A native cell is the ordered pair \((q,q')\), counted once. **Bounded degrees in both directions:** if \(c,q\) are fixed, all corresponding \(|t_0|\) have their entire prime support inside \(cq\) and polynomial height. The elementary Rankin support bound gives \(L\) possibilities and hence \(L\) neighbors \(q'\). Interchange \(t_0\) and \(t_0+c\) for the other direction. This labels the cells; it is *not* the distribution to which the Fourier test will be applied.

For each active pair let \(H_{q,q'}=\sum_{q\mid t,\,q'\mid t+c}w(t)\) count **all** genuine simultaneous congruences, possibly more than the canonically assigned cell mass. Then exactly
\[
 H_{q,q'}=\frac1{qq'}\sum_{a\bmod q,\,b\bmod q'} e(bc/q')\,\widehat w(a/q+b/q').
\]
Choose any fixed \(\eta>0\) less than \(1+\delta-\epsilon\). Let \(G_{q,q'}\) be the same normalized sum restricted to \({\rm ord}(a/q)>q n^{-\eta}\) **and** \({\rm ord}(b/q')>q'n^{-\eta}\). The following error bound holds uniformly per fixed pivot:
\[
          \sum_{\rm active\ cells}|H_{q,q'}-G_{q,q'}|
                     \ \ll\ L n^{-\eta} W .                       \tag{1}
\]
In particular, summed over all pivots, the canonically assigned original mass on cells with \(G_{q,q'}<H_{q,q'}/2\) is \(O(Ln^{-\eta}T)\), since assigned mass never exceeds \(H\). The sums are real by conjugation. Combining with the previously proved large native supply, on all but a power-small original share its **own pair** of native moduli has high-order mixed mean at least \(H/2\). For each such cell some character pair of these two large orders satisfies
\[
     \Re\!\left[e(bc/q')\widehat w(a/q+b/q')\right]\ \ge H_{q,q'}/2 .
\]
The full pivot-wide \(\widehat w\) is evaluated, not the transform of just that cell. Since \(q,q'\) are coprime, the single combined rational frequency has order equal to the product of the two orders. Both component orders can individually exceed \(n^{1+\delta-\epsilon-\eta}\); this is not a claim that either conductor is prime. A pair of conditional Fourier spikes on two unrelated populations would not imply (1).

**Proof of (1).** For the low-order mask in one factor set
\[
       L_q(t)=q^{-1}\sum_{\substack{a\bmod q\\{\rm ord}(a/q)\le q n^{-\eta}}}
                                    e(at/q).
\]
One has \(\sup_t |L_q(t)|\le \tau(q)n^{-\eta}\). More importantly for every *nonzero* true \(t\), uniformly up to polynomial height \(X\) of the moduli,
\[
   \sum_{q\le X}|L_q(t)|
    \le\sum_{q\le X}q^{-1}\sum_{d\mid q}|c_d(t)|
    \ll (1+\log X)\sum_{d\le X}\frac{(d,t)}d
    \ll (1+\log X)^2\tau(|t|)\le L .
\]
Here \(c_d(t)\) is the Ramanujan sum; \(|c_d(t)|\le(d,t)\) follows from its elementary prime-power formula, and the last sum is bounded by summing first over divisors of \(t\). Omitting the actual conductor cutoff in this *upper bound* is legitimate.

The all-character identity is the product of two divisor indicators. Subtract its high/high version by expanding
\[
              L_q(t){\bf1}_{q'\mid t+c}
          + {\bf1}_{q\mid t}L_{q'}(t+c)
          - L_q(t)L_{q'}(t+c).
\]
For each fixed \(t\ne0,-c\), the sum of absolute values of the first term over active pairs is at most \(Ln^{-\eta}\): only divisor-many \(q'\) can occur and each \(q'\) has only \(L\) partners. The second is identical on the other side. For the last take the supremum \(Ln^{-\eta}\) on the second factor, use bounded left degree and the Ramanujan absolute-sum estimate on the first. Sum the three bounds against the actual nonnegative \(w(t)\), giving (1). This proof explains why removing both zero-lag slices and using the **full** radicals for the two-way degree bound matter.

**What is still not proved.** This is a positive, averaged nonprincipal witness on the actual, unfiltered pivot population at its physically supplied moduli. It does not require a positive off-*distinct-exact-lag* pair in a quadratic moment, even when many physically distinct records contribute. The conditional scalar may still be supported by a few very heavily represented exact lags; creating a signed witness is not an upper bound for it. What would close the route is an upper on this same high/high sum, with this true \(\widehat w\), of power-smaller size than its forced positive mass. A complete exponential sum, characters averaged without the physical cell selection, or a single auxiliary large prime does not provide that estimate.