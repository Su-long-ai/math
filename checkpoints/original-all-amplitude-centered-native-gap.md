# At every fixed scalar excess the whole native ledger beats its exact self

The unrestricted cubic eighth-moment **upper bound is open**. Here the test has no amplitude hypothesis, real spectral dyad, source/level mask, compactness or hereditary assumption. We obtain an *additive* increment on the full unweighted ledger at every fixed excess; it can be much smaller than the exact self. This distinguishes it from the near-full [strong fraction of the native stock](original-native-digit-on-all-unmasked-octets.md) and the older [positive signed-board high-tail test](original-unconditional-high-eighth-tail-native-effective-lags.md).

Let $s(x)=f(x)$ for a fixed integral cubic and let $A\subset[-M,M]\cap\mathbb Z$, $n=|A|$. All counts below allow all score aliases, root repetitions, and both signs. Write
$$
r(t)=\#\{(x,y,z,w)\in A^4:s(x)-s(y)-s(z)+s(w)=t\},\quad
T=\sum_t r(t)^2=n^\beta,\quad S_0=r(0)^2.
$$
We use $L=M^{o(1)}$ for divisor and subpower factors (in the nontrivial regimes one can fix a polynomial height exponent, with arbitrary fixed slack). The true binary divisor bound gives $n^4\ll S_0\ll L n^4$: a nonzero value of $f(x)-f(y)$ fixes $x-y$ up to divisors, then gives a quadratic; the zero difference has $O_f(n)$ occurrences. Suppose $5<\beta\le6$ with fixed excess and $P=n^\rho$, $1<\rho<\beta-4$ with fixed margins. Let $p\asymp P$ range over any fixed bank of $P/L$ primes. Set $q=p^j$ for $j=2$, or also $j=1$ when $2\rho>8-\beta$ with fixed slack. For all but a vanishing fraction of the primes there exists $a\not\equiv0\bmod q$ with
$$
 \boxed{\quad\Gamma_p(a)=\sum_{p\mid t} r(t)^2 e(a\,t/(p q))\ \ge\
 S_0+L^{-1}\min\!\left(\frac{T^{3/2}}{n^4\sqrt P},
                              \frac{T^3}{n^{12}P}\right).\quad}
$$
In particular the increment has exponent at least $\min(z,2z-4)-o(1)$ where $z=3\beta/2-4-\rho/2$. Independently of amplitude, the *whole* coefficient exceeds the self by a multiplicative fixed power if $\beta>17/3$ for two digits or $\beta>40/7$ for one digit, with a suitable $\rho$. For smaller excess the displayed statement is genuinely additive: no improvement of the original $T$ upper exponent is inferred.

**Physical typical-prime estimates.** Fold the full positive measure $r(t)^2$ on $p\mid t$ onto $g=t/p\bmod q$, and denote the folded masses by $\nu(g)$. Set $W=\sum\nu$, $d=\nu(0)\ge S_0$. On every $p$ one has $W\ge T/p$: recut the same octets as pairs of rows $(U,R),(U',R')$ of physical score differences with $C=U-R=U'-R'$ exact, and group each $C$-row ledger by $U\bmod p$ before Cauchy. In the same parameters
$$
 \Gamma_p(a)=\sum_{C,u\bmod p}\left|\sum_{(U,R):\,U-R=C,\ U\equiv u\bmod p}
                          e(a U/(pq))\right|^2\ge0,
$$
where the inner sum is over all physical occurrences. For typical $p$, $W\ll L T/P$ and $\sum_{t\ne0:p\mid t}r(t)\ll Ln^4/P$: each nonzero lag has at most a subpower number of bank prime divisors, and $\sum_t r(t)=n^4$. Choose a sufficiently larger subpower factor $L'$ in the heavy threshold $r(t)\ge T/(L'n^4)$. Lighter nonzero lags cost $o(T/P)$ in full second mass; the exact zero costs $S_0=o(T/P)$. On the native group a set of at most $H\ll L n^8/(PT)$ distinct heavy digit names thus carries mass $\gg T/P$. $H/q$ is power-small by $(j+1)\rho>8-\beta$. These bounds concern the full measure, not a new measure with light terms deleted. Put $X=cT/P$ for a small fixed constant guaranteed there, and $A_* = X/\sqrt H$ for a valid upper $H$ of this order. Then $W^2/q=o(A_*^2)$ and Parseval immediately gives some nonprincipal $\Gamma_p(a)\gg A_*$. This unsigned RMS part specializes the effective-lag argument; the tail thresholds solve $3\beta/2-4-\rho/2>4$.

**Centering is the additional step.** Define $G=A_*^2/(S_0+A_*)$. We have $W/q=o(G)$: use $W^2/q=o(A_*^2)$ and $S_0+A_*\ll W$. If $d-S_0\ge c_0G$ for a sufficiently small absolute $c_0$, averaging all nonprincipal transforms gives $(qd-W)/(q-1)\ge S_0+c_0G/2$. The increment may already be supplied by genuinely nonzero exact lags divisible by $pq$.

Otherwise $d\le S_0+c_0G$, so at least a fixed proportion of $X$ heavy mass lies in the *nonzero folded digits* (use $S_0=o(X)$ and $G\le A_*\le X$). Set $R_a=\Gamma_p(a)-d$. Its full frequency mean is zero; it is real with $R_a\ge-d$, and $R_0=W-d$. By Parseval on the nonzero digit bins, after removing the principal frequency,
$$
  q^{-1}\sum_{a\ne0} R_a^2\gg X^2/H-(W-d)^2/q\gg A_*^2 .
$$
Let $B=\max_{a\ne0}(R_a)_+$. Positive squares sum to at most $qB^2$; negative absolute mass off the principal is at most $qB+W$, by the mean-zero identity. Negative squares are therefore at most $d(qB+W)$. Since $dW/q=o(A_*^2)$, it follows that $B^2+dB\gg A_*^2$, hence $B\gg A_*^2/(S_0+A_*)=G$. This case genuinely supplies positive nonzero-digit signal above even the complete folded zero bin, without asserting the nonprincipal frequency has primitive order. All bounds are for the real original coefficients, not absolute values of an arbitrary signed non-PSD transform.

**Exact valuation alternative.** Write $d_1=\sum_{p^2\mid t}r(t)^2$. For $j=2$, either $d_1-S_0\gg G$ of nonzero, genuinely at least twice divisible stock, or at a nonprincipal character the *valuation-one* contribution itself is $\gg G$ and remains positive after restoring all deep lags and subtracting the exact self. Indeed if $d_1-S_0<c_0G$, the same heavy mass is on units $g\bmod p^2$ and the Fourier transform $F_1(a)$ of their positive measure is real, mean zero and bounded below by $-d_1$ using full PSD. Apply the same variance/positive-maximum proof; the deeper mass beyond $S_0$ can reduce the result by at most $c_0G$. If also $2\rho>8-\beta$, removal of every imprimitive frequency from the variance costs at most $W^2/p=o(A_*^2)$; the sum of $F_1$ over all primitive frequencies is zero (the Ramanujan sum modulo $p^2$ vanishes on units). The positive valuation-one alternative can then be witnessed by a primitive second digit. This stronger primality conclusion is **not** claimed throughout the two-digit range.

No corresponding uniform *upper* for these coefficients is known here. No single numerator is prescribed across all primes. The full unrestricted observable includes repeated raw roots; the small additive increment does not by itself pay a crude $Ln^5/P$ deletion budget. This is an arithmetic necessary condition for excess, not a proof of the target.