# The old two-quotient wave can be entirely one exact lag

This is a scope test for the [actual two-packet high-conductor wave](https://github.com/Su-long-ai/math/blob/e1a37aaca50eef71bb932fcc3a707afcca4d2615/checkpoints/original-single-native-lag-quadratic-twist-menu.md) and the [same-native composite mask](https://github.com/Su-long-ai/math/blob/d64abab8ead80c6ba1f1ab542f94bfcd22c86fd8/checkpoints/original-adjacent-native-lag-squarefree-supplier.md), not an example with a global eighth-moment excess. We use two actual adjacent recuts, the **same** stripped squarefree composite they supply, six genuine leaves, the exact integer lags, and the original octet weights. No claim about unrelated recuts, the general distribution of time boxes, or global closure is made.

## 1. What averaging really separates

For the two genuine lags \(t,t+c\) let \(m_i\) be their coprime odd-valuation kernels stripped of the primes of \(c\), let \(d_i\) contain the full powers of those primes on the respective lag, and let \(z_i\) be the two literal divided quotients. Fix the original group: two actual swapped pivots, both \(m_i,d_i\), and both lag signs. For two different exact lags \(t,u\) in this group to have the same labels of \((z_1,z_2)\) requires
\[
 d_1m_1d_2m_2\mid t-u,\qquad (m_1m_2)^2\mid t-u.
\]
Indeed \(d_1m_1\) and \(d_2m_2\) are coprime. Full normalized Haar cross-exact-lag energy is exactly the nonnegative alias sum over this congruence, not the unmarked physical off-diagonal. Removing low-conductor characters introduces a signed error bounded by their Haar fraction times \(W^2\); for the \(n^{-\eta}\)-fraction cutoff of the original test this is at most \(L n^{-\eta}W^2\). It need not be positive. If the true occupied lag width is less than \(d_1d_2m_1m_2\), even the whole-lag Haar average has no genuine distinct-lag contribution.

One can disable exact-lag multiplicity by refining the same group with one further actual root from each of the two remaining three-root shores. After the usual prescribed binary exceptional deletions, an exact \(t\) at these four anchors has at most \(L\) physical completions, and each original kernel group has at most \(L\) exact lags by the nonzero quadratic norm argument. Hence the total normalized second moment over *all* such refined groups is at most \(L^2T\), including every frequency: each grouped weight is at most \(L^2\), and the sum of the weights is at most \(T\). This refinement removes the possibility of the old fixed-power above-self lower as well. Refining just one shore leaves up to \(Ln\) original completions per exact lag.

One can nevertheless isolate the precise sufficient missing input without a balance assumption. For one original group put \(R=\sum_{t\ne u}W_tW_u\) and \(G=|V|^2-\sum_t W_t^2\), using the literal old two-packet wave. The Fourier expansion of \(G\) has nonnegative coefficients summing to \(R\), supported on at most \(L^2\) differences of true packet labels, including a possible constant alias. Thus \(\mathbb E G\ge0\), \(\|G\|_\infty\le R\), and \(\mathbb E G^2\ge R^2/L^2\) by Parseval. Hence
\[
                  \mathbb E G_+\ge \tfrac12\mathbb E|G|
                                     \ge R/(2L^2).
\]
Deleting both low-order families costs \(O(L n^{-\eta}R)\) here, not \(O(L n^{-\eta}W^2)\), because \(G\) is already centered by the exact lag diagonal. Therefore every old group with two genuinely different lags gives a positive cross-lag value at high conductor, and its normalized high-order positive-part signal is \(\gg R/L^2\), with no need for comparable weights. This is a per-group adaptive positive-part conclusion. It is not the unconditioned signed high-order mean, nor does it force the original mass to furnish \(R>0\) in the first place.

There is also a global obstruction at **exactly the published source normalization**, on its original excess stock. Write \(W_{b,b',t}\) for its known nonnegative weight on the two actual pivots and exact lag, let \(T_{\rm good}\) be the total retained weight, and let
\[
                           D_{\rm lag}=\sum_{b,b',t} W_{b,b',t}^{\,2}.
\]
The full packet and subgroup parameters of the old test are deterministic once \(b,b',t\) are fixed. The number of occupied physical exact-lag blocks is at most \(n^5\): the two actual pivots and one original three-slot shore determine the lag. Therefore Cauchy--Schwarz already gives
\[
                           D_{\rm lag}\ \ge\ T_{\rm good}^2/n^5.
\]
Its literal diagonal contribution to the high-order Haar sum is at least \((1-Ln^{-\eta})D_{\rm lag}\), since each equal-\(t\) pair has unit phase at every frequency and only a low-order Haar proportion is discarded. This is at least the scale \(T_{\rm good}^2/(Ln^5)\) of the known source bound even before any geometry is applied. The remaining terms may of course have either sign under highpass; the displayed fact is a lower bound for its exact additive diagonal *component*, not for the total at each frequency. Thus one cannot use an upper making this same original diagonal negligible at the known source scale. It has to be subtracted in a new lower bound, or the lower bound has to beat it by another argument.

## 2. A whole physical critical-height box with only one exact lag

Use \(f(x)=x^3\). Let \(m=2^s\) grow, and take an integer parameter \(u\asymp m^{13}\) specified below. Use the Ramanujan quadratic family, as given by [Ono–Trebat-Leder, (1.3)](https://link.springer.com/article/10.1007/s40993-016-0058-2):
\[
 A=6u^2-4u+4,\quad b_0=-3u^2-5u+5,\quad B=4u^2-4u+6,\quad C=5u^2-5u-3,
 \qquad A^3+b_0^3=B^3+C^3.
\]
For an integer \(r\), the positive-range Mahler identity (see [Maynard, §1](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/jlms.70554)) uses
\[
 H_m(r)=(9r^4,\ 3m^3r-9r^4,\ m^4-9mr^3),\qquad \sum_i H_m(r)_i^3=m^{12}.
\]
Take \(r\in[\epsilon m,1.1\epsilon m]\) and \(s'\in[2\epsilon m,2.1\epsilon m]\) for a sufficiently small fixed \(\epsilon>0\); for example \(\epsilon=1/50\) works for sufficiently large \(m\). On the actual original two natural shores, whose signs are both \(+--\) prior to reversing the complementary orientation, take
\[
 X=(A H_m(r)_1,-A H_m(r)_2,-A H_m(r)_3),\quad
 Y=(-B H_m(s')_1,B H_m(s')_2,B H_m(s')_3)
\]
with fixed **actual** swapped positive-slot pivots \(b=m^4 b_0\), \(b'=-m^4 C\). Their original equality follows from the two identities. The antilinear notation above is just choosing real roots of both signs in the original alphabet; no new scores have been introduced. The two actual recuts, obtained by swapping \(b,b'\), read
\[
 t=m^{12}(A^3+b_0^3),\quad t'=m^{12}(A^3-C^3),\qquad c=t'-t=m^{12}((-C)^3-b_0^3).
\]
All three are nonzero for large \(u\). The two triplet pools contribute \(\gg m^2\) different original physical octets with these same true two pivots and same \(t,t'\). They can be taken fully private, even in absolute value within each octet. For the two small first coordinates the disjoint intervals have coefficients \(A\sim6u^2\), \(B\sim4u^2\) and parameters \(r,s'\) about \(\epsilon m,2\epsilon m\); their fourth powers separate. The second coordinates lie at roughly \(18\epsilon u^2m^4\) and \(24\epsilon u^2m^4\), with disjoint intervals for the stated widths. The last two coordinates and the two pivots have four distinct absolute leading coefficients \(6,4,3,5\) up to \(O(\epsilon^3)\), or \(o(1)\) for the pivots. All slots are polynomial and strictly monotone in their varying interval. In particular none of the within-octet exact signed two-slot cancellation exceptions is needed.

Write \(g_1=u^2+u+1,\ g_2=u^2+u+7\). In the two genuine unscaled lags one has
\[
 A^3+b_0^3=63(3u^2-3u+1)g_1(u^2-3u+3),\qquad
 A^3-C^3=g_2(A^2+AC+C^2).
\]
The factors \(g_i\) are irreducible separable quadratics; each is coprime over \(\mathbb Q[u]\) to the complementary factors in its own lag and the other lag, and also to \(AB\). For \(g_1\), \(A^3-C^3\equiv-1296\bmod g_1\). For \(g_2\), \(A=C\equiv-10u-38\) and \(A^2+AC+C^2\equiv3(-10u-38)^2\bmod g_2\); the other lag's three quadratics are distinct from \(g_2\). Both \(A,B\) have nonzero linear remainder modulo each \(g_i\). Thus only a fixed set \(S\) of primes (include \(2,3\)) can divide any inappropriate overlap. On a fixed progression fixing the valuations of \(g_i\) at \(S\), there is a positive density of \(u\) for which both quadratic values are squarefree outside \(S\). For completeness, for both quadratics simultaneously: finite-prime CRT outside \(S\) has positive limiting product (at most four bad roots mod \(p^2\)); the \(z<p\le U^{2/3}\) tail in \(U<u\le2U\) is \(O(U/z+U^{2/3})\). For \(p>U^{2/3}\), write \(g_i(u)=kp^2\) with \(k\ll U^{2/3}\) and complete the square to \((2u+1)^2-4kp^2=-3\) or \(-27\). The fixed nonzero norm has \(U^{o(1)}\) solutions at polynomial height for each \(k\), by the usual binary factorization or quadratic ideal plus unit bound; hence this tail is \(U^{2/3+o(1)}\). The progression at \(S\) can be taken through \(u=0\) with sufficiently large fixed exponents so the finite valuations are constant.

For these parameters the two actual stripped packets \(m_1,m_2\) contain the prime-to-\(S\) parts \(G_1,G_2\) of \(g_1,g_2\) respectively. Indeed their valuations on their own lag are one, the other lag does not contain the prime, and \(c\) is a unit there after removing the factor \(m^{12}\) (which only involves \(2\)). Thus \(q=m_1m_2\gg u^4\). At \(M\asymp u^2m^4\), \(q\gg M\) and the six real leaves (in fact every raw leaf) are singleton. Also \(q/\gcd(q,3x^2)\gg u^4/m^4\) on each of the actual roots in the two pools: use the divisors \(G_1,G_2\) of squarefree \(q\), their fixed gcd with \(AB\), and the size \(O(m^4)\) of the Mahler integer coefficient at each root. Hence the individual stripped-derivative condition is also well above the paid threshold in the actual recut, for \(n\asymp\sqrt M\) and \(0<\delta\le1\). Both packet sizes are polynomially large.

**Uniqueness of the exact lag in the full bucket, not only in its chosen source rows.** The core alphabet contains the two actual pivots and all six physical slot pools. A fully private source triple on that core in this group cannot re-use the pivots and only has roots of the form \(A\) or \(B\) times a signed integer of size \(O(m^4)\). Thus the difference of its candidate lag and \(t\) is
\[
                \Delta=A^3(K_A-m^{12})+B^3 K_B,\qquad K_A,K_B=O(m^{12}).
\]
Sharing the first full native packet in the group implies \(G_1\mid\Delta\). Modulo \(g_1\), \(A^3=480u-408,\ B^3=-480u-888\); the evaluated integral remainder has size \(O(u m^{12})=o(G_1)\). It is divisible by \(G_1\), hence is zero. Its two coefficients are \(O(m^{12})=o(u)\), so they separately vanish; their two-by-two determinant is \(622080\ne0\). Thus \(K_A=m^{12},K_B=0\) and the true lag is \(t\). This uses exactly the same native packet, not equality of a substituted modulus or thinning by another probe. The sole source requirements here are the fixed pivots, actual privacy, and the first packet.

Pad to a genuinely critical-size alphabet \(n\asymp\sqrt M\) without populating another exact lag in this bucket. For its fixed genuine two pivots and fixed \(m_i,d_i\) and signs, the Pell upper from the actual supplier gives at most \(L\) other exact candidates within the \(O(M^3)\) height, independently of the padding. Choose \(\lfloor\sqrt M\rfloor\) random additional positive raw roots up to \(M\) excluding the absolute values of all core roots. For a forbidden source triple score, among fully private triples with \(3,2,1\) filler roots their possible counts before drawing are \(O(LM),O(Lm),O(m^2)\), respectively, by the nonzero binary divisor estimate or a one-root cubic cap. A zero binary factor with a filler is impossible by privacy, the positive filler tail, and the exclusion of opposite core roots. Multiplying by the sampling probabilities gives an expectation at most \(L(M^{-1/2}+m M^{-1}+m^2 M^{-1/2})=o(1)\) over the whole subpower forbidden list, so some padding introduces none of them. No assumption is made about other actual groups or the full \(T_8\) of the padded alphabet.

Thus a fully **actual** box at critical height has \(W\gg m^2=n^{2/15+o(1)}\) many unit-weight octets and its only exact \(t\) is the displayed one. The original divided two-quotient phase is constant on this box at every chosen frequency, even when both frequency orders are high. Every normalized second moment there is \(W^2\), whereas the physical self count is \(W\) and the **exact off-lag contribution is zero**. This is a power-sized same-lag calibration in the stipulated physical geometry, not a claim to refute the global conjecture or the possibility that a different genuinely off-lag acquisition follows from the full excess.

## 3. Remote physical readback

The [immutable exact-integer regression](https://github.com/Su-long-ai/math/blob/5c9a659155f107a0f7a04fdbd3e620318dc0efd2/experiments/support_adjacent_native_one_exact_lag.js) passed in [GitHub Actions job 149386397500](https://github.com/Su-long-ai/math/actions/runs/48611955694). At $u=1007,m=256$ it factors both actual packets, checks their coprimality and full exponent quotient units, and verifies both native recut equations on four fully private original octets. Their composite is $2125110115125766006426323376639>2M$; its derivative quotient is the same for all six used leaves in that fixture. With 48 explicit extra raw roots it enumerates every possible private source triple in the finite set: exactly four ordered source triples survive the two native divisibility gates and all have the same exact $t$. The original physical self is 4, the two-high-order energy is 16, and the exact off-lag contribution is 0. This finite experiment is for the identities and the real grouping; the asymptotic critical-height padding and polynomial multiplicity follow from the proof above, not from the finite count.
