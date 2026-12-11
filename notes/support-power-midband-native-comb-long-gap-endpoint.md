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

The primary versions of [Maldague, Theorems 1–2 and Proposition 6.8](https://arxiv.org/html/2612.07774v1) and [Lai–Wu, Theorem 1.1 and Proposition 2.8](https://arxiv.org/html/2611.32210v1) do not supply a replacement arbitrary sparse scalar upper for this interface. The former high threshold is \(\sqrt N\|b\|_4\), above the maximum \(n\) for a critical-shell indicator at \(N\asymp n^2\); its short-gap angular sectors are not arbitrary macroscopic gaps. The latter two-mode restriction does not permit dropping a true linear-score equation, and the normalized short horizontal chord condition in Proposition 2.8 does not include these lengths. No smooth/full-kernel theorem has been asserted for arbitrary sparse weights.
