# True five-root obstruction with both native marks and two distinct physical leaves

This extends the [same-q exact five-root obstruction](support-five-root-native-moment-obstruction.md). It keeps one fixed actual center quartet and one fixed positive root on the first outer side; the other raw moment words vary through \(\gg n\) choices. Each selected choice **and a second genuinely different outer record** carries the same two actual marks: \(q\mid h\), and one independent \(p_i\asymp n^2\) dividing each true nonzero center-to-outer score jump, with \(p_i\nmid h\). The independent \(p_i\)'s **vary with the choice**. The entire physical dictionary is signed-injective at all the used primes. These are legal different arithmetic leaves with distinct exact codes, not a positive scalar lower, a rich fixed-\(p\) rectangle, or a replacement of actual polarization by a same-record copy. The height is much larger than the critical window.

## 1. Three actual score representations and the q-columns

For each sufficiently large inert prime \(q\), take \(K=5q+1,\ A=q+\eta\) with \(\eta^3\equiv-2\pmod q\), and \(T_0=A^3+2K^3>0\). Apply the explicit tangent operation
\[
 \mathcal T(X,Y)=\left(
      \frac{-X(X^3+4Y^3)}{2Y^3-X^3},
      \frac{2Y(X^3+Y^3)}{2Y^3-X^3}
                 \right)
\]
twice to \((A,K)\), obtaining \((A_1,K_1)\), then \((A_2,K_2)\). Each represents \(T_0\) by \(X^3+2Y^3\). Since \(A/K\in(1/5,2/5)\), \(A_1<0,\ K_1>0,\ -1<A_1/K_1<0\), hence \(A_2,K_2>0\). All absolute ratios and scales are bounded above and away from zero uniformly as \(A/K\) ranges in this interval. Modulo \(q\), the tangent operation sends a point on \(X^3+2Y^3=0\) to \((-X/2,-Y/2)\), so both denominators are \(q\)-units.

Let \(P=2K^3-A^3\), \(a_1=P A_1,\ k_1=P K_1\), \(P_1=2k_1^3-a_1^3\), and \(L=4P P_1\). At integer scale \(L\), take the one fixed physical center
\[
        e=L(7K_1/4,\ K_1/4;\ 3K_1/2,\ -A_1).
\]
Its exact scalar level is \(h=L^3 T_0\ne0\). The two outer families use the **different real positive anchors and positive scales** \((A,K)\) and \((A_2,K_2)\); with generic notation \((A_j^*,K_j^*)\), the \(j\)-th real quartet is
\[
     s_j(T)=L\big(A_j^*,\ K_j^*(1+6T^3);\ K_j^*(6T^3-1),\ 6K_j^*T^2\big).
     \tag{1}
\]
Each has the same exact \(h\) by the polynomial sum-of-cubes identity. For \(T\) a large positive integer all roots are positive. The center, the two anchors and the moving roots are genuine physical roots, not separately assigned raw and score representatives.

Modulo \(q\), the fixed six roots (center four and two anchors) divided by the unit \(LK\) are \(-7/8,-1/8,-3/4,\eta/2,\eta,\eta/4\). These are nonzero and pairwise distinct up to sign away from a fixed finite prime list. Across both families greedily choose \(N\asymp q\) parameters modulo \(q\) per family, with a small absolute constant, keeping every moving root signed-private against all previously chosen roots and the fixed six. Also keep all upper score columns distinct from each other and the center column: for either fixed anchor and scale, \(T\mapsto (L A_j^*)^3+(L K_j^*)^3(1+6T^3)^3\pmod q\) is a permutation. The bounded exclusions from the actual port denominators, their numerator and gap gates cost only finitely many candidate parameters per port (constants noncritical), so can be imposed in the same greedy selection. Exact \(q\mid h\) puts the lower pair on the same corresponding q-column.

## 2. A common independent p on both distinct leaves

Now choose \(N\) distinct sufficiently good inert primes \(p_i\in[q^2,2q^2]\). For each \(p_i\) and family \(j\), there is a unique residue \(T_{ij}\bmod p_i\) such that the actual upper score of (1) is congruent to the center upper score: first take a cube root to get \(K_j^*(1+6T^3)\), then another cube root for \(T\). Consequently \(p_i\) divides both original upper jumps on the two chosen leaves. Exclude \(p_i\mid hL K K_2\) after clearing rational denominators, so the two p-rows are distinct and the native marks are independent.

The own two prescribed triples modulo each \(p_i\) are also signed-clean with the fixed six and on the literal quotient live chart, outside \(O(1)\) such large primes. A uniform resultant certificate suffices and avoids assuming an independent uniform cube-root distribution. Normalize all roots by \(LK\), and work over \(\mathbb Q(R)\), \(R=A/K\), with center constants and tower parameters treated as rational functions of \(R\). For tower scale \(k\) and anchor \(a_0\), let \(F\) be the center upper sum minus \(a_0^3\). The three moving roots of that tower on its required p-mark are roots, respectively, of
\[
 X^3-F,\qquad (X+2k)^3-F,\qquad
 X^9-18k^3X^6+(108k^6+216k^3F)X^3-216k^3(F-k^3)^2.                 \tag{2}
\]
The last polynomial eliminates \(d^3=F\) and \(c^3=6k(d-k)^2\); it is just the norm over the three \(d\)'s. Eliminate signed collisions between the six moving coordinates using pairwise gcds of their polynomials (2) and sign changes. Eliminate collisions with fixed roots and zero by evaluation, and the selected actual B09 denominator, cofactor numerator, additive gate and nonzero level factor by the same gcd against the active negative-root polynomial. At the auxiliary specialization \(R=1/4\) modulo \(101\), every one of these gcds is one and every required constant is nonzero. This is a certificate over \(\mathbb Q(R)\), not just a statement about a chosen root of (2). Consequently only finitely many rational ratios \(R\) are intrinsically bad. A fixed rational \(R\) can occur for only finitely many of the eligible \(q\)'s, since \(q\mid A^3+2K^3\), \(q\nmid K\), and its fixed rational numerator \(R^3+2\) is nonzero. At the remaining ratios the nonzero cleared resultants and denominators have polynomial height in \(q\); only \(O(1)\) primes in the stated large band divide any. The prime number theorem in this fixed progression leaves more than enough \(p_i\)'s.

This pays all own-lane role collisions while preserving actual \(p_i\mid U_{ij}\), where \(U_{ij}\) is the true center-to-outer upper jump for (1). It does not make \(p_i\) free information after exposing five roots: a **specified** clean \(p_i\) together with the corresponding score row would itself read the remaining positive root.

## 3. Simultaneous signed dictionary, cross-code, and scope

For each \(i,j\), combine the selected distinct q parameter with its own p parameter \(T_{ij}\) by CRT. The resulting true integer parameter may be varied by \(q p_i\). Keep it in a polynomial-sized interval by choosing its multiple from an interval of length \(\asymp q^2\); use disjoint such ranges with a sufficiently large fixed ratio of scales for \(j=1,2\). At each other \(p_\ell\) this multiple runs through residues with bounded multiplicity. Exclude signed collisions against all previously selected actual roots, the fixed six, the two prescribed own triples of \(p_\ell\), and the within-triple signed equalities. Each target coordinate is a nonconstant polynomial of degree at most three, and internal comparisons are nonzero polynomials. The total excluded fraction over all \(p_\ell\) is
\[
       O\!\left(\frac{N(N+1)}{q^2}\right)<1
\]
for a small enough absolute choice of \(N/q\). At its own prime the preassigned six signs were already clean and all earlier choices avoided its reserved values. This gives one actual dictionary signed-injective at **every** used \(p_i\) and at \(q\); since all are inert for cubes, the score dictionaries are signed-injective too. The true parameter \(T\) is \(\asymp q^5\), hence the largest real root height is \(M\asymp q^{31}\), far from the critical height.

For every \(p_i\), use the actual center \(e\), the first outer \(s_1(T_i)\) on the left and the second outer \(s_2(T'_i)\) on the right. They lie in the same two literal vertical p-rows as the center and in different q-columns. The active source chords share the center's first positive root and use its two different negative roots; the active target chords use the two different anchored positive roots and respectively one real negative root. The selected exact quotient charts are live. These are three different ordered physical records, not a left-to-right copy. The two exact \(\Delta\Sigma\)'s against the center differ (the second physical parameter range was taken much larger), so their exact \((J,\Delta\Sigma,\Delta\Tau)\) codes are different on the C02 ledger. The exact \(J\)'s are nonzero at these heights: the outer raw ordinary defects grow quadratically in the parameters and the quartic term of the C02 potential dominates the fixed center value. Every \(U_{ij}\) is nonzero by its growing actual positive root.

The same five exposed roots \(e\) and \(L A\) thus have \(\gg n\) different first-side raw moment words at one exact \(h\) and common \(q\), now with an independent \(p_i\)-label and a real distinct companion leaf at each such label. This does **not** furnish many independent pairs at a fixed \(p_i\), a positive mass lower, all extra graph selections of the genuine C04/C08 operator, or a relation between the actual phase labels. It only certifies the precise arithmetic/C02-code conditions stated here; in particular it does not challenge the retraction of a same-record identification.

[Exact arithmetic and clean CRT replay](../experiments/verify_support_dual_native_five_root_two_towers.js) includes the auxiliary polynomial/gcd certificate and deterministic simultaneous lifts. At \(q=2003\) it constructs \(36\) distinct assigned \(p_i\)'s and \(72\) real outer incidences (two separate leaves at each), \(73\) distinct q-columns including the center, and one signed-clean \(222\)-root dictionary at every used prime.
