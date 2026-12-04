# Every bounded-degree exact curve in the two literal curvature coordinates is divisor-thin

This completes the exact-curve payment left open in the [specialized boundary-fibre note](https://github.com/Su-long-ai/math/blob/2928bcdcf68412224b18aa6730ff2246f4f2272e/notes/support-transverse-double-curvature-curves.md). It applies to both pure and nonpure depressed cubics. The stronger result is not a uniform point count on moving Mordell curves. A true divisibility already on the physical lower chord makes the **whole exact curvature value**, rather than only an underlying score squareclass, a rational number supported on divisor-many prime labels.

Let \(A\) be the actual integer root palette, of size \(n\), with every coordinate and \(\kappa\) of polynomial height in \(M\). Use \(f(z)=z^3+\kappa z,\ Q(x,y)=x^2+xy+y^2+\kappa\), and on a directed chord \(e=(x,y)\), \(j=x-y\ne0,\ G=g(e)=f(x)-f(y)=jQ(x,y)\). Its exact curvature is \(K(e)=G/j^2=Q(x,y)/j\). For a true four-root row \(E=(e,i)\), put \(k=j(i)\). Work on the original clean nonzero-score chart, with \(g(e)-g(i)=t\ne0\) exact, not modular. Any preassigned own large prime on a row is divisor-attached to its nonzero exact integer certificate.

**Theorem.** For any nonzero polynomial \(\Omega(X,Y)\in\mathbb Z[X,Y]\) of bounded degree \(D\) and coefficients of polynomial height in \(M\), at fixed exact \(t\ne0\) there are at most \(L_D n\) genuine tagged rows with \(\Omega(K(e),K(i))=0\). Here \(L_D=M^{o(1)}\) is uniform for bounded \(D\), the polynomial height exponents, and the actual roster. The same statement holds for either coordinate replaced by \(g(e)/j(e)\), with the corresponding actual chord in that slot. No hypothesis on the factorization, genus, branches at infinity, or complexity of the real set \(A\) is needed.

### 1. Clear only the true upper gap, and identify all bad heads

More generally write \(K_1=G/j^a\) and \(K_2=g(i)/k^b\) with \(a,b\in\{1,2\}\); the original literal curvature case is \(a=b=2\). Fix the actual upper head \(x\), leaving the true upper gap \(j=x-y\), and define
\[
 C_x(j)=j^2-3xj+3x^2+\kappa,\qquad F_x(j)=jC_x(j)-t.
\]
Then \(G=jC_x(j)\), \(K_1=C_x(j)/j^{a-1}\), and the exact output score is \(g(i)=F_x(j)\). Its actual gap divides its actual score:
\[
                         k\mid F_x(j),\qquad K_2=F_x(j)/k^b.             \tag{1}
\]
Do not infer (1) for a virtual completion or from an isolated finite-field point; both roots of \(i\) in this theorem are original integers.

Write \(\Omega(X,Y)=\sum_{m=m_-}^{m_+} A_m(X)Y^m\), with both extreme coefficient polynomials nonzero. For either extreme \(A=A_m\) of degree \(d>0\), form
\[
 B_{x,A}(J)=J^{(a-1)d} A(C_x(J)/J^{a-1})\in\mathbb Z[J].
\]
For a nonzero constant extreme coefficient, simply take \(B_{x,A}\) to be that constant. For positive degree the leading term is the leading coefficient of \(A\) times \(J^{2d}\), so the polynomial never vanishes identically, including when \(3x^2+\kappa=0\). Uniformly \(\deg B_{x,A}\le2D\) and its coefficient height is polynomial in \(M\) at fixed \(D\).

The resultant \(R_{x,A}=\operatorname{Res}_J(F_x(J),B_{x,A}(J))\) is nonzero except for at most \(2a d\) possible heads \(x\) when \(A\) is nonconstant. Indeed, any common complex root \(\omega\) is nonzero since \(F_x(0)=-t\ne0\), gives a root \(\alpha\) of \(A\), and satisfies
\[
       \omega^a\alpha=t,\qquad
       \omega^2-3x\omega+3x^2+\kappa=\alpha\omega^{a-1}.
\]
The root \(\alpha=0\) gives no solution. All other \(\alpha\)'s give at most \(a\) possible \(\omega\)'s each, and the second equation is genuinely quadratic in \(x\), with coefficient 3. Thus there are at most \(8D\) heads exceptional for either extreme in the original curvature case. Constant extremes have nonzero resultants automatically (\(A^3\) by this ordering) or can just be included as constants. This argument does not require a nonzero head, nonzero tail, a nonzero derivative, or a nonzero evaluation \(A_m(0)\). It includes a polynomial with only one nonzero \(Y\)-coefficient; one can also directly read the finite set of exact first labels in that case.

At an exceptional actual head just choose its other actual root \(y\), at cost \(n\), then the known nonzero exact score \(F_x(j)\) has only \(L\) lower binary lifts. To see the latter point uniformly, \(k\) is a nonzero signed divisor of the score and then the midpoint square, equivalently a genuine quadratic in an endpoint, is fixed by the score identity. Repeated chord gaps \(j=0\) or \(k=0\), upper score zero, and \(F_x(j)=0\) are not on the stated clean roster. If retaining nontrivial equal-score chords of a fixed cubic on its strict original monotone tail, score-zero is impossible. Off this tail those are the prior exceptional physical records, not a new divisor claim at zero. The numerical coordinate \(y=0\) by itself is harmless if the required nonzero gap and scores hold.

### 2. For every good head the entire second curvature is an S-unit of bounded height

For the remaining \(x\), the nonzero integer
\[
                    N_x=t\,R_{x,A_{m_-}}\,R_{x,A_{m_+}}
\]
has polynomial height, by the fixed-size Sylvester determinants. The only primes allowed to divide the reduced numerator or denominator of the **actual** \(K_2\) are primes dividing \(N_x\).

Indeed let \(\ell\nmid N_x\) be any prime. If \(\ell\nmid F_x(j)\), (1) makes \(k\) and \(K_2\) units. If \(\ell\mid F_x(j)\) then \(\ell\nmid j\), because \(F_x(0)=-t\). Hence \(K_1\) is \(\ell\)-integral, every coefficient \(A_m(K_1)\) is \(\ell\)-integral, and both extremes are \(\ell\)-units by the resultant identities and the cleared \(j\)-denominator. If \(v_\ell(K_2)>0\), the \(m_-\) term of \(\Omega(K_1,K_2)\) is the unique term of least valuation. If \(v_\ell(K_2)<0\), the \(m_+\) term is the unique least term. Neither can cancel in an exact zero equation. This proves the claimed prime support, regardless of zero interior coefficients or primes of arbitrarily high valuation in the literal score. In particular, deriving only that \(F_x(j)\) is a square up to its allowed bad prime factors needlessly loses information; the full reduced rational curvature is already paid.

Each nonzero integer of size \(M^{O_D(1)}\) supported on the primes of one fixed nonzero integer of size \(M^{O_D(1)}\) belongs to a subpower-size set. The support size is \(r=O_D(\log M/\log\log M)\) by the factorial lower bound for the product of distinct primes. Primes at most \(\sqrt{\log M}\) contribute \(\exp(O_D(\sqrt{\log M}\log\log M))\) exponent patterns by giving each such prime its full \(O_D(\log M)\) exponent bound. Above that threshold the sum of exponents is \(O_D(\log M/\log\log M)\); stars and bars gives at most \(\exp(O_D(\log M/\log\log M))\) patterns. Thus the total count is subpower. Apply this separately to the numerator and nonzero denominator of the reduced \(K_2\), both of polynomial height by (1). Thus for each good actual head there are only \(L_D\) possible exact lower labels.

For \(b=2\), writing \(K_2=u/v\) reduced and \(s=i_++i_-\), the actual lower chord lies on the exact positive-definite integral norm
\[
        (v k-2u)^2+3(v s)^2=4(u^2-\kappa v^2).
\]
A nonzero right hand side has subpower-many integral representations uniformly by factorization of ideals in the Eisenstein field, with finite units; the zero case is at most one pair of coordinates. The argument uses only the fixed quadratic field, not a class number or auxiliary uniform Mordell bound. For \(b=1\), \(K_2=Q(i_+,i_-)\) is integral and its fixed value gives the same norm calculation in the form \((2i_++i_-)^2+3i_-^2=4(K_2-\kappa)\). Thus either exact \(K_2\) lifts to \(L_D\) lower chords. Each such chord fixes \(G=t+g(i)\); with the known upper head the actual upper mate solves a monic cubic and has at most three possibilities. Restore divisor-attached native marks and sum over at most \(n\) heads.

### 3. Physical graph compatibility and a real two-neighbour example

On the original [transverse upper K-bin](https://github.com/Su-long-ai/math/blob/383623812107fb9a2889caba19241e8cb430b51a/notes/support-transverse-true-denominator-graph.md), the genuine double horizontal zero is equality of the two coordinates of \(E\mapsto(K(e),K(i))\) at the same actual superlinear \(q\). The tags give the projective point \([Q(e)k:Q(i)j:jk]\), so the native equality reduces to projective equality at any retained \(q\nmid jk\), even after primitive homogeneous normalization. With one complete first row and \(q\) known, exposing an actually used upper head (at most \(n\)) in the other row gives at most two mate residues from its prescribed curvature, uniquely read on the signed isolated palette. Exact \(t\) fixes the opposite score and leaves \(L\) true physical lifts including old marks. Thus the single-name degree is \(Ln\) on both shores, not necessarily one physical target per prime. Absolute joint generic independence and the independent global cut of the score-principal sector were established in the preceding note.

For high-degree pieces of a recovered curve the primary [Binyamini–Cluckers–Novikov, Theorem 1 and Theorem 2, (26)](https://arxiv.org/abs/2302.04209v2) states the rational-coordinate bound \(O(D^2 H^{2/D}(\log H)^\gamma)\), with absolute \(\gamma\) and uniform constant in dimension two. Here it is the **rational** exponent \(2/D\), not the integral exponent \(1/D\); both reduced affine coordinates have polynomial height. One may instead use the explicitly projective [Binyamini–Cluckers–Kato, Theorem 1 for \(\mathbb Q\)](https://doi.org/10.1112/plms.70016) at the polynomial homogeneous height just displayed. For each fixed low degree, if an irreducible component with a possibly tall original coefficient vector has more than \(D^2\) distinct true points, evaluations on \(D^2+1\) such points uniquely recover its degree-\(D\) form up to scalar by Bézout. Bounded-size minors give coefficient height polynomial in \(M\) at fixed \(D\). With fewer points use fixed exact tag multiplicity. Thus this note's coefficient condition is compatible with the sampled inverse and does not assert a fixed-degree constant uniformly as the degree grows. This is the needed exact receiver, not an independent signed transfer.

For a real multiple-neighbour test, take pure cubes, the single central true row \(((56,84),(38,4))\), and actual targets \(((8,92),(96,106))\) and \(((52,83),(117,116))\). All three share \(t=-471896\), and have curvature residues \((1,4)\) at the same \(q=41\) on the same twelve-root, fully signed raw/score-isolated palette. Each marked central/target original pair has both horizontal valuations exactly one, and both own denominator primes continue to survive as exact reduced denominator primes (\(197\) at the centre; \(5741,269\) at the respective targets). This is a finite real counterexample to a single physical target at one fixed \(q\), not an asymptotic sharpness example for the \(Ln\) bound.

[Finite regression](../experiments/support-curvature-arbitrary-curve-prime-support.js) runs that shared-dictionary double-neighbour witness and the exact resultant / prime-support test for both curvature choices and several depressed cubics. None of these conclusions claims a comparable nonprincipal signed lower or a solution of the arbitrary-set eighth moment.
