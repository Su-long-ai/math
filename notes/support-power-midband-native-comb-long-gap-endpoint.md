# Strict power-midband, native comb separation, and live long chords

This is a genuine critical-height endpoint, not an unrestricted upper and not a counterexample to a theorem which uses fixed-power eighth-moment excess. In particular, its asymptotic double-match stock is at scale \(T/P^2\) per prime, not \(T/P\).

## 1. Sharp physical midband; all nonzero shifts at the chosen prime miss

Use \(A=d[1,n]\cup\{1\}\), \(d\) prime in \([2n,3n]\), \(f(x)=x^3\). Then \(|A|=n+1\), \(\gcd(A)=1\), \(M\asymp n^2\), and \(F_A(\theta)=S_n(d^3\theta)+e(\theta)\), where \(S_n(u)=\sum_{j=1}^ne(uj^3)\). Write \(L=n^{o(1)}\). Fix \(0<\gamma<1/4\), \(R=n^\gamma\), \(V=0.8n/R\), and let \(\Omega_{\rm full}=\{V\le |F_A|<2V\}\).

The actual complete cubic inverse theorem is [Baker–Chen–Shparlinski, Lemma 5.5 and (5.4)](https://arxiv.org/html/2108.10439#S5): above \(n^{3/4+\epsilon}\), the leading phase is within \(L/(V^3W^3)\) of \(b/q\), with \(q=q_2q_3\), \(q_2\) cubefree, \(q_3\) cubefull, \(W=q_2^{1/2}q_3^{1/3}\le Ln/V\). Apply to \(V-1\) if needed. Since \(q/W^3=q_2^{-1/2}\), cubefull counting gives
\[
 \sum_{W\le X}\frac q{W^3}\ll X\log(2X).
\]
Indeed \(q_3=a^3b^4c^5\) with \(b,c\) squarefree and coprime, and \(\sum b^{-4/3}c^{-5/3}<\infty\); for each \(q_2\), there are \(O(X/\sqrt{q_2})\) choices. Summing widths over numerators, and using the measure-preserving dilation, gives \(|\Omega_{\rm full}|\le Ln/V^4\).

Conversely, take every prime \(r\in[R,1.1R]\), every primitive \(a\bmod r^3\), and the arcs \(|u-a/r^3|\le\epsilon_0n^{-3}\), for a fixed sufficiently small \(\epsilon_0>0\). Their inverse image under \(d^3\) is denoted \(\Omega_{\rm arc}\). The complete sum modulo \(r^3\) is exactly \(r^2\): averaging \(x\) over shifts \(x+jr^2\) eliminates units and every \(x\) divisible by \(r\) contributes \(1\). Thus a partial rational sum of length \(N\le n\) is \(N/r+O(r^3)\), and partial summation gives, uniformly on these arcs,
\[
 S_n(a/r^3+\beta)=r^{-1}\int_0^n e(\beta s^3)\,ds+O(r^3+1/r).
\]
The error is \(o(n/r)\) because \(r^4=o(n)\); the integral differs from \(n\) by at most \(2\pi\epsilon_0n\). These actual points all belong to \(\Omega_{\rm full}\), including the extra root contribution of size at most 1. The arcs are disjoint: reduced centres have separation \(\gg R^{-6}\), which is much larger than their radius. The prime number theorem in a fixed relative interval then gives
\[
 |\Omega_{\rm arc}|\asymp \frac{R^4}{n^3\log R},\qquad
 nV^4/L\ \ll\int_{\Omega_{\rm full}}|F_A|^8\ \ll L n V^4.
\]
In particular the fixed-power dyad genuinely contributes \(n^{5-4\gamma+o(1)}\).

Now let \(p\asymp P=n^\rho\) be prime, \(p\nmid d\), with \(3\gamma<\rho<3-6\gamma\) with fixed slack. If both \(|F_A(\theta)|,|F_A(\theta+a/p)|\ge V\), \(a\not\equiv0\bmod p\), the \(u\) angles differ by a unit \(a'/p\). Each BCS centre has \(q_i\le (Ln/V)^3<p\), so their difference cannot equal \(a'/p\). Its separation from \(a'/p\) is at least \(1/(p q_1q_2)\). The inverse widths, since \(W_i^3\ge q_i\), would give
\[
 1\le Lp(q_1+q_2)/V^3 \le Lpn^3/V^6=o(1).
\]
This is exact asymptotic zero overlap for **the full physical high set**, not the lower-bound arcs only. It applies to some superlinear prime windows too (except \(p=d\)), but the matched-stock conclusions below are only for their stated sublinear windows. It makes no assertion about all prime-power frequencies.

## 2. Proper genuine same-p long-gap double matching

Use only actual binary pairs \((dx,dy)\) with \(1\le x\le n/4\), \(3n/4\le y\le n\), with integer rounding. Their macroscopic raw gaps are \(\asymp M\). Put \(b=x^3+y^3\), so the literal score is \(d^3b\). For four such physical pairs, keep \(b_1+b_2=b_3+b_4\). The two actual four-root rows take the positive and negative pairs \((1,3)\) and \((4,2)\). Their common level and original marked displacement in divided scores are
\[
 c=b_1-b_3=b_4-b_2,\qquad k=b_3-b_2.
\]
Four pair scores in one residue class modulo \(m\) are exactly the two congruences \(m\mid c,k\). For \(m\le n^3\), the number \(W_m\) of these actual eight-slot records is \(\gg n^5/m^2\): if \(u_\beta\) binary pairs are in residue \(\beta\), their pair sums have at most \(O(1+n^3/m)\) possible exact values, so the sum of squares of representation counts is \(\gg (m/n^3)\sum_\beta u_\beta^4\gg n^5/m^2\). Actual pairs, not just distinct scalar scores, are counted.

Here are the deletion bounds. Each positive binary score has \(L\) representations by the integer factorization of \(x^3+y^3\); hence either \(c=0\) or \(k=0\) costs \(Ln^4\) even without modular restrictions. A proper four-term zero subsum contributes at most \(Ln^4\) by the fourth moment bound on each group, also with mixed signs. Three- and five-term subsums are excluded by Fermat exponent three (use the complementary subsum if needed); 2/6 reduce to repeating a root. All repeats of physical roots, even with like signs, cost at most \(Ln^{9/2}\) globally: choose the common root and bound the remaining six-slot count by \(\int|S_n|^6\le Ln^{7/2}\) using the classical fourth/eighth moments (see [Wooley, odd cubic Weyl sums](https://arxiv.org/abs/1401.7152) for the ordinary Hua bound). Once \(c\ne0\), any such record admits only \(L\) prime/window assignments dividing \(c\).

Consequently, for \(3\gamma<\rho<1/2\) (in its nonempty range), \(W_p\gg n^5/p^2\) proper true records survive at all but \(o(1)\) of the primes in the dyad. Indeed the fixed per-prime \(Ln^4\) errors are negligible, and the repeated-root bank average is \(\le Ln^{9/2}/P\). There are \(\gg P/L\) actual primes. Separately, for a **single** condition \(p\mid k\), Jensen in each exact common level gives the lower \(1/p\) times the unmarked stock; that is not this double condition and does not imply a per-prime \(T/p\) double-match claim. Finally \(T_8(A)\asymp n^{5+o(1)}\), by this long-gap construction with \(m=1\), the complete Hua bound, and Minkowski for the extra root.

## 3. The same midband also has positive genuine Fourier weight on both marked readings

Assume \(0<\gamma<1/16\), \(3\gamma<\rho\), and \(\rho+5\gamma<1/2\), all fixed. In §2 take \(m=pr^3\) with \(r\) one of exactly the primes making the \(\Omega_{\rm arc}\) centres. The same argument yields \(\gg n^5/(p^2r^6)\) original long-gap records with \(pr^3\mid c,k\), for all but \(o(1)\) of pairs \((p,r)\). Zero/subsum errors \(Ln^4\) are negligible because \(\rho+3\gamma<1/2\); repeat errors averaged in the actual product prime bank are \(\le Ln^{9/2}/(PR)\) because each nonzero \(c\) has only a bounded number of prime divisors in either window. This is negligible because \(\rho+5\gamma<1/2\). No selected record is used to choose the arc law.

Let \(\nu\) be uniform on precisely this physical \(\Omega_{\rm arc}\), **not** on \(\Omega_{\rm full}\). For a true lag \(d^3h\), \(0<|h|\ll n^3\), its (real) coefficient is exactly
\[
 \widehat\nu(d^3h)=
 \operatorname{sinc}(2\pi\epsilon_0h/n^3)
 \frac{\sum_r (r^3{\bf1}_{r^3\mid h}-r^2{\bf1}_{r^2\mid h})}
 {\sum_r\varphi(r^3)} .
\]
The dilation removes \(d^3\); subtract all multiples of \(r\) from the full residue sum to obtain the displayed Ramanujan sum. The sinc factor is at least 0.99 with a sufficient fixed choice of \(\epsilon_0\). If one bank \(r^3\mid h\), the positive term \(\asymp R^3\) dominates the total negative \(O_\gamma(R^2)\), since an actual nonzero \(h\) has only \(O_\gamma(1)\) possible bank divisors. Thus both \(\widehat\nu(d^3c)\) and \(\widehat\nu(d^3k)\) are \(\gg R^{-1}\) on these same proper prime-marked records. Suppressing the auxiliary \(r\) mark costs at most \(L\), not an unbounded number of labels.

In summary there is a strict power-midband with positive true signed two-reading weight, actual same-\(p\) large-gap records, and no large-large nonzero \(a/p\) overlap at all. This excludes an implication which only needs such positivity and the correct endpoint scale. It does **not** exclude a quantitative implication from fixed-power original excess or from a high band carrying all but a subpower factor of that excess.

## Scope of recent alternatives

The primary versions of [Maldague, Theorems 1–2 and Proposition 6.8](https://arxiv.org/html/2612.07774v1) and [Lai–Wu v2, Theorem 1.1 and Propositions 2.2–2.4](https://arxiv.org/html/2611.32210v2) do not supply a replacement arbitrary sparse scalar upper for this interface. The former high threshold is \(\sqrt N\|b\|_4\), above the maximum \(n\) for a critical-shell indicator at \(N\asymp n^2\); its short-gap angular sectors are not arbitrary macroscopic gaps. The latter v2 improves the two-mode exponent to 7/15, but the true first raw moment is still fixed throughout. Its graph selection explicitly records that first coordinate (and its rescaled prime horizontal steps), and is not a scalar bound after dropping it. No smooth/full-kernel theorem has been asserted for arbitrary sparse weights.


## 4. Quantitative all-unit suppression on the signed arc population

On the very same physical \(\Omega_{\rm arc}\), every nonzero \(a/p\) rotation in the window of §3 in fact loses at least a square root of \(P\) in amplitude:
\[
 |F_A(\theta+a/p)|\ll V/\sqrt{P},\qquad \theta\in\Omega_{\rm arc}.
\]
The shifted leading phase has reduced denominator \(p r^3\). By CRT the complete sum is a product of a prime-cube sum of modulus \(r^2\) and a unit cubic sum modulo \(p\). The latter is 0 when \(p\equiv2\pmod3\), since cubing permutes residues; otherwise it is the sum of the two nonprincipal order-three Gauss sums and has modulus at most \(2\sqrt p\). At any length \(N\le n\), complete periods plus one tail therefore give a mean term of magnitude at most \(2N/(r\sqrt p)\) and error \(O(p r^3)\). The same partial summation as in §1 gives \(O(n/(r\sqrt p)+p r^3+1)\) for the true rotated value, including the singleton. The tail is negligible since \(3\rho/2+4\gamma<1\), as follows from the stricter §3 inequality. On the \(p\equiv2\pmod3\) subbank the stronger pure-tail bound \(O(p r^3+1)\) holds. These are upper bounds on rotated samples taken from the **same arc law** used for the positive marked coefficients, with no new \(\theta\) selection. In particular for any fixed \(a_1,a_2\ge0\), replacing one factor of a two-angle product by its literal nontrivial prime rotation costs \(P^{-a_2/2}\) relative to \(\mu_{\rm arc} V^{a_1+a_2}\) in absolute integral, despite the positive double reading in §3.

## Independent GitHub verification

[The exact-source workflow passed](https://github.com/Su-long-ai/math/actions/runs/48883014750/job/150329281370) with [fixture](https://github.com/Su-long-ai/math/blob/09d3395fd8731db2ba4b7d372bd0182b6594a930/experiments/support-power-midband-native-comb-long-gap.js). It checked 1,604 actual complete prime-cube sums, 18 nonprincipal rational-arc samples at two different prime cubes, all 288 physical unit rotations at \(p=17\), and 254 nontrivial proper subsums of one original eight-distinct-root record. The actual test alphabet was \(42881[1,42875]\cup\{1\}\); the retained threshold was 5573.75, high sample minimum 6125.68, and maximum sampled shifted magnitude 74.40. The two literal positive signed arc coefficients for the clean physical long-gap record were 0.12944 and 0.25381. The finite record checks genuine macroscopic gaps, not the narrower sectors used for the asymptotic count in §2; and neither the finite sample nor any fitted exponent substitutes for the all-angle BCS argument.


## 5. The physical denominator transition is sharp on this very arc law

The separation in §1 applies to a genuine unit rotation \(a/B\), more generally, when \(d\) is a unit modulo \(B\), some prime divisor of \(B\) exceeds \(L(n/V)^3\), and \(B\ll L^{-1}V^6/n^3\) with fixed-power slack. Then the reduced denominator \(B\) cannot divide \(q_1q_2\), and exactly the same integer separation proof works with \(B\) replacing \(p\).

Conversely choose two different true arc primes \(r,s\) from §1, and \(B\) coprime to \(d r s\). Let \(Q=r^3s^3\) and solve \(vB-a'Q=1\). Thus \(v\) is a unit modulo \(Q\), \(a'\) is a unit modulo \(B\), and \(v/Q\) is, modulo one, a difference of primitive centres of denominators \(r^3,s^3\). Choose physical \(a\) with \(d^3 a\equiv a'\pmod B\). The centre discrepancy after this literal \(a/B\) is exactly \(1/(BQ)\). If \(BR^6\gg n^3\) with sufficiently large constant, the two actual arc intervals overlap at this rotation on measure \(\gg n^{-3}\), preserved by the physical \(d^3\) dilation. The exact above/below scale for this arc law is consequently \(B\asymp n^{3-6\gamma}\) up to subpower factors. In particular a superlinear \(p\) may already yield such a positive overlap at \(B=p^3\); absence at \(p\) does not imply absence for \(p^3\). The above-threshold construction provides a unit numerator for each \(B\), not for an arbitrary prescribed label or for the maximizing coefficient of a different stock.

[The follow-up physical regression also passed](https://github.com/Su-long-ai/math/actions/runs/48883524892/job/150331056286) on [pinned source](https://github.com/Su-long-ai/math/blob/d7b4215f3763a3dc99cd3a387c59150e250e7ee0/experiments/support-power-midband-native-comb-long-gap.js). The very same proper octet has valuation exactly one on both nonzero readings at $p=29$. Eighteen selected physical unit shifts at depths 1–3 had max 457.09, below 5573.75, while the exact integer construction with $B=29^8=500246412961$ and physical numerator 390512172054 gave two actual high values 6125.91 and 8575.99. The check uses exact modular centring, not subtraction of close floating-point angles.
