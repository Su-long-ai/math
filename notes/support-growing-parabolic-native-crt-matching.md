# A growing true two-native-prime matching at the fixed-anchor linear scale

This sharpness model is for the actual pure-cube [fixed opposite-anchor CRT cells](support-native-crt-single-pair-matrix.md), not just a modular array. One fixed true diagonal anchor and one fixed exact positive total \(K\) admit a growing matching of \(\gg X/(\log X)^8\) rows with separately marked inert \(p,q\asymp X\) in disjoint banks. All eight endpoints of every row are distinct and the four middle endpoints are private across rows. The attached primes have valuation exactly one in their own shift and are private across rows' two exact shifts. The four *score* cubeclasses may be kept independent. Here the source can have \(n=X^{1+o(1)}\), \(M=n^{2+o(1)}\). This does not force a prime graph cycle or a superlinear root graph; the latter is a matching; every row lies in one genuine bounded-degree ordinary-sum carrier already paid.

## 1. Actual positive polynomial family

Use a scaled parabolic specialization of [Choudhry, INTEGERS 24 (2024), A26, Theorem 1](https://math.colgate.edu/~integers/y26/y26.pdf#page=2). For positive integers \(m,t\) let
\[
 \begin{split}
 x(t)&=50m^2-t^2+7mt,& y(t)&=50m^2-t^2-7mt,\\
 z(t)&=t^2-8m^2,& w(t)&=t^2+6m^2 .
 \end{split}
\]
Their cube sum is \(K=249704m^6\). An elementary verification sets \(L=42m^2,\ W=56m^2\), \(S=x+y,\ D=x-y\). Then \(D^2+(L+W) S=2(L^2+W^2)\) and \(z=L-S/2,\ w=W-S/2\); expansion gives \(x^3+y^3+z^3+w^3=L^3+W^3\). In particular the ordinary total is \(98m^2\), not a random projection. On \(3m\le t\le 3.01m\) the four roles have disjoint positive ranges and each polynomial is strictly monotone separately, including \(x'(t)=7m-2t>0\). Thus distinct choices of \(t\) have disjoint literal quadruples, all roots of size \(\asymp m^2\).

Let \(A=(x(3m),y(3m))\), \(D_0=(z(3m),w(3m))\) be the fixed opposite anchors with true scores \(a=246328m^6,\ d=3376m^6\). Write \(B=(x(t),y(t))\), \(C=(z(t),w(t))\), \(u=t/m\). The middle scores are \(b=m^6\mathfrak b(u),\ c=K-b\), where
\[
 \mathfrak b(u)=250000-300u^2+6u^4-2u^6.
\]
Use \(t/m\in[3.002,3.008]\). In particular \(b-a,b-d\ne0\), since \(\mathfrak b(\sqrt{U})\) is strictly decreasing in \(U\) and is far above \(3376\) on this interval.

The six possible actual pair sums and pair squared-root sums on \(t=3m\) are, on dividing by \(m^2,m^4\) respectively, all distinct separately; each individual profile has a nonzero derivative there. The profiles in the displayed subinterval remain strictly monotone and near their own anchor values (or take a smaller fixed right-sided interval if desired). Hence their cross-side first and second ordinary moments do not collide. The four possible anchor ternary scores at \(m=1\) are \(11376,241704,249703,246329\), all noncubes; multiplying by \(m^6\) preserves this.

## 2. Two prime banks without aliased roots

The nontrivial factors used for the disjoint prime banks are
\[
 \mathfrak b(u)-246328=-2(u^2-9)F_1(u),
 \quad F_1(u)=u^4+6u^2+204 ,
 \qquad
 \mathfrak b(u)-3376=-2F_2(u),
 \quad F_2(u)=u^6-3u^4+150u^2-123312 .
\]
In \(U=u^2\), the first polynomial has an irreducible quadratic root of norm \(204\), not a square; thus \(F_1\) is irreducible and its root field is the quadratic extension \(\mathbb Q(\sqrt{-195})(\sqrt U)\). It does not contain \(\mathbb Q(\omega)\): that would make \(U/(-3)\) a square in the quadratic base field, but its norm \(204/9\) is not a rational square. For the second polynomial, the base monic cubic in \(U\) is strictly increasing on the real line, with unique real root between \(49\) and \(50\); it is irreducible and its root has norm \(123312\), not a square. Hence \(F_2\) is irreducible and its root field at the positive real root \(\sqrt U\) is real, so it likewise does not contain \(\mathbb Q(\omega)\).

In the Galois closure of each root field with \(\mathbb Q(\omega)\) adjoined, there is an automorphism fixing the named root but nontrivial on \(\mathbb Q(\omega)\). Its conjugacy class still fixes some polynomial root and acts nontrivially on \(\omega\). Thus the classical fixed-field [Chebotarev prime asymptotic](https://msp.org/ant/2019/13-5/ant-v13-n5-p02-s.pdf#page=2) supplies \(\gg X/\log X\) inert primes with a simple root of \(F_1\) in \([X,2X]\) and of \(F_2\) in \([3X,4X]\). Choose one simple root \(\rho_p,\sigma_q\) at each bank prime; omit the fixed ramified, denominator, and resultant primes.

On either simple-root locus all eight normalized raw residues are automatically distinct up to sign and all units outside a fixed finite set of primes. Indeed each possible bad raw collision or zero is a nonzero polynomial of degree at most two in \(u\), with the anchor roots evaluated at \(u=3\). It is coprime to both irreducible \(F_i\)'s, and the corresponding resultants are nonzero fixed integers. Inert cubing is a bijection, so signed raw root privacy is also signed cubic-score privacy. We also omit prime divisors of the nonzero anchor difference \(242952\) and of \(\operatorname{Res}(F_1,u^2-9)\). For \(m\) a unit, the cross exclusions \(p\nmid b-d,\ q\nmid b-a\) then follow automatically.

## 3. Actual lifts at one identical physical scale, followed by private marks

For every \((p,q)\) from the two banks the lattice
\[
  \Lambda_{p,q}=\{(m,t)\in\mathbb Z^2:\ t\equiv\rho_pm\bmod p,\ t\equiv\sigma_qm\bmod q\}
\]
has index \(pq\). This lattice is not assumed short in every direction. At most \(O(X^2/(\log X)^4)\) prime pairs have a nonzero vector of max norm \(<X/(\log X)^2\). For each such vector the two corresponding homogeneous integers \(m^{\deg F_i}F_i(t/m)\) are nonzero by irreducibility (also nonzero at \(m=0,t\ne0\)), are bounded by \(X^{O(1)}\), and are divisible by the respective marked prime. Each integer has \(O(1)\) prime divisors of size \(\asymp X\), and there are \(O(X^2/(\log X)^4)\) candidate vectors.

Thus \(\gg X^2/(\log X)^2\) pairs have shortest length \(\gg X/(\log X)^2\). Elementary two-dimensional lattice reduction gives a basis of lengths \(O(X(\log X)^2)\) for them: extend a shortest primitive vector to a basis (the perpendicular width is the covolume divided by its length) and reduce the second coordinate along the first vector. Equivalently the covering radius is \(O(X(\log X)^2)\). Put \(Y=X(\log X)^3\). The open trapezoid \(m\in[Y,2Y],\ t/m\in[3.002,3.008]\) has a fixed proportion of \(Y\) inradius. A lattice vector near its center, and a fixed-size grid of its neighboring basis translates, all lie inside it for large \(X\).

Such a fixed grid can avoid \(p\mid m,q\mid m\) and the two valuation-two lifts simultaneously. The unit failure at \(p\) is a proper linear condition on the lattice modulo \(p\), since otherwise both coordinates would be \(0\bmod p\) on the whole lattice, contradicting its index \(pq\); similarly at \(q\). For the lift, let \(\rho_p'\) be the unique root modulo \(p^2\) over the simple \(\rho_p\); the map \((m,t)\mapsto(t-\rho_p' m)/p\bmod p\) is a nonzero linear map on \(\Lambda_{p,q}\) (its kernel has index \(p\); one can also test \((0,pq)\)). If \(m\) is unit, exact valuation one is obtained by avoiding its zero, because the remaining \(p\)-factor in \(\mathfrak b-a/m^6\) is a unit. Same for \(q\) and \(F_2\). Each of the four conditions excludes at most \(J\) points of a \(J\times J\) bounded grid of basis coefficients for \(p,q>J\); take \(J>4\). Thus every retained prime pair supplies at least one actual lift in the same trapezoid with both valuations exactly one and raw privacy at its two own primes.

Choose one lift per prime pair. Pigeonhole the true \(m\), not a residue or an approximate denominator: there are \(O(X(\log X)^3)\) choices, hence \(\gg X/(\log X)^5\) actual prime-pair rows with one literal \(m\), one literal \(K\), and one anchor quartet. For fixed \(t\), each nonzero exact shift has bounded prime multiplicity in the banks. For fixed \(p\) or \(q\), at most \(O((\log X)^3)\) choices of \(t\) satisfy the respective native congruence at that \(m\), since a bounded number of residue classes split a length \(O(m)\) interval.

Now keep each bank prime independently with probability \(1/2\), retaining a row only if its named \(p,q\) survive and every other bank prime divisor of its two exact shifts is discarded. The survival probability is bounded below uniformly, so some such thinning keeps a positive fraction. Among those, remove conflicts of common \(p,q,t\) by joining those rows in a graph. Also join two rows if either row's own marked \(p\) or \(q\) sees another row's middle endpoint collide up to sign with one of its eight named raw endpoint residues. The number of outgoing conflicts of this last kind is \(O((\log X)^3)\) per row: each of four normalized endpoint polynomials in \(t\) has degree two and leading coefficient \(\pm1\), so a fixed forbidden residue has at most two preimages modulo that marked prime, and there are only \(O((\log X)^3)\) interval lifts per residue. Every induced conflict graph has bounded average degree \(O((\log X)^3)\). An independent set therefore retains \(\gg X/(\log X)^8\) rows. Each has genuinely private marks, private literal middle roots, and its own role residues private against the whole selected pool at its marked primes. This does **not** claim modular injection for unrelated pairs of unmarked roots at the wrong prime.

## 4. Four independent score classes and exact regression

The two anchor cubeclasses are independent: \(a/m^6=2^3\cdot41\cdot751\), \(d/m^6=2^4\cdot211\). If a mod-three dependence between all four scores has both moving scores present, it puts \(b^i c^j\) in a fixed exact cubeclass, \(i,j\in\{1,2\}\). At fixed \(K\) this costs \(M^\epsilon\) by the [fixed-\(K\) two-factor gcd and cubic norm](support-fixed-anchors-exact-powerclasses-and-prime-cycle.md#1-exact-productratio-classes-of-the-middle-or-transverse-labels); valuations outside the primes of \(K\) and the given class split, and the literal remaining equation is \(\lambda v^3+\mu w^3=K\). A dependence with only one moving score pins it in one of finitely many **fixed** anchor cubeclasses (the factor \(m^6\) is itself a cube). For a fixed positive representative \(\lambda\), a pair of score \(\lambda v^3\) gives a rational point of polynomial height on the fixed smooth Fermat twist \(U^3+V^3=\lambda\); it has only \(M^\epsilon\) such points by the [fixed-curve Mordell–Weil height count](support-fixed-anchors-exact-powerclasses-and-prime-cycle.md#2-one-anchor-orbit-already-pays-the-whole-corresponding-n5-stratum). Each pair ratio determines only boundedly many values of \(t/m\), since \(x(t)/y(t)\) and \(z(t)/w(t)\) are nonconstant rational functions of \(t/m\). Thus eliminating all these finitely many dependences removes only \(M^\epsilon\) rows including their bounded attachments, negligible compared to the matching above.

The [exact integer regression](../experiments/check_support_parabolic_private_crt_matching.js) finds one literal \(m=700003\), one true \(K=29378181323616866854323541531248084434216\), and five genuinely disjoint middle pairs of pairs. Its native label list is \((503,1619),(647,2141),(839,1901),(1013,2207),(1319,2477)\). It checks exact native valuations, score rank four over \(\mathbb F_3\) by actual prime valuations, literal crossing first/second moments and absent anchor ternary cubes. It also checks a stronger finite property: all 24 chosen roots have distinct signed raw and cubic-score residues at **every** indicated prime.

With only these retained roots the matching is linear in their count, the primes have scale \(n^{1+o(1)}\), and \(M=n^{2+o(1)}\). One may pad to \(n\asymp X\) and ignore padding in the corresponding root masks if exact constant comparability \(p,q\asymp n\) is desired; then \(M\ll n^2(\log n)^6\). No claim is made for both constant-comparability \(M\asymp n^2\) and \(p,q\asymp n\) simultaneously. The example's primitive root graph and its prime incidence graph can both be a matching, so it does not show that a growing cycle avoiding the fixed-sum carrier is possible. It refutes sublinear payment from two private native labels and raw genericity alone, even with exactly four independent score classes.


## 5. One fully marked physical C4 can stay in the same paid carrier

For a second specialization put \(\delta=(W-L)/(W+L)\) and normalize by \((W+L)/2\). The parabolic coordinates become
\[
 X(u)=1+\delta^2-u^2+u,\quad Y(u)=1+\delta^2-u^2-u,\quad
 Z(u)=u^2-\delta-\delta^2,\quad W'(u)=u^2+\delta-\delta^2 .
\]
Take \(u_\pm=\tfrac12\pm\tfrac{\delta}{5}\), \(v_\pm=\tfrac12\pm\tfrac{7\delta}{5}\). Then
\[
 X(u_+)=X(u_-),\quad X(v_+)=X(v_-),\quad
 Y(u_+)=W'(v_-),\quad Y(u_-)=Z(v_+)
\]
exactly. Use \((X,Y)\) on \(u_\pm\), \((X,Z)\) on \(v_+\), and \((X,W')\) on \(v_-\). In the order \(u_+,u_-,v_+,v_-\) these four \(B\) pairs form a real square on four genuine integer vertices after clearing denominators. The two \(X\) vertices differ in a nonzero quadratic term, and the two \(Y\) vertices differ in their linear terms. The remaining eight complementary roots have distinct linear coefficients near their common value \(1/4\), distinct also from those of the non-\(X\) cycle vertices, so all complementary roots are private for sufficiently small positive \(\delta\). The four exact \(b\)'s have alternating sum zero by the repeated literal \(B\) vertices.

A finite example has both inert marks per edge and full cross-divisor privacy. Take \(\delta=1/2238\), factor \((10\cdot2238)^2\) and anchor parameter \(u=1/2+12/(10\cdot2238)\). The anchors are \(A=(626080456,124678936)\), \(D_0=(125260904,125708504)\), with exact \(K=251298993372905820384000000\).

| True \(B\) | True \(C\) | \(p\mid b-a\) | \(q\mid b-d\) |
| --- | --- | ---: | ---: |
| (626080596,125126676) | (125036964,125484564) | 827 | 1187 |
| (626080596,125305716) | (124947444,125395044) | 941 | 4877 |
| (626080404,125305716) | (124589364,125753316) | 6473 | 647 |
| (626080404,125126676) | (125842644,124679076) | 4241 | 11519 |

Each displayed prime has valuation one in its own shift and divides none of the other seven exact shifts. All sixteen distinct literal roots have pairwise distinct nonzero signed raw and cubic-score residues at every used prime. There are no aliases within any actual octuple and the only literal repetitions across rows are the intended shared \(B\) vertices. Crossed original first and second ordinary pair moments are unequal; no anchor ternary score is a cube. All **ten** exact score classes \((a,d,b_0,\dots,b_3,c_0,\dots,c_3)\) are independent modulo cubes: the [integer regression](../experiments/check_support_parabolic_marked_true_c4.js) checks a full-rank valuation minor at \(2,3,5,7,11,13,17,19,29,661\).

This is separate from §3's growing matching. These finite marks are not claimed to be in prescribed asymptotic root-scale banks. It shows that one actual native \(C_4\) with full score-class rank and two-axis privacy is consistent with a known paid fixed-total carrier, not that a growing family of sufficiently weighted contours can be confined to it.
