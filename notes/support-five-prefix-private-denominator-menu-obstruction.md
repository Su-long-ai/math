# A true five-root prefix can have polynomially many private denominator names

**Unrestricted scalar eighth moment OPEN.** This is a counterexample to a *bare local short-menu criterion*, not to the global moment bound. In the same original scalar layer, after reading a complete true opposite quartet and one physical target head, it gives \(\gg n^{1/2}\) actual completions on which nine assigned physical gaps have pairwise private, smooth, oversized prime-power packets. Both literal target recut denominators separately have \(n^{1/2-o(1)}\) different values there. No assumed large moment, assigned old lag divisor, or exhaustion of the global screening gates is claimed. In particular one cross gap in the construction is short.

## 1. Exact fixed-prefix roster

Use \(f(z)=z^3\) and
\[
 A(u)=9u^4,\qquad B(u)=9u^4-3u,\qquad C(u)=9u^3-1,\qquad A(u)^3-B(u)^3-C(u)^3=1.
\]
The last identity follows by direct expansion. Fix a parameter \(x\in[10U,11U]\) divisible by 4 and put \(b=B(x)/12\in\mathbb Z\). The equality \(12^3+1^3=9^3+10^3\) gives
\[
 E=(A(x),b;9b,10b),\qquad F_u=(C(x),A(u);B(u),C(u)),\qquad
 t=C(x)^3+1>0
\]
at the same true score level, for all integers \(u\in[U,2U]\). Thus the complete row \(E\) and the genuine target head \(C(x)\) never change. The physical positive and negative shores of the equality are precisely
\[
 (l_0,l_1,l_2,l_3)=(A(x),b,B(u),C(u)),\quad
 (l_4,l_5,l_6,l_7)=(C(x),9b,10b,A(u)).
\]
For large \(U\) all eight roots are distinct and lie between \(\gg U^3\) and \(O(U^4)\). Indeed the fixed fourth-power slots dominate all moving fourth-power slots; the lower two cubic slots are separated by \(x\ge10U\), and for sufficiently large \(U\) the fourth-power slots dominate both. The moving fourth powers themselves differ by \(3u\ne0\). Use a palette including these actual roots for every \(u\) and pad arbitrarily to \(n\asymp U^2\) distinct positive roots of height \(M\asymp U^4\).

## 2. Nine actual edges and their polynomial cores

Take the true \(K_{3,3}\) on \(\{0,2,3\}\times\{4,5,7\}\). For an edge \(e=(i,j)\), put \(Q_e=l_i^2+l_i l_j+l_j^2\). We seek a conductor containing only powers of ordinary primes \(p>3\) that divide that cofactor but **none** of the 27 other actual score gaps \(l_k^3-l_\ell^3\), and not the own raw gap \(l_i-l_j\). This is stronger than requiring merely nine pairwise coprime packets.

The cores \(G_e\) equal \(Q_e\) except at the following three edges:
\[
\begin{split}
G_{05}&=16Q_{05}/x^2,\\
G_{07}&=Q_{07}/[81(u^2+xu+x^2)]=(u^2-xu+x^2)(u^4-x^2u^2+x^4),\\
G_{27}&=Q_{27}/u^2.
\end{split}
\]
Each is integer and divides \(Q_e\) at the chosen integer arguments; for \(05\) use \(4\mid x\), so \(Q_{05}=(x/4)^2G_{05}\). The degree in \(x\) of the two fixed cores \(G_{04},G_{05}\) is \(8,6\), and the degrees in \(u\) of the remaining seven, in edge order \(07,24,25,27,34,35,37\), are \(6,8,8,6,6,6,8\). The leading coefficients in \(u\) are fixed nonzero rationals with bounded denominators, **independently of \(x\)**, and all nine \(G_e(x,u)\gg U^6\) uniformly on the displayed boxes, by the positive norm or the factored formula.

Test each core against the other score gaps and the own raw gap. The two fixed cores are coprime in the one variable \(x\) to the relevant fixed gaps. For the seven moving cores, each relevant moving gap is coprime to its core over \(\mathbb Q(x)[u]\). For a reproducible rational certificate, reduce modulo \(1000003\), specialize \(x=19\) for the moving tests, and use Euclidean remainders. All 146 gcds are units; the fixed \(05\) test in the script drops the harmless constant 16 and there is no degree loss. Every moving test polynomial's leading term in \(u\) is fixed (the moving roots alone determine it; the difference of the two degree-12 leading score terms for \(A(u),B(u)\) is a nonzero fixed lower-degree polynomial). Thus each displayed good modular specialization proves the corresponding rational resultant is not identically zero. Treat a fixed gap as a nonzero evaluated integer, not a bogus moving zero polynomial.

## 3. Averaging real contamination without naming the surviving primes

For each fixed good \(x\), the bad primes of each moving core are contained in the support of a nonzero integer \(R_x\) of size \(U^{O(1)}\). Use the moving resultants just established, the actual fixed gaps, and the fixed small exceptional primes, clearing the fixed denominators; omit only finitely many \(x\) where a generic nonzero resultant vanishes. This may overinclude bad primes but never omits one.

For any such moving core \(P_x(u)\) of degree at most 8 and fixed leading coefficient, the expected logarithm of its part supported on \(p\mid R_x\) is \(o(\log U)\), uniformly for good \(x\). Here is a direct argument with an arbitrarily large **fixed** cutoff \(K\). For \(p\) outside the fixed leading-prime list, the \(p\)-adic roots of \(P_x\) show that \(p^a\mid P_x(u)\) is covered by at most eight classes of pitch at least \(p^{\lceil a/8\rceil}\); one of the distances to its roots has valuation at least \(a/8\). Each class contains \(O(U p^{-a/8}+1)\) possible \(u\). Summing in \(a\le O(\log U/\log p)\) gives
\[
  \mathbb E_{u\in[U,2U]}\sum_{\substack{p\mid R_x\\p>K}}
       v_p(P_x(u))\log p
 \ll \frac{\log|R_x|}{K^{1/8}-1}+O\!\left(\frac{\log^2 U}{U}\right).
\]
The finitely many small primes contribute \(O_K(1)\) by the same root-ball bound with \(a\) shifted by the bounded valuation of the fixed leading coefficient. Send \(U\) to infinity and then \(K\) to infinity. This prices valuations, not only the count of bad prime names; powers of a bad prime are entirely discarded.

For a fixed core, bad primes from other fixed gaps belong to one **fixed** finite resultant set. Choose the global fixed \(x\) in a progression divisible by 4 and with valuations of both fixed cores bounded at every \(p\le K\) and at all fixed resultant primes. This is possible by imposing \(x=0\) locally to greater depth than the valuations of the two nonzero fixed core constant coefficients. The one progression is fixed for fixed \(K\), and intersects \([10U,11U]\) for all large \(U\). For a prime \(p>K\) of such a fixed core, a nonzero competing moving gap vanishes at \(u\bmod p\) with probability \(O(1/p+1/U)\), because its degree and fixed leading coefficient are bounded. Discard the **full** \(p\)-part of the fixed core whenever an unwanted gap vanishes. The expectation of its log cost is \(O((K^{-1}+U^{-1})\log U)+O_K(1)\). The same treatment covers all 27 competitor gaps simultaneously.

Given any fixed \(\epsilon>0\), choose \(K\) sufficiently large and then \(U\) sufficiently large. Summing over the nine cores, Markov leaves \(\gg U\) genuine target rows on which each of the nine packet sizes \(D_e\) is \(\gg U^{6-\epsilon}\). The packets are pairwise coprime by their true competitor definition, with **no** bad p-power factors hidden in them. Each \(Q_e=0\bmod p\) on a retained prime \(p\mid D_e\) has both raw partials nonzero: one zero would force both endpoints zero at \(p>3\), violating the own raw nonalias. Thus these packets genuinely exceed the larger raw root scale times a fixed power of \(n\); for \(n\asymp U^2\) any exponent \(<1\) in that additional power is possible after taking \(\epsilon\) small. All of this is on the same fixed true five-root prefix.

## 4. Genuinely many exact labels, not merely a family of possible dictionary entries

On the true row \(F_u=(C(x),A(u);B(u),C(u))\), the packet \(D_{24}\) on \((B(u),C(x))\) divides the reduced literal \(v_h\), and \(D_{34}\) on \((C(u),C(x))\) divides \(v_v\). This follows because the competing opposite raw gaps in their numerators are among the actual score differences excluded from each packet. For either specified packet \(D\gg U^{6-\epsilon}>2M\), the fixed true head \(C(x)\) reads the moving endpoint up to \(2^{\omega(D)}=L\) possibilities: solve the monic quadratic in that endpoint at the smooth prime powers, CRT, and use the raw interval of diameter at most \(2M\). The moving endpoint reads \(u\) uniquely by monotonicity. Therefore there are at least \(U/L\) distinct values of each packet in this one true prefix. A single specified reduced denominator has only \(L\) divisors, so even the **literal reduced denominator itself** independently takes \(\gg U/L=n^{1/2-o(1)}\) distinct values for either recut. There is no inference that some individual prime is especially large or that the same prime is reused across the two recuts.

If desired both reduced denominators can simultaneously be required to have gcd \(\ll U^\epsilon\) by a further arbitrarily small adjustment to the above expected log losses. For the four target-chord cofactors, every part not retained in its private packet is paid by the log losses except \(u^2\) from \(Q(B(u),A(u))\). At any common prime \(p\mid u\) coming from this factor on the vertical matching, the horizontal factors reduce to \(C(x)^2\) and \(1\) modulo \(p\). Thus that part of the common divisor is supported only on primes of the fixed nonzero \(C(x)\). The moving polynomial \(u\), with leading coefficient 1, gives the same expected \(o(\log U)\) bound on that part. This verifies the counterexample stays away from the large common-denominator branch, without assuming \(\gcd(u,C(x))=1\) for every \(u\).

[Exact regression](../experiments/check_five_prefix_private_denominator_names.js): 146 modular/constant coprimality checks, then all actual roots and integer score equalities in four boxes. For example \(U=96,x=1028\) gives **47** genuine completions of the same five-root prefix with all nine full packets \(>M\), including \(u=98\) with minimum packet \(17596027195819\) and \(\gcd(v_h,v_v)=1\). These finite witnesses are independent of the asymptotic averaging argument.

The mathematical use is narrow but necessary: a local theorem claiming subpower-many *actual* denominator labels after just this five-root prefix and those nine large private-packet hypotheses is false. The fixed-five stock here is not a supercritical globally weighted set, and an additional large separation gate fails for the particular cross gap \(A(u)-B(u)=3u\). A global proof needs precisely more than the local uniqueness given a packet and the largeness/private nature of that packet.

## 5. Degree ten upgrade: remove the short raw gap, but not the known gcd screen

For the same five-prefix and \(K_{3,3}\) definitions, replace the three polynomials everywhere by
\[
\begin{aligned}
A(u)&=3888u^{10}-135u^4,\\
B(u)&=3888u^{10}-1296u^7+81u^4+3u,\\
C(u)&=3888u^9-648u^6-9u^3-1 .
\end{aligned}
\]
Direct expansion gives the same \(A^3-B^3-C^3=1\), and \(12\mid B(x)\) for \(4\mid x\). Set \(n\asymp U^5,\ M\asymp U^{10}\). Then the actual eight roots are all \(\gg U^9\) and **every true pair gap** has magnitude \(\gg U^7\), even the closest pair \(A(u)-B(u)=1296u^7-216u^4-3u\). The fixed high-degree slots have distinct positive leading constants (and \(x/u\ge5\)); the two cubic-scale roles of §1 now have degree nine, again separated from the degree-ten roots and from each other. Thus all roots avoid a subcritical central hole, and even the shortest actual pair gap is \(\gg n^{7/5}\).

All nine core tests are identical after replacing the core at \(07\) by \(Q_{07}/(u^2+xu+x^2)\) (no prefactor 81). This is a polynomial with integer coefficients: \(A(\omega x)=\omega A(x)\) for \(\omega^3=1\), so the monic quadratic factor has zero remainder. The cores at \(05,27\) have the same literal quotients as in §2. The degrees in the same order are \(20,18,18,20,20,18,18,18,20\). There are still 146 unit gcd tests at the very same characteristic and specialization, without degree loss. Repeat the log-loss argument with \(20\) in place of \(8\); this gives \(\gg U\) true same-five-prefix rows with all nine private packets \(\gg U^{18-\epsilon}\), and actual literal denominator menus each \(n^{1/5-o(1)}\), on the same set of rows. This excludes short raw separation as an explanation of the local label menu. [Degree-ten exact regression](../experiments/check_five_prefix_private_denominator_degree10.js) tests all 146 algebraic gates, all raw pair gaps in its boxes, and at \(U=96,x=960\) finds all **97/97** actual completions with every packet \(>M\).

**Known arithmetic caveat:** these fixed-five fixtures do **not** evade the pure least-height large-gcd deletion. In both versions the fixed true \(9b,10b\) share \(b\), and the moving true \(A(u),B(u)\) share \(u\). The large packets themselves exclude raw aliases at their own primes, but that does not imply the other, independently known, raw-gcd screen is satisfied. The preceding macro affine octet fixture in the [shared-denominator note](support-shared-recut-denominators-and-private-packets.md#4-why-nine-private-oversized-packets-alone-cannot-force-an-integer-impossibility) is complementary: all pairwise raw gcds there are bounded by fixed nonzero affine resultants and all physical gaps are macroscopic, but that fixture alone does not put polynomially many denominator names on one fixed-five prefix.
