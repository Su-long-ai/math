# An integer three-axis recut code and stronger score-pole divisors on true original pairs

Two related conclusions on the [full untagged score-displacement product](https://github.com/Su-long-ai/math/blob/8d4131d2aa7a6bb4da8e1e2f5550d404af3af2b9/notes/support-native-exact-H-recut.md#1-recut-by-the-actual-upper-score-displacement). First, a polynomial integer row label gives an additive difference with divisor-many exact preimages, and **even its signed squareclass has a fifth-scale receiver for a growing menu**. Second, applying the [single rational pole construction](https://github.com/Su-long-ai/math/blob/230af495eac1ea19b00866b2ceb33aa598978fe2/notes/original-single-pole-sum-eight-root-code.md) to true **scores rather than gap ratios** saves one full root exposure in the private-pole loss and makes the pole packets automatically prime-disjoint from all three of these exact score axes. Neither supplies a small global alphabet of integer tags or of measured prime names.

## 1. The polynomial integer code

Let the four literal directed chord scores from the eight roots be \(a,b;c,e\), where the row \(R\) has \(a,b\), the other row \(S\) has \(c,e\), and \(D=a-b=c-e\). Thus \(T=\theta(S)\), swapping its chords and reversing both, has first score \(g_T=-e=D-c\) and the same displacement \(D\). Write \(t=a-c=b-e\) for the original common score level, and \(s=a+e=b+c\) for the exact other diagonal. Here the ambient root bound is \(M\), the original set has size \(n\), and every exact nonzero directed score has at most \(L=M^{o(1)}\) physical lifts by the elementary cubic gap-divisor argument. Work on the usual nonzero-score (strict positive-tail) domain; old zero-score degeneracies retain their prior accounting. No gap-difference or midpoint-norm restriction is needed here.

At fixed \(D\), define the **integer** unary label \(Z_D(R)=Dg_R(g_R-D)\). Direct subtraction gives
\[
 I=Z_D(R)-Z_D(T)
   =D(g_R-g_T)(g_R+g_T-D)=Dts .
\]
If a nonzero \(I\) is supplied, enumerate its signed ordered factor triples \((D,t,s)\) at divisor cost. Recover \(g_R=(D+t+s)/2,\ g_T=(D-t+s)/2\); equivalently all four exact chord scores are fixed. Every true ordered eight-root fibre has size \(L\), uniformly including the sum over \(D,t,s\). If \(D=0\), choose one true chord per row and finish each equal-score row, costing \(Ln^4\). When \(D\ne0\) and \(I=0\), fix all four true roots of \(R\); \(g_T\) is \(g_R\) or \(D-g_R\), so these cases cost \(Ln^4\) as well. Integer sign and parity compatibility are filtered after the divisor step; parity never increases the bound.

For the [true superlinear-prime positive Fejér stock](https://github.com/Su-long-ai/math/blob/6a6b9a012d641903d0a8fe7d5af5be2b53b947ac/notes/support-native-reciprocal-super.md#3-literal-normalized-h-many-superlinear-marks-on-the-same-original-pair), the exact unary fibre at nonzero \(D\) has at most \(2L\) rows by the quadratic in \(g_R\), and \(H(Z_D)=O_P(M^9)\). Normalize by a single integer \(B_0>\max|I|\) of polynomial height. The exact lightness and Fejér arguments apply to \(Z_D/B_0\) with the same independent full \(D\)-product. Every nonzero tested residue \(I/B_0\equiv h\bmod q\) at \(q\nmid B_0\), \(0<|h|<q\), is fresh from **all** three axes, since \(q\nmid Dts\). For any one over-height packet along this test, product \(>2B_0\) suffices for integer CRT recovery of \(I\); there are no varying row denominators. The prime names are still record-dependent.

## 2. Only the signed squareclass, with growing menus inside two true fixed chords

For a nonzero integer \(m\) let \(\operatorname{sf}(m)\) be its signed squarefree part. Fix any two of the four actual chord slots (four real roots); their scores fix one of \(D,t,s\) and a signed sum \(C\) of the other two. Each possible choice is explicit:
\[
\begin{array}{c|c|c}
\text{fixed scores} & \text{fixed axis} & \text{fixed sum/difference of other axes}\\ \hline
a,b &D&s+t=a+b\\
a,c &t&s+D=a+c\\
a,e &s&D+t=a-e\\
b,c &s&D-t=c-b\\
b,e &t&s-D=b+e\\
c,e &D&s-t=c+e .
\end{array}
\]
For \(C\ne0\) and \(I\ne0\), the supplied \(\operatorname{sf}(I)\) fixes the squareclass of the product of the two remaining axes, with known sign change if the fixed equation used a difference. If two nonzero integers \(d_1,d_2\) satisfy \(d_1+d_2=C\), then \(\gcd(d_1,d_2)\mid C\). Thus away from \(C\), the odd valuations of their product distinguish exactly the disjoint odd supports of their two individual squareclasses. Equivalently, each prime in the known product class may be distributed between the two supports, and at primes dividing \(C\) there are two parity choices consistent with that class. Therefore at most \(2^{O(\omega(C)+\omega(\operatorname{sf}(I)))}=L\) pairs of individual signed squareclasses \((\lambda,\nu)\) are possible. Write \(d_1=\lambda x^2,d_2=\nu y^2\). The nonzero equation \(\lambda x^2+\nu y^2=C\) gives \(L\) box-bounded candidates: multiply by \(\lambda\) and apply the nonzero quadratic norm/divisor calculation (split norms give the two divisors; for nonsplit norms factor ideals of the fixed norm in the quadratic field and count \(O(\log M)\) units per ideal). All coefficients and bounds are polynomial in \(M\), and the real quadratic fundamental unit has an absolute positive log lower bound. Recover all four scores and their remaining exact nonzero lifts.

If a particular chosen \(C=0\), the two **fixed** actual chord scores in that row of the table are equal or negatives. Choose one chord (\(n^2\)), read the other at exact nonzero score (\(L\)), choose a third chord (\(n^2\)), and read the fourth, costing \(Ln^4\) globally. So the fixed-anchor result on nondegenerate records permits an arbitrary anchored menu of \(J\) squareclasses at total cost \(LJn^4\), with \(Ln^4\) exceptional records. In particular a corrected uniform bound with **one** class is \(Ln^4\), not \(Ln^5\).

Take \(1\le Y\le M^{O(1)}\). If a known nonzero polynomial-height \(K\) is allowed to depend arbitrarily on the two fixed physical chords, the condition
\[
 \prod_{\substack{p\nmid K\\v_p(I)\ {\rm odd}}}p\le Y
\]
has at most \(O(Y)\,2^{\omega(K)+1}\) signed squareclass candidates for those anchors. It costs \(Ln^4(1+Y)\) globally. Choose \(K\) to include the fixed axis and \(C\) from the table. Every prime in this display belongs to exactly one of the two unknown axes (if it divided both, it would divide \(C\)), does not divide the fixed axis, and has odd valuation in its own axis. Define the true private odd radical \(P_D=\prod_{p\nmid ts,\ v_p(D)\,\mathrm{odd}}p\), and similarly \(P_t,P_s\) on \(I\ne0\). Outside \(Ln^4(1+Y)\) original records one has **all**
\[
                   P_D P_t>Y,\quad P_D P_s>Y,\quad P_t P_s>Y .
\]
Indeed use three table rows fixing the three axes respectively, and each displayed private product is at least the corresponding \(K\)-external odd product. Consequently at most one of the three pairwise coprime factors \(P_D,P_t,P_s\) can be \(\le\sqrt Y\), and their product exceeds \(Y^{3/2}\). In a hypothetical \(n^{5+\delta}\) stock and \(M\le n^{C_*}\), \(Y=n^{1+\delta-\epsilon}\) costs only a power-small fraction for every fixed \(0<\epsilon<\delta\). There is no claim that each prime is individually polynomial sized.

The same exact norm argument proves a shifted version on **the same original pair**. Fix the two upper chords, so \(D\ne0\) is known. Choose any fixed list of distinct integers \(\ell_i\), and consider \(F_i=t+\ell_iD\). Every \(F_i=0\) costs \(Ln^4\), since \(t\) then is known after exposing the upper chords. The difference \(F_i-F_j=(\ell_i-\ell_j)D\ne0\) is known at these anchors. Prescribe a polynomial-height \(K\) (depending on those anchors) containing \(D\prod_{i<j}(\ell_i-\ell_j)\). Fixing \(\operatorname{sf}(F_iF_j)\) reduces to the two-variable nonzero norm with this known difference, giving \(Ln^4\) total per class. Outside \(Ln^4(1+Y)\) records the two \(K\)-external odd radicals have product \(>Y\) for every pair of distinct indices, because the radicals are disjoint outside \(K\). Thus all but at most one of any fixed number of actual shifted axes have pairwise coprime \(K\)-external odd radicals \(>\sqrt Y\). The constants here depend on the fixed number of shifts. These are markable true integer factors; no assertion that they are all factors of a single polynomial additive difference is made.

## 3. One reciprocal score label: larger private denominator packets

A separate additive label puts a full multi-direction packet in one reduced denominator. Take an even fixed list of distinct integers \(c\) closed under \(c\mapsto -c-1\) and let
\[
   u_R=g_R/D,\quad L_{R,c}=g_R+cD,\quad
   \Psi(u)=\sum_c\frac1{u+c},\qquad
   W=D(\Psi(u_R)-\Psi(u_T)).
\]
Thus the summands are literally \(\pm D^2/L_{R,c}\) or \(\pm D^2/L_{T,c}\). Unlike the earlier rational-gap pole argument, knowing a single integer \(L_{R,c}\) at fixed \(D\) gives \(g_R\) exactly, at cost \(L\) rows, **not** \(Ln\). Zero poles cost \(Ln^4\) by fixing the opposite four roots first, then \(D\) and \(g_R\).

Fix the other four actual roots, hence \(D\) and all their nonzero \(L_{T,c}\). Take \(K_R\) to be a nonzero integer containing \(D\), all these opposing poles and every nonzero difference of two tested \(c\)'s; one may include additional polynomial-height integers known from the opposite four roots. Define
\[
    P_{R,c}=\prod_{\substack{p\mid L_{R,c}\\p\nmid K_R}}p .
\]
If \(P_{R,c}\le Y\), at most \(O(Y)\) external squarefree supports occur; conditional on each, a polynomial-height integer \(L_{R,c}\) has support in a single polynomial-height integer \(N\), giving \(L\) possibilities by the usual elementary Rankin estimate for integers supported on primes of \(N\). This bounds failures by \(Ln^4(1+Y)\) across all original pairs, for the two shores and the fixed menu. In an odd-valuation-only variant an extra square part of \(L_{R,c}\) would remain, so that variant is **not** asserted at the same cost.

Every \(p\mid P_{R,c}\) is a pole of exactly one true summand in \(W\): on its own shore \(L_{R,c}-L_{R,c'}=(c-c')D\) is not divisible by \(p\), and the opposite poles are all excluded in \(K_R\). Thus it divides the reduced denominator to the full exact exponent \(v_p(L_{R,c})\). The \(2m\) packets are pairwise coprime when the list has \(m\) directions. They are also all coprime to \(D,t,s\): \(D\) is excluded directly, \(L_{R,c}-L_{T,c}=s\), and \(L_{R,c}+L_{T,-c-1}=t\). The reverse implications for the opposite shore are identical. This separation from the three genuine axes needs no preassigned prime from them.

Assume \(M\le n^{C_*}\), a proposed excess \(n^{5+\delta}\), and \(Y=n^{1+\delta-\epsilon}\) with fixed \(0<\epsilon<\delta\). Choose a symmetric list with even size \(m=O(C_*)\) and \(m(1+\delta-\epsilon)>6C_*\), with room for a fixed constant. On the retained pairs the per-shore packet product \(>Y^m\) exceeds twice the square of the actual \(O_P(M^3)\) height of \(g_R/D\) and \(g_T/D\). Given the reduced denominator of one exact \(W\), enumerate assignments of its prime factors to the \(2m\) shore/direction slots or to an unused slot, at cost \((2m+1)^{\omega(\operatorname{den}W)}=L\). One assignment contains the actual packets. On that assignment \(u_R\equiv-c\pmod{P_{R,c}}\) and analogously for \(T\), giving at most one reduced rational of the stipulated true height on each shore by rational reconstruction. Now \(W\ne0\) by a private pole, and its exact numerator recovers \(D=W/(\Psi(u_R)-\Psi(u_T))\). Recover both true scores and all eight roots by exact divisor fibres, with no midpoint quadratic norm or gap-ratio hypotheses. The **denominator alone** has at most \(Ln^2\) physical preimages on this domain: after reading the two ratios, expose one real chord for its nonzero \(g_R\), and read \(D=g_R/u_R\). This is a separate capped-fibre conclusion, not an upper bound on the total number of denominators.

The nonconstant fixed-degree rational mapping \(g_R\mapsto Z_D(R)=D\Psi(g_R/D)\) at fixed \(D\ne0\) has bounded numerical fibres times \(L\), polynomial heights, and only divisor-many bad unit primes per row in the superlinear bank. Thus the same [one-variable Fejér argument](https://github.com/Su-long-ai/math/blob/6a6b9a012d641903d0a8fe7d5af5be2b53b947ac/notes/support-native-reciprocal-super.md) can first be run on the full genuine product. Removing the \(Ln^4(1+Y)\) bad **pairs afterwards** preserves a subpower-retained original excess; it is not a positive statement for an arbitrary edge mask. The measuring primes of this last construction are not the private pole primes read from the denominator.

The [exact regression](https://github.com/Su-long-ai/math/blob/9bcb1092b7dfb73f6213cd8735a3b0f58e933888/experiments/support-integer-three-axis-and-score-poles.js) checks all six frozen chord relations, the three-factor tag, and the disjoint pole/axis valuations on eight positive distinct actual roots. It is not evidence that the unresolved global label-price inequality follows.