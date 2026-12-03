# Infinite exact fixed-companion-gap leaf banks, and why their singular branch is already cheap

**Genuine fixed nonzero exact carry and true private roots, not a residue-only template.** There are infinitely many native primes \(p\asymp n\) with actual pure and nonpure cubic examples that have \(\gg p\) same-exact-level leaves at one fixed true boundary root and one fixed true companion chord gap, on the live full CP47 chart. The nonpure polynomial \(f(X)=X^3-3X\) can use \(p\equiv2\bmod3\). Their generating curves are singular. More generally all live exact singular fixed-boundary/fixed-companion-gap records are globally paid at \(n^{2+o(1)}\) records, so these examples do not supply a target-scale scalar counterexample or a roster for the arbitrary hard corpus.

## 1. A true exact common-gap polynomial family

For \(f_k(X)=X^3-3k^2X\) and positive integers \(a,c\), put
\[
 B(u)=6cu^2+2k,\qquad M(u)=6cu^3+3ku,\qquad
 d_1=(a,B(u)),\quad d_2=(M(u)-c,M(u)+c).
\]
The companion gap is exactly \(-2c\). The identity \(6cM(u)^2-f_k(B(u))=-2k^3\) by expansion shows that the actual oriented level is
\[
 f_k(a)-f_k(B(u))-f_k(M(u)-c)+f_k(M(u)+c)
     =f_k(a)+2f_k(c)-2k^3.
\]
No variable \(u\) remains in this exact integer carry. The four roots are positive on the stated growing ranges; for \(k=0,1\) they lie on the same increasing real tail.

To obtain a true source with a different boundary, let integer \(s>4\) and use two different pairs
\[
 a=s^2+4s-1,\quad a'=s^2-4s-1,\quad
 c=(s-1)^2,\quad c'=(s+1)^2 .
\]
Writing \(m=s^2-1,\ y=2s,\ N=s^2+1\), the equality \(N^2=m^2+y^2\) gives
\((m+2y)^3-(m-2y)^3=2[(N+y)^3-(N-y)^3]\). Also
\((a-a')+2(c-c')=0\). The two genuine families therefore have the **same** exact carry for every \(k\):
\[
 T_k(s)=f_k(a)+2f_k(c)-2k^3
       =f_k(a')+2f_k(c')-2k^3
       =3s^6+75s^4-(15+9k^2)s^2+1-3k^2-2k^3 .
\]

## 2. Infinitely many marked primes and live original graph phase

For \(k=0\) observe \(T_0(0)=1\); if it had only finitely many prime divisors over all large integer \(s\), taking \(s\) divisible by all those primes would give a value \(>1\) divisible by none. In fact all sufficiently large \(p\mid T_0(s)\) are split, \(p\equiv1\bmod3\): inert cubing would force \(a/c=a'/c'\bmod p\), but \(ac'-a'c=4s(3s^2+1)\), and \(T_0\) has no common root with either factor. For \(k=1\), \(T_1(s)\equiv2\bmod3\). If only finitely many odd inert primes occurred, make \(s\) divisible by them and by \(4\). They cannot divide \(T_1(s)\), and the \(2\)-valuation is exactly two; for large \(s\) the positive \(T_1(s)\equiv2\bmod3\) still requires an odd inert prime. Thus there are infinitely many native inert primes in the nonpure case.

For each chosen prime take \(s\) in its original residue class with \(5\le s\le p+5\), so \(a,a',c,c'=O(p^2)\). Exclude the finitely many prime divisors of the nonzero polynomial resultants between \(T_k\) and the blockers
\[
 a,\ a',\ c,\ c',\ c-c',\ f_k(a),\ f_k(a'),\
 f_k(a)-f_k(a'),\ f_k(a)+f_k(a') .
\]
For \(k=0,1\) these coprimality claims over \(\mathbf Q[s]\) are checked by exact primitive pseudo-division in the regression. No uniform claim over other \(k\) is needed. Thus the two native boundaries are distinct with distinct signed scores, and both gaps are nonzero and different. From the \(a',c'\) family choose one true source with its parameter \(u_0\ne0\) modulo \(p\), source companion centre \(m_0=M_{c'}(u_0)\ne0\bmod p\), and all private raw/score flags including avoidance of the first family's anchor; these are only fixed-degree polynomial exclusions.

For the \(a,c\) target family, the first port with fixed target endpoint \(a\) and variable other endpoint \(B(u)\) has its usual nonzero denominator test, with leading coefficient proportional to \(a-a'\), a unit. Its target-first score contrast with the source anchor is also nonzero. In the second port the source and target gaps are \(-2c'\) and \(-2c\); their difference is a unit. For its crossed cofactor denominator in the target companion centre \(M\), the polynomial is
\[
 2[(c'-c)(M^2+Mm_0+m_0^2+c^2+cc'+c'^2+\kappa)
   +(M-m_0)((2c+c')M+(c+2c')m_0)] .
\]
Its \(M^2\) coefficient is \(2(c+2c')\); in the possible zero case the \(M\) coefficient is \(12c'm_0\ne0\). This proves the denominator is not identically dead. The companion numerator has its genuine quadratic leading coefficient from \(j_2^2 B_f(M-c,M+c)\); every other old unit flag removes only \(O(1)\) parameters. The source-to-target/target-to-source directions are exactly the two ports of the [original literal phase ledger](support-full-graph-hq-fixed-physical-boundary-fibre.md), with no new gauge condition.

The varying target raw roots and their scores are polynomials in \(u\) of degrees \(\le3\) and \(\le9\). Within a record their signed collisions and coincidences with the fixed roots are bounded-degree nonidentities. For example the score difference of the two companion roots is quadratic in \(M(u)\) with nonzero leading term and their score sum is cubic in \(M(u)\); the first variable target root has score degree six rather than nine. Even when the cubic is not injective on the entire field, greedily avoiding each previously used signed raw root and score forbids only \(O(1)\) further parameters per selected leaf. Thus a fixed positive fraction of the \(p-O(1)\) admissible parameters yields physically private variable roots and score values (apart from the deliberately common target boundary). Their \(\gg p\) leaves all have the same actual boundary \(a\), actual gap \(-2c\), and actual nonzero common carry \(T_k(s)\). True root heights are \(O(p^5)\) and the number \(n\) of roots is \(\asymp p\). This is a root-count-scale existence result, not historical first-prime fixed ratio \(p\asymp M\).

## 3. The singular exact template class cannot carry target-scale mass

Consider more generally an integral depressed cubic \(f(X)=X^3+\kappa X\), a real fixed actual boundary \(a\), an exact companion gap \(\ell=c-d\ne0\), midpoint \(m=(c+d)/2\), and a true nonzero carry \(t\). At the exact level the companion-gap leaf plane is
\[
 f(b)+3\ell m^2=f(a)-t-\ell^3/4-\kappa\ell .
\]
An affine singular point has \(m=0\) and \(f'(r)=0\) at \(b=r\), with the right side \(f(r)\). The projective cubic has its usual smooth point at infinity (after homogenizing, the derivative in the third coordinate there is \(3\ell m_{\infty}^2\ne0\)), so this is the full singularity criterion. In the actual rational plane the corresponding critical value must be rational; for the monic integral depression it is integral if it exists. Equivalently \(r=0\) when \(\kappa=0\), or \(r\) is one of the two integral rational critical points of the polynomial. Thus in the singular lane
\[
 3\ell(2m)^2=4(f(r)-f(b)).
\]
The right side is nonzero on the live signed-private chart: otherwise \(m=0\) gives \(c=-d\), a repeated signed root or a disallowed tail. Each genuine \(b\) now gives only divisor-many \(\ell\), and each such \(\ell\) fixes \(m^2\) and hence at most two ordered companion roots. There are \(M^{o(1)}n\) true triples \((b,c,d)\), independent of \(a\) and \(t\). Allow all \(n\) actual boundary roots: this is \(M^{o(1)}n^2\) exceptional records. At a genuine exact \(t\), fixing one opposite chord gives at most divisor-many lifts of its nonzero companion score, so there are at most \(M^{o(1)}n^2\) records in that fixed level. All covariance pairs touching this singular-gap lane cost \(M^{o(1)}n^4\), with bounded original large-prime attachments to nonzero levels, well below the fifth-power target. The two constructed families lie exactly on this singular lane, as the critical point \(r=-k\) has \(f_k(r)=2k^3\).

This separates authentic thick fixed-gap leaf banks from a generic phase-curve supply: a high unresolved carrier cannot be covered just by these singular profiles. The [two-closing-leaf route](support-shared-graph-phase-two-closing-profile-rosters.md) still needs short genuine profiles on its nonsingular or more dispersed carrier. The [BigInt regression](../experiments/check_support_infinite_exact_companion_gap_banks.js) verifies the exact common carry, pure and nonpure live chart samples, signed-private banks and the requisite polynomial coprimalities. Scalar eighth remains **OPEN**.
