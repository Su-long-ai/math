# A mixed cubic moment for actual triple cube-class means

This is a refinement of [weighted-original-triple-class-mean.md](weighted-original-triple-class-mean.md). In its notation \(F(T)=T^3+kT\) with fixed \(k\ne0\), \(D=dV^3\ne0\), and the three nonzero signed pair sums are
\[
 u_i=e_i t_i^3,\qquad e_i>0\text{ cube-free},\qquad e_1e_2e_3=d c^3,\qquad c\ge1.
\]
All phase variables, coefficients and moduli below have polynomial height in \(M\). Subpower assumptions mean a bound \(M^{o(1)}\) uniformly in the selected family; every such loss is absorbed in \(M^\eta\). We count true roots, and \(n\asymp M^{1/2}\) in the exponent statements. Remove a fixed finite head if necessary so that signed endpoint scores are injective and \(F(X)+F(Y)\ne0\) whenever \(X+Y\ne0\).

## 1. Uniform mixed moment with a composite clean divisor

Order the cube coefficients \(e_1\le e_2\le e_3\) and put \(N_i=\max\{1,C_P(M/e_i)^{1/3}\}\) (integer rounding makes no difference). Let \(q\mid e_3\) be cube-free and \(\gcd(q,e_1e_2)=1\). Set \(P_N(\alpha)=\sum_{|t|\le N}e(\alpha t^3)\). Then
\[
 \int_0^1 |P_{N_1}(e_1\alpha)P_{N_2}(e_2\alpha)P_{N_3}(e_3\alpha)|^2\,d\alpha
 \ll_\eta M^\eta\left[
 N_1N_2N_3+\frac{N_1^2N_2^2}{q}
       +N_1^{3/2}N_2(1+q/N_1^2)^{1/2}\right].
 \tag{1}
\]
No size assumption on a prime factor of \(q\) is needed.

Indeed, orthogonality gives \(e_1\Delta_1+e_2\Delta_2+e_3\Delta_3=0\) with \(\Delta_i=t_i^3-t_i'^3\). If \(\Delta_3=0\), choose its common \(t_3\) and either \(\Delta_1=\Delta_2=0\), or choose the pair of cube inputs in the shorter interval \(N_2\) and use the divisor bound for its nonzero counterpart difference. This gives \(O(M^\eta N_1N_2N_3)\). If \(\Delta_3\ne0\), fix the first two pairs and count divisor-many \((t_3,t_3')\) for their nonzero required difference. The first two pairs satisfy a congruence modulo \(q\), so it suffices to bound
\[
 \frac{1}{q}\sum_{\alpha\in(1/q)\mathbb Z/\mathbb Z}
       |P_{N_1}(e_1\alpha)|^2|P_{N_2}(e_2\alpha)|^2.
 \tag{2}
\]

For any cube-free \(s\) and unit \(b\bmod s\), orthogonality over \(a\bmod s\) gives
\[
 \frac1s\sum_{a\bmod s}|P_N(ba/s)|^2
 \ll_\eta M^\eta(N+N^2/s).
 \tag{3}
\]
For completeness, let \(g\) be the product of those primes \(p\) with \(p^2\parallel s\) which divide one given \(t\). Counting \(t'^3\equiv t^3\bmod s\), a square-prime factor of \(s\) contributes pitch \(p\) if \(p\mid t\), and pitch \(p^2\) otherwise. In the second case the number of residue classes is bounded: for \(p\ne3\) this is simple Hensel lifting on units, while \(p=3\) gives at most three unit roots modulo \(9\). At exponent one there are always at most three roots over the field. Thus \(t'\) lies in \(O(3^{\omega(s)})\) classes modulo \(s/g\). There are \(O(1+N/g)\) choices of \(t\) in this group, giving \(O(M^\eta(1+N/g)(1+Ng/s))\) pairs, at most \(O(M^\eta(N+N^2/s))\). Sum over subpower-many \(g\)'s.

For \((a,s)=1\), completion gives
\[
 |P_N(a/s)|\ll_\eta M^\eta(N/\sqrt s+\sqrt s).
 \tag{4}
\]
Indeed the complete cubic-plus-linear sum is \(O(M^\eta\sqrt s)\). At a prime \(p>3\) this is the degree-three case of the [Weil–Deligne bound, as stated in Katz's *Estimates for Mixed Character Sums*, §1](https://web.math.princeton.edu/~nmk/charsum15.pdf); at \(p^2\), write \(t=t_0+py\), sum over \(y\bmod p\), and keep only the at most two solutions of \(3a t_0^2+b\equiv0\bmod p\). Each contributes at most \(p\), and \(p=2,3\) cost an absolute factor. Chinese remaindering and the Fourier completion of the final incomplete period cost \(M^{o(1)}\).

Group (2) by reduced denominator \(s\mid q\). The numerators \(e_i a\) are units. For \(s\le N_1\), (4) bounds the first squared sum by \(M^\eta N_1^2/s\); using (3) for the second, this group's contribution to (2) is at most \(M^\eta N_1^2N_2^2/q\). For \(s>N_1\), the classical cubic Weyl inequality
\[
 |P_N(a/s)|\ll_\eta M^\eta N(s^{-1}+N^{-1}+s/N^3)^{1/4}
\]
bounds the first squared sum by \(M^\eta N_1^{3/2}(1+q/N_1^2)^{1/2}\). The exact rational phase satisfies the usual rational-approximation hypothesis. The numerator average (3) for the second sum costs at most \(M^\eta N_2\) since \(s>N_1\ge N_2\). The factor \(s/q\le1\) and the divisor count prove (1).

The entire part of \(e_3\) on primes absent from \(e_1e_2\) is an admissible \(q\). If \(d=a b^2\) with \(a,b\) squarefree coprime, it satisfies
\[
  q\ge e_3/(b c^2).
 \tag{5}
\]
For a prime shared with another factor, if \(p\nmid c\) then the sum of the exponents in the three \(e_i\)'s is exactly two and \(p\mid b\). If \(p\mid c\) then its exponent in \(e_3\) is at most two, paid by \(c^2\).

One actual signed root has doubled value \(u_1+u_2-u_3\), up to permuting the role. For fixed \(e_i\)'s, Cauchy–Schwarz over its at most \(n\) actual doubled values, followed by (1), bounds the number of true triples by \(\sqrt n\) times the square root of the mixed moment. This uses only one actual root constraint but does not replace that root by the full interval \(O(M)\). The signs in this linear combination do not change the moment. Ordered pair sums determine the roots linearly.

## 2. Full limited-cancellation branch up to radical \(M^{11/14}\)

In this section require \(c\le M^{o(1)}\). For each \(d\), splitting into individual \(c\)'s and ordered factorizations \(e_1e_2e_3=d c^3\) costs subpower. Also partition the three coefficient magnitudes into dyadic ranges. Compare fibres in the same separate branch using the elementary sum-of-squares inequality; only subpower-many pieces are involved. At one such group use exponent notation
\[
 \operatorname{rad}(d)\asymp M^\rho,\quad b\asymp M^\beta,\quad
 e_i\asymp M^{x_i},\quad x_1\le x_2\le x_3,\quad
 x_1+x_2+x_3=\rho+\beta+o(1).
\]
There are \(O(M^\rho)\) classes in the dyadic ranges of \(a,b\). The radical-stride pointwise bound (equation (2) in the prior note) contributes \(M^{(1-\rho)/3+o(1)}\) per exact level, as \(\rho<1\). All exponent inequalities below suppress subpower slack.

* The case \(\rho\le1/2\) is already unconditional by the prior small-radical result.
* If \(\beta\ge\rho-1/2\), use at most \(M^\eta M d^{-1/3}\) total triples at each \(d\), by enumerating \(D\). With the number of classes and fibre bound, the exponent is \(4/3+\rho/3-\beta/3\le3/2\).
* If \(x_3\ge2\rho-1\), first enumerate a pair sum of class \(e_3\), costing \(N_3\), then choose one of its actual endpoints and pin the other. The two remaining pair sums are in prescribed classes and have a fixed nonzero difference between the already chosen distinct signed endpoints. The pure cubic norm bound gives divisor-many choices. Thus total mass per \(d\) is \(M^\eta nN_3\), giving total energy exponent \(7/6+2\rho/3-x_3/3\le3/2\).

It remains that \(\beta\le\rho-1/2\) and \(x_3\le2\rho-1\). In (1), relative to \(N_1N_2N_3\), the two possible losses are \(M^{\mu_1+o(1)}\) and \(M^{\mu_2+o(1)}\), with
\[
 \mu_1=(1-\rho-x_3+2\beta)/3
       \le (3-4\rho+5\beta)/9,\qquad
 \mu_2=(2x_3-x_1-1)/6+\tfrac12\max(0,x_3-2/3+2x_1/3).
\]
Here (5) bounds the first loss, and \(q\le e_3\) bounds the second. Before either square-root loss, the Cauchy triple count, class count and fibre bound give energy exponent
\[
 B_0=13/12+\rho/2-\beta/6,
\]
using \(\sqrt{N_1N_2N_3}\ll_P M^{1/2}d^{-1/6}c^{-1/2}\). For \(\mu_1>0\),
\[
 B_0+\mu_1/2\le5/4+5\rho/18+\beta/9
                  \le43/36+7\rho/18\le3/2
 \quad(\rho\le11/14).
\]
For a positive \(\mu_2\) when the maximum term is off, \(\mu_2\le(4\rho-3)/6\), yielding \(B_0+\mu_2/2\le5/6+5\rho/6<3/2\) at \(\rho\le11/14\). When the maximum is on, \(\mu_2=(5x_3+x_1-3)/6\). Because \(x_1\le(\rho+\beta-x_3)/2+o(1)\) and \(x_3\le2\rho-1\), this is at most \((19\rho+\beta-15)/12+o(1)\); the combined exponent is at most \(11/24+31\rho/24-\beta/8+o(1)<3/2\) at \(\rho\le11/14\). If both losses are absent, \(B_0<3/2\) itself.

Consequently, with subpower cancellation \(c\) and pairwise distinct signed roots, the unshifted actual sixth energy in the entire radical range \(\operatorname{rad}(d)\le M^{11/14}\) is \(O(M^\eta n^3)\). The Young reduction of the prior note gives the marked eighth-moment \(O(M^\eta n^5)\) for both triple sides in this separable restriction.

## 3. Full Hensel pitch and bounded largest coefficient reach \(M^{5/6}\)

In addition to subpower \(c\), restrict to \(\max e_i\le M^{1/2+o(1)}\) and to triples for which \(S\) is a simple root modulo every \(p\) such that \(p^2\parallel d\). The latter is a restriction on individual triples, not a claim that all residue roots at a label are simple. It allows the full pitch \(d\) for the fibre. If \(d\ge M\), the pitch already closes the count pointwise. Otherwise \(d\le M\) gives \(3x_3+2x_1\le2x_3+(\rho+\beta)+o(1)\le2+o(1)\), so \(q\le N_1^2 M^{o(1)}\), and \(N_3\ge \sqrt{N_1}M^{-o(1)}\). The last term of (1) is therefore bounded by the diagonal up to subpower. Equations (1) and (5) give mass at most
\[
 M^\eta n^{1/2}M^{1/2} d^{-1/6} c^{-1/2}
 \big[1+M^{1/6}d^{-2/9}b^{1/2}c^{1/3}\big]
\]
for each coefficient allocation. Indeed \(N_1N_2/(qN_3)\ll_P M^{1/3} d^{-4/9} b c^{2/3}\) follows using \(e_3\ge d^{1/3}c\).

Amplify this mass by the fibre bound \(M^\eta(M/d)^{1/3}\) and sum over radical at most \(R\). The main sum of \(d^{-1/2}\) is \(O(R^{1/2}\sum_b b^{-3/2})\). The error sum of \(d^{-13/18}b^{1/2}\) is \(O(R^{5/18}\sum_b b^{-11/9})\). At \(R=M^\rho\) the resulting critical exponents are \(13/12+\rho/2\) and \(5/4+5\rho/18\), both at most \(3/2\) when \(\rho\le5/6\).

For larger \(e_3\), the elementary one-pair enumeration of §2 with full pitch gives exponent \(7/6+2\rho/3-(x_3+\beta)/3\). It still closes the shapes with \(x_3+\beta\ge2\rho-1\). Moderate unbalanced coefficients between these two sufficient conditions are not claimed harmless at \(\rho=5/6\); nor do we assert full Hensel pitch at critical square-prime residue roots.

## 4. A separate \(n^5\) branch from the actual triple gcd

Suppose \(g=\gcd(X,Y,Z)\ge G\) with \(G\ge M/n^{3/2}\). This branch has no restriction on \(c\) or \(d\). On triples of **exact** gcd \(g\) let \(n_g\) count the available actual signed root magnitudes divisible by \(g\), \(Q\asymp_P M/g\), and use \(S=gS_0,\ L=gL_0,\ V=gV_0\). The last follows from \(g^3\mid D=dV^3\) and \(d\) cube-free. After dividing the score equation by \(g\) it is
\[
 g^2 S_0^3+kS_0-L_0=3d g^2 V_0^3,\quad
 |S_0|\ll_P Q,\quad |dV_0^3|\ll_P Q^3 .
\]
For this fixed \(g\), split \(d=d_0 d_1\), where \(d_0\) has prime support in \(g\) and \(\gcd(d_1,g)=1\). There are at most \(3^{\omega(g)}\) possible \(d_0\)'s. Modulo each prime dividing \(d_1\), the polynomial in \(S_0\) is cubic with invertible leading coefficient and has at most three roots. Hence the radical progression for \(d_1\) works, with the same absolutely irreducible unequal-box curve proof (the leading and linear coefficients remain nonzero). The ambient total mass per \(d\) is at most \(M^\eta Q d_1^{-1/3}\) by enumerating \(V_0\) and factoring \(D/g^3\). The optimized radical-mean proof of the prior note, with \(Q\) and \(Q^3\) in place of \(M\) and \(Y\), gives
\[
 \mathcal E_g\ll_P M^\eta(n_g^3+Q^{5/6}n_g^{3/2}).
\]
Independently \(\mathcal E_g\ll_P M^\eta n_g^4\), since at fixed score one actual root can be chosen then the nonzero two-root score has only divisor-many lifts. Combining square roots,
\[
 \mathcal E_g^{1/2}
 \ll_P M^\eta[n_g^{3/2}+\min\{n_g^2,Q^{5/12}n_g^{3/4}\}]
 \ll_P M^\eta(n_g^{3/2}+Q^{1/3}n_g).
\]
The final inequality uses \(n_g\le Q^{1/3}\) for the first term inside the minimum, and its complement for the second.

For all \(g\ge G\) together, use Minkowski on the vector indexed by \((d,L)\), not a requirement of equal gcd in the two triples. Each nonzero actual root has only divisor-many \(g\)'s, so \(\sum_g n_g\ll_P M^\eta n\), and
\[
 \mathcal E^{1/2}\ll_P M^\eta(n^{3/2}+(M/G)^{1/3}n)
 \ll_P M^\eta n^{3/2}.
\]
Thus this entire actual-gcd branch, even with different gcds on the two sides, is another marked \(n^5\) cut. At critical size the threshold is \(G\asymp M^{1/4}\). Pairwise cancellation supported only on one or two pair-sum factors does not in general force this all-root gcd.

## 5. Large carry primes counted jointly from two actual roots

The large-cancellation factor need not have one dominant prime or one common directed orientation. Let \(C_0\) be the product of the odd primes \(p\mid c\) which divide exactly two of the three **actual** pair sums. For such a prime the \(e_i\)-valuations are \(2,1,0\) or \(2,2,0\), in some order; hence \(v_p(c)=1\). Choose one squared factor, meaning a pair sum divisible by \(p^2\), and one other factor divisible by \(p\). If instead a prime of \(c\) divides all three actual pair sums, every pair sum is divisible by \(p^{v_p(c)}\): for \(v_p(c)=1\) this is the assumption, and \(v_p(c)=2\) forces all three \(e_i\)-valuations to be two. Ignore the \(p=2\) contribution, which is a fixed factor at most four.

There are three choices for the unknown third root after exposing the other two. At every \(p\mid C_0\) the two selections of unknown endpoint on the squared edge impose pitch \(p^2\), and the third selection imposes pitch \(p\) through the other edge. At other odd primes of \(c\), each possible selection imposes pitch \(p^{v_p(c)}\). Thus the product of the three resulting CRT pitches is at least a fixed constant times \(c^3C_0^2\). Select the unknown slot for which the pitch is largest; it is at least a constant times \(cC_0^{2/3}\).

For each exposed pair of actual signed roots \(X,Y\), the prime support of \(c\) is known to be contained in that of the nonzero integer \((X+Y)(X-Y)\): if the completely known pair sum does not vanish modulo \(p\), both constrained pair sums involve the unknown root, whence \(p\mid X-Y\). The exponent \(v_p(c)\) is at most two. Consequently the choices of \(c\), its prime-by-prime orientation marks, and the resulting CRT congruence cost \(M^{o(1)}\), even if \(c\) is numerically large. For all triples with \(cC_0^{2/3}\ge Q\), the total actual mass is therefore
\[
 O_{P,\eta}\big(M^\eta n^2(1+M/Q)\big).
\]
This does not fix \(d,L\) or assume any sharing of carries between the paired triples.

Restrict also to \(\operatorname{rad}(d)\ge M^\rho\) with \(1/2\le\rho\le1\). The prior radical-stride fibre cap is \(M^{(1-\rho)/3+o(1)}\). Multiplying by the total mass shows that this entire weighted-six branch has energy \(O(M^\eta n^3)\) at critical density if \(Q\ge M^{5/6-\rho/3}\). For example if \(C_0=c\) up to a fixed factor, it is enough that \(c\ge M^{(5-2\rho)/10}\), which is \(M^{7/20}\) at \(\rho=3/4\). More generally, \(c/C_0\) divides a fixed factor times the gcd of all three pair sums and therefore is at most a fixed factor times \(\gcd(X,Y,Z)\). After the preceding gcd cut, the condition \(c\ge M^{9/20}\) suffices at \(\rho=3/4\) even with all-pair shared primes. There is still an intermediate-cancellation range, and this argument is not a licence to assume a small common carry across competing triples.
