# Common-product sieve for the actual AP scalar-sixth gap

This is a cross-sum payment on the six original roots in the [critical AP high-band reduction](https://github.com/Su-long-ai/math/blob/8d23878666c298c9420ac919d1e99829695c1b76/notes/support-critical-ap-highband-and-sixth-gap.md). It is not a bound on the unfiltered nonzero-defect sixth moment. The largest genuinely tested finite stocks do not approach the required contrary scale.

Let \(f\) be a fixed integral cubic, \(x=a_0+dt\), \(t\in E\subset[1,H]\), \(|E|=n\), \(1\le d\ll H\). Heights are polynomial in \(H\); use \(L=H^{o(1)}\). Put \(C_1=f'(a_0)\), \(u=(C_1,d)\), \(K=1+Hu/d\). Normalize by the exact integer map \(z=3a_f x+b_f\), with \(a_f,b_f\) the leading and quadratic coefficients of \(f\). Actual score equality is that for \(F(z)=z^3+\kappa z\), \(\kappa=9a_f c_f-3b_f^2\), where \(c_f\) is the linear coefficient of \(f\). The \(z\)'s lie in a progression of integer step \(D=3a_f d\), and their scores have not been randomized or rounded.

For an original sextuple of equal score \(w=\sum F(z_i)=\sum F(z'_i)\), let \(s=\sum z_i\), \(s'=\sum z'_i\) and
\[
 U=\prod_{1\le i<j\le3}(z_i+z_j),\qquad U'=\prod_{1\le i<j\le3}(z'_i+z'_j).
\]
Reducing the scalar AP identity modulo \(d\) after dividing the original score differences by \(d\) gives
\[
 s'=s+(Dd/u)k,\quad |k|\ll K,\qquad
 3U=G_w(s),\quad 3U'=G_w(s'),\qquad G_w(X)=X^3+\kappa X-w.                 \tag{1}
\]
The equality \(3(U'-U)=(s'-s)(s'^2+s's+s^2+\kappa)\) is exact. When \(s'\), \(w\) and the nonzero right product are recovered, all true right roots are recovered up to \(L\) choices: choose the three signed factor values of \(U'\), then invert the three pair sums by division by 2. This is the usual triple-product factorization at fixed raw sum, e.g. [Lai–Wu, §3](https://arxiv.org/pdf/2611.32210). The counting below first takes a genuine union across **all** target sums.

## 1. Global original count for a true effective shared modulus

Remove the primes dividing \(Dd/u\) from \(Q=(|U|,|U'|)\); denote the remainder \(Q_0\). Let \(\mathfrak D=-4\kappa^3-27w^2\) and define the effective period
\[
  W(Q_0)=\prod_{\substack{p^e\parallel Q_0\\p\nmid\mathfrak D}}p^e
         \prod_{\substack{p^e\parallel Q_0\\p\mid\mathfrak D}}p^{\lceil e/3\rceil}.
                                                                    \tag{2}
\]
For \(\mathfrak D=0\) use the second rule at every prime. For **every** \(J\ge1\), the total number of ordered true sextuples with \(UU'\ne0\), \(s'\ne s\) and \(W(Q_0)\ge J\) is at most
\[
                         L n^3(1+K/J).                              \tag{3}
\]
Proof: after the genuine left triple is fixed, every possible \(Q_0\) is one of the \(L\) divisors of its own fixed nonzero \(U\). At any \(p^e\parallel Q_0\), the integer \(s'\) is a root of \(G_w\) modulo \(p^e\). For \(p\nmid\mathfrak D\), separability and ordinary Hensel lifting give at most three classes mod \(p^e\). In every other case the roots occupy at most three classes modulo \(p^{\lceil e/3\rceil}\). Indeed four distinct classes there give four representatives \(s_i\) with \(v_p(s_i-s_j)\le\lceil e/3\rceil-1\). Their third divided difference in the monic cubic equals 1; each summand \(G_w(s_i)/\prod_{j\ne i}(s_i-s_j)\) has valuation at least \(e-3(\lceil e/3\rceil-1)>0\), a contradiction. No derivative condition and no exclusion of 2 or 3 is needed for this second statement. CRT thus puts \(s'\) in at most \(3^{\omega(Q_0)}\le L\) classes modulo (2), and the true stride in (1) is invertible there. Each class gives \(O(1+K/J)\) actual \(k\)'s. Now the signed-divisor recovery after (1) finishes the right triple, proving (3).

The estimate remains true with any nonzero polynomial-height integer \(V_\mathrm{left}\) computed after the three true left roots and \(Q_0\) taken to be the prime-to-stride part of \((|V_\mathrm{left}|,|U'|)\). It also allows an arbitrary source-dependent menu of \(\mathcal J\) moduli, with an extra factor \(\mathcal J\). There need not be a common \(Q_0\) on different left triples or different completions.

In the generic critical scale \(H\asymp n^{1+\eta}\), \(d\asymp n^{1-\eta}\), \(u\le L\), it suffices that \(J\ge n^{(11\eta-1)/4}\) to pay these original sextuples by \(L n^{13/4-3\eta/4}\), the mid-band target. For \(2/9<\eta<1/3\), the displayed \(J\) is **smaller** than \(H/d\), not larger. Even if only the ramified rules apply, \(Q_0\ge J^3\) suffices. The unrestricted stock with \(W(Q_0)<J\) has not been priced.

A useful source-side check on discriminant losses: if \(m\) divides a left pair-sum \(z_1+z_2\), then \(w\equiv F(z_3)\pmod m\). Consequently
\[
 \mathfrak D\equiv-(3z_3^2+\kappa)^2(3z_3^2+4\kappa)\pmod m .
\]
In particular for each \(R\ge1\) there are at most \(L n^2(1+H/R)\) true left triples having a pair-sum whose prime-to-\(D\) part shares a divisor \(\ge R\) with \(\mathfrak D\). Fix \(z_3\), use the \(L\) divisors of the displayed nonzero polynomial, and for each \(z_1\) count \(z_2\) in a single progression modulo each such divisor. The finitely many \(z_3\) with zero polynomial cost \(O_f(n^2)\). This is a **left-triple** estimate and would cost a further factor \(L K\) if used before all completions. It does not replace (3).


**Sharper ramified period for a fixed nonpure cubic.** If \(\kappa\ne0\), replace the exponents \(\lceil e/3\rceil\) in (2) by \(\lceil e/2\rceil\) at primes \(p\nmid 6\kappa\); at \(p\mid6\kappa\) use \(\max(0,\lceil(e-v_p(\kappa)-v_p(3))/2\rceil)\), with a fixed loss in the number of allowed classes. In fact at a good prime a singular root \(r\bmod p\) is nonzero and is at most double. Three mutually distinct classes mod \(p^{\lceil e/2\rceil}\) above it would give second divided difference \(x_1+x_2+x_3\equiv3r\ne0\pmod p\), whereas each summand has positive valuation. This gives at most two classes over a double root, and simple roots have exactly one lift mod \(p^e\).

At any of the finitely many fixed bad primes write \(b=v_p(\kappa)\), and first split into classes mod \(p^B\), \(B=b+v_p(3)+3\). In a class of valuation \(>b\), the first divided difference \(x_1^2+x_1x_2+x_2^2+\kappa\) has valuation \(b\); roots are in a single class mod \(p^{\max(0,e-b)}\). In the other classes the second divided difference of three representatives has exactly the fixed valuation \(v_p(3r)\le b+v_p(3)\), so the same three-class contradiction applies after this constant offset in the exponent. A class of modulus exponent zero is a single trivial class. Thus CRT supplies \(O_f(L)\) classes and (3) still applies. With no good discriminant information at all, \(Q_0\gg_f J^2\) is now enough for the mid-band receiver when \(\kappa\ne0\).

For the pure case \(\kappa=0\), \(\lceil e/3\rceil\) is needed only if \(p^e\mid w\). Otherwise a root forces \(v_p(w)=3j<e\); divide off \(p^j\) from the root and take a unit cube root mod \(p^{e-3j}\). There are at most three such classes (in the unit group also at 2 and 3), yielding period \(p^{e-2j}\) for the genuine original \(s'\). This gives an exact score-dependent period without dropping ramified true cases. The four-representative proof above remains an independent coefficient-free fallback.


**A globally cheaper discriminant-bad branch, without a ramification hypothesis.** A useful sharper general root-ball estimate is independent of the divided differences. If \(\mathfrak D\ne0\), let \(\alpha_1,\alpha_2,\alpha_3\) be the roots of \(G_w\) in a \(p\)-adic splitting field, normalized with \(v_p(p)=1\). They are all integral since \(G_w\) is monic. If \(G_w(x)\equiv0\pmod{p^e}\), pick a closest root \(\alpha_i\) in the valuation metric. For \(j\ne i\),
\[
 v_p(x-\alpha_j)\le v_p(\alpha_j-\alpha_i)
\]
by the ultrametric inequality and nearest-root choice. Summing gives \(\sum_{j\ne i}v_p(x-\alpha_j)\le v_p(\mathfrak D)/2\), since all inter-root valuations are nonnegative. Hence \(x\) lies in one of at most three balls whose intersections with the integers are single residue classes mod \(p^{\max(0,e-\lfloor v_p(\mathfrak D)/2\rfloor)}\). If \(x\) is itself a root the same conclusion is immediate. Choose the larger of this modulus and the preceding half-exponent modulus at each prime. In the fixed nonpure case the resulting effective period \(W\) thus satisfies, with bounded coefficient-dependent losses,
\[
 W\gg_f Q_0^{1/2},\qquad
 W\gg_f Q_0/\sqrt{(Q_0,|\mathfrak D|)}.                              \tag{4}
\]
With zero discriminant the second statement just restates the first.

Suppose \(Q_0\ge N\) but \(W<J\) in this improved sense. Then \(R=(Q_0,|\mathfrak D|)\gg_f (N/J)^2\). Allocate the prime powers of \(R\) among three integers \(q_i\) dividing, respectively, the three actual left pair sums \(s-z_i\); such an allocation with product \(R\) exists since \(R\mid U\). Each \(q_i\) also divides
\[
                 (3z_i^2+\kappa)^2(3z_i^2+4\kappa) .
\]
At any prime not dividing \(6\kappa\), the same prime cannot divide all three \(q_i\): then all \(z_i\equiv0\pmod p\), giving \(\mathfrak D\equiv-4\kappa^3\ne0\pmod p\). At the finitely many other primes the minimum of the three valuations is \(O_f(1)\). Indeed if all pair sums are divisible by a sufficiently high power, then \(2z_i\) are as well, forcing \(27w^2\) to be divisible by a higher power than \(4\kappa^3\); the discriminant valuation is then fixed. Strip these bounded common powers from an index of least valuation at each such prime. The remaining \(q_i\)'s have product \(\gg_f R\) and each prime occupies at most two of them. At a prime with one or two nonzero exponents \(a\ge b\ge0\) the sum of the valuations of the three pairwise least common multiples is \(2a+b\ge3(a+b)/2\). Thus **some two** \(q_i\) have \(\operatorname{lcm}(q_i,q_j)\gg_f R^{1/2}\).

Freeze the two corresponding complementary true left roots \(z_i,z_j\). Their two moduli \(q_i,q_j\) are among \(L\) divisors of the two explicit fixed nonzero values displayed above. If one value is zero, the corresponding root belongs to a fixed finite set and all those left triples cost \(O_f(n^2)\) with no modular condition. Otherwise the remaining third root is in one compatible class modulo that lcm; the stride \(D\) of its actual alphabet is coprime to it. Summing all choices costs \(L n^2(1+H J/N)\) true left triples. For each such triple, the right side still has at most \(L(1+K/\sqrt N)\) completions by the first part of (4) and the fixed left product's divisor bank, **without** using that its effective period is small. Therefore the combined cross-sum bound on the original subset \(Q_0\ge N\) is
\[
 L\left[n^3(1+K/J)+n^2(1+H J/N)(1+K/\sqrt N)\right].                \tag{5}
\]
All possible right-side product choices were counted only through the left divisors, not through an independent enumeration of right sums.

In the stated critical range let \(\delta=(1-3\eta)/4\), so the desired count is \(L n^{3+\delta}\). Take \(J=n^{2\eta-\delta}\) and \(N=n^{(13\eta-1)/3}\). Here \(J<N<J^2\), and the second term in (5) has exponent \(3+3\eta+(2\eta-\delta)-3(13\eta-1)/6=3+\delta\). Thus in the **fixed nonpure** case **all** true pairs with \(Q_0\ge n^{(13\eta-1)/3}\) are paid, without a prior lower bound on their unramified part. This is sharper than the single-source sufficient \(Q_0\ge J^2=n^{(11\eta-1)/2}\). Nothing here forces a large \(Q_0\) on the rest of the original stock.


**Keep the two divisors on the same size bin: nonpure final all-ramification threshold.** Take the actual \(Q_0\asymp V\), \(R\asymp U\) jointly, rather than multiplying the smallest possible \(R\) by the least possible right root period. The two-modulus source argument costs \(L n^2(1+H/U^{1/2})\) left triples in this bin; by (4) each has at most \(L(1+K U^{1/2}/V)\) true target completions in the same bin. If \(W<J\), then \(U^{1/2}\gg_f V/J\) while \(U\ll V\), so their product is at most
\[
 L n^2(1+K/\sqrt V+HK/V)
\]
when \(J\le K\). The cross term has exactly canceled \(U\). Dyadic summation and the \(W\ge J\) part of (3) show that, for the same critical \(J=n^{2\eta-\delta}\), it is enough to take \(N=H K/n^{1+\delta}\) up to \(L\), equivalently
\[
      Q_0\ \ge n^{(15\eta-1)/4}\quad(\text{fixed nonpure } f).
\]
This improves the conservative (5) threshold and is still an upper only on the actual large-shared-product subfamily.

**Pure analogue using primitive true root content.** Here assume \(w\ne0\) (automatic on the positive or negative AP wing). If \(w=0\), the fact that a cubic sum of three nonzero integer cubes cannot vanish is [Fermat's exponent-three theorem](https://people.math.ethz.ch/~salamon/PREPRINTS/FERMAT.pdf), so one root is zero and the other two are opposite; this is a zero-product case below. Let \(R=(Q_0,|w|)\). The exact pure periods above give
\[
                  W\ge Q_0^{1/3},\qquad W\ge Q_0/R^{2/3}.
\]
Let \(g\) be the prime-to-\(D\) part of the common gcd of the three actual left roots, and divide each by \(g\), writing \(\bar z_i=z_i/g\), \(\bar w=w/g^3\). The integer \(R_1=R/(R,g^3)\) divides the primitive pair-product and \(\bar w\). For each prime of \(R_1\) at most one primitive pair-sum can vanish mod \(p\): if two vanish, the triple is congruent to \((z,-z,-z)\) in some order, so \(\bar w\equiv-z^3\), forcing all three normalized roots to be divisible by \(p\), impossible off \(D\). This holds at 2 and 3 as well. Allocate \(R_1\) to the three primitive pair sums as three pairwise coprime factors. Each factor \(q_i\) divides \(\bar z_i^3\) for its true complementary root, by the cancellation identity mod \(q_i\); some two multiply to at least \(R_1^{2/3}\).

For \(R\asymp U\), \(g\asymp G\), freeze the first such complementary root. Enumerate its \(L\) possible divisors \(g\), then the other corresponding root, which is a multiple of \(g\), and both \(q_i,q_j\), which are among the \(L\) divisors of the two normalized cubes. The third real root is in a single class modulo \(gq_iq_j\) (the two constraints are on its normalized value, which justifies multiplication by \(g\) even when not coprime to \(q_iq_j\)). A zero frozen root can instead be paid as a separate \(O(n^2)\) left stock. For a nonzero pair the sum over physical left triples is at most
\[
 L n\,\min(n,1+H/G)\,
        \min\!\left(n,1+\frac{H}{G\max(1,(U/G^3)^{2/3})}\right)
       \ll L n(n+H^2/U^{2/3}).
\]
The product of the two raw-window lengths before adding 1 is at most \(H^2/U^{2/3}\) for both \(G\le U^{1/3}\) and \(G\ge U^{1/3}\), and the individual caps handle the single terms. Sum the \(L\) dyadic \(G\)'s. When \(Q_0\asymp V,\ R\asymp U,\ W<J\), the right side costs \(L(1+K U^{2/3}/V)\) per actual left triple and \(U^{2/3}\ge c V/J\), \(U\ll V\). This bounds the same raw bin by
\[
                 L\bigl(n^2+n^2 K/V^{1/3}+n H^2 K/V\bigr).
\]
Together with (3), the same critical \(J\) therefore pays all true pairs with
\[
      Q_0\ \ge H^2 K/n^{2+\delta}
                     \asymp n^{(19\eta-1)/4}\quad(\text{pure } f).
\]
The \(n^2 K/V^{1/3}\) term is harmless for \(2/9<\eta<1/3\). This pure result is likewise conditional on a genuinely shared value divisor and leaves the small-\(Q_0\) stock open.


**All ten signed recuts of the same physical roots.** Write the six original terms as \(F(\epsilon_i z_i)\), with signs \(+,+,+,-,-,-\). Pick any three positions for a new left triple, and negate the three remaining signed coordinates to make the right triple. The true difference \(s-s'=\sum_i\epsilon_i z_i\) is independent of the cut. A newly signed position lies in its own fixed \(+D\) or \(-D\) progression, and the entire proof uses only one such progression per position, not equal residue representatives between slots. Every bound above therefore applies to the union of the ten unordered physical cuts, with a fixed factor. In particular take two disjoint pairs of the original six positions. Their signed factors \(\epsilon_i z_i+\epsilon_j z_j\) can be placed into opposite genuine pair-products by a single recut. A sufficiently large prime-to-stride gcd of these two actual factors is thus already a globally paid event at the pure or nonpure \(N\) threshold. This is not an extra source multiplicity.

There is also a direct horizontal-divisor variant. If the true off-stride gcd of \(s-s'\) with one genuine left pair-product \(U\) is at least \(J\), enumerate it from the fixed left \(U\). It must divide the actual \(k\) in (1), regardless of the cubic's discriminant. Each such divisor directly restricts the total true \(k\) menu to \(O(1+K/J)\), so (3) holds. This includes every sufficiently large off-stride gcd of the true horizontal defect with an individual signed pair factor, by recutting. Alternatively (1) gives this divisor also divides \(U'\), since it is coprime to \(D\) and hence to 3. No analogous gcd lower bound follows from the conservation law alone.

## 2. Exact and degenerate physical subfamilies

If \(U=0\), a left pair cancels and there are \(O(n^2)\) left triples; on \(U'\ne0\) each has at most \(L K\) completions by (1) and the signed factors. If both products are zero, each isolated root takes at most three values once the other is fixed, and each opposite pair allows \(O(n)\) choices. Thus all zero-product tuples cost \(L(n^2K+n^3)\). One cross-side shared root costs \(n T_4\ll L n^3\), using the cubic difference divisor bound. A repeated root on one side also costs at most \(L n^{5/2}K^{1/2}\): the actual scalar Fourier integral uses \(F_E(2\theta)F_E(\theta)\) on that side and \(F_E(\theta)^3\) on the other, hence is at most \(L n\sqrt{T_6}\ll L n^{5/2}K^{1/2}\) by the fourth bound and (3) of the [high-band note](https://github.com/Su-long-ai/math/blob/8d23878666c298c9420ac919d1e99829695c1b76/notes/support-critical-ap-highband-and-sixth-gap.md). In the critical range \(K\le Ln\) these all cost \(L n^3\).

There is an independent sharper cost for **one exact pair-sum match** or **one exact pair-product match across sides**, apart from the already paid complementary equal-score case. Fix the two opposite isolated roots \(c,c'\), so the remaining signed score \(\ell=F(c')-F(c)\) is fixed. If \(\ell=0\), these two roots, for each first root, have at most three possible values and the remaining four-slot equal-score stock costs \(L n^2\), so \(L n^3\) covers the unqualified case. Otherwise:
* Pair sums \(T=T'\) give \(-3T(A-A')=\ell\) for pair-products \(A,A'\). Then \(T\mid\ell\) and \((x-y)^2-(x'-y')^2=-4(A-A')\ne0\), an ordinary factorization that recovers all four roots at cost \(L\).
* Pair-products \(A=A'\) instead yield \(h=T-T'\ne0\) with \(h\mid\ell\). Put \(b=\ell/h\). For each \(h\), the square of the true first gap \(v=x-y\) satisfies \(3v^2+(3T-2h)^2=4(b-\kappa)\). This is a fixed definite norm; for positive RHS it has \(L\) solutions by the elementary Eisenstein-integer norm bound, for zero at most one, and for negative none. Then recover \(T',A\) and the second roots. The true upper in either matching-pair case with \(\ell\ne0\) is \(L n^2\).

For comparison, the [Hughes–Wooley Theorem 3.4](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) supplies a planar tenth-moment method with a genuinely enforced linear equation; it does not estimate these simultaneous nonzero horizontal layers of the scalar sixth. The checked [Brandes–Hughes Theorem 1.1](https://arxiv.org/abs/2110.02366) concerns fixed full three-moment defects in an ambient interval; neither its counting measure nor its fixed defect protects the sum over all the permissible target \(s'\) here.

## 3. Actual complete finite checks, not an asymptotic counterexample

[GitHub Actions 48596864604](https://github.com/Su-long-ai/math/actions/runs/48596864604), job 149331798538, ran the [exact regression](https://github.com/Su-long-ai/math/blob/fe4b3776ff059870d7f5a2dab53048ab63021f2f/experiments/support-critical-ap-sixth-common-product-sieve.py). It checked 330 prime-power root-ball cases and 16 finite full-band AP stocks: \(H=60,\ldots,166\), positive pure and perturbed cubics, prime and composite strides, with \((C_1,d)=1\). Exactly 6,194,920 original unordered triples are enumerated, grouping by **exact** integer score and reweighting permutations exactly. The complete-stock six-root figures also bound every \(n=\lfloor\sqrt{Hd}\rfloor\) induced subset of each finite stock. The worst complete-stock numerator relative to the prescribed \(n^{13/4-3\eta/4}\) budget is <0.284, and a greedy true physical \(n\)-subset reaches <0.046. A finite sample is not a uniform upper. The follow-up [GitHub Actions 48599316892](https://github.com/Su-long-ai/math/actions/runs/48599316892), job 149340779948, passed all 330 original plus 792 refined prime-power cases and independently checked the actual left allocations and lcm inequalities in all 1,283 unordered physical cross-sum equalities in those 16 stocks.

There are genuine primitive failures of the receiver assumption. Pure \(F(z)=z^3\) at \(r=1,d=16\) has actual common score \(12045533843\) on \((1089,1249,2065)\) and \((241,337,2289)\). The actual sums differ by 1536; the product gcd is 8, all on the stride, so \(W(Q_0)=1\). For \(F(z)=z^3-7z\), actual roots \((618,2092,2796)\) and \((46,376,3148)\) share \(31249607514\) on \(r=2,d=22\), differ in raw sum by 1936 and have product gcd 16, again \(W=1\). These examples are not threshold counterexamples, but the needed genuinely shared modulus cannot be deduced from the exact factorization/congruence alone. The next discriminating step is to price or force an independent period on the original low-\(W\) stock, not to repeat the fixed-target-sum estimate.

## 4. A separate full-defect receiver, and precisely where its sum loses

For any fixed nonzero full defect \(v=(v_1,v_2,v_3)\), the six-root count is \(L n^2\), even with arbitrary true \(E\) and no scalar assumption. This follows directly from the three elementary coefficients and is uniform in polynomial-height \(v\). Define \(b_i\) by
\[
1+b_1Z+b_2Z^2+b_3Z^3
   =\exp(-v_1Z+v_2Z^2/2-v_3Z^3/3)\pmod{Z^4}.
\]
They are integers whenever there is a genuine solution, by dividing the two elementary generating series in \(\mathbb Z[[Z]]\). Fix two actual left roots \(a,b\), write \(A=a+b,\ B=ab\), and let the last unknown left root be \(x\). The target monic root cubic is
\[
 (T-x)Q(T)-D,\quad
 Q(T)=T^2-(A+b_1)T+(B+Ab_1+b_2),\quad D=Bb_1+Ab_2+b_3.
\]
If \(D\ne0\), an integer target \(y\) gives \(Q(y)\mid D\), and each signed divisor has at most two quadratic preimages. Then \(x=y-D/Q(y)\) and the target polynomial are fixed. If \(D=0\), it is a nonzero bilinear polynomial condition in \((a,b)\) because \(v\ne0\); at most \(O(n)\) actual pairs qualify, including its one possible vertical component. Each such pair and last root already fixes the target polynomial. This proves the claim. The argument, unlike the fixed-defect theorem of Brandes–Hughes, yields an \(n^2\) bound with no replacement of the alphabet by \(H\).

It does **not** yield an unconditional gain by summing the whole scalar plane. For instance in the normalized \(f(z)=z^3\), raw offset 1 and \((d,3)=1\) case, all permitted defect labels are
\[
  (v_1,v_2,v_3)=(d k,-k+d j,-3j),\quad |k|\ll H/d,\quad |j|\ll H^2/d.
\]
This already costs \(L n^2 H^3/d^2\) at the encloser size, worse than \(L n^3 H/d\) in the critical unresolved range. One can eliminate \(j\) from the necessary divisor condition without a target first-sum forecast: with \(k,a,b\) fixed, both \(Q(y)\) and \(D\) are affine in \(j\), and \(Q(y)\mid Q_jD-D_jQ(y)\), where subscripts mean the \(j\) coefficient. The right side is independent of \(j\), but it still depends on the genuine choices \((a,b,y,k)\). Controlling how often its divisors land in the necessary \(j\)-progression would be an actual cross-label improvement; its divisor bound alone merely recovers the cost \(L n^3(1+H/d)\).
