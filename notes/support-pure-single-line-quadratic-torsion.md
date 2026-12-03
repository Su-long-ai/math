# Power-rich true pure-cubic single lines force quadratic 3-torsion

Scope: one **supplied literal lower line**, one exact hub/top offset, and actual signed integral roots. This does not show that an arbitrary high-energy input supplies such a line, or that varying lines give distinct quadratic fields. The conclusion is about ordinary class groups, not merely Mordell–Weil rank.

## 1. Physical statement; singular cases

Fix a height exponent \(B_0\), and \(M\ge 2\). Let \(a,b,x,y,C_0\) be integers bounded by \(M^{B_0}\) in absolute value, with \(\gcd(a,b)=1\), \(ab(a-b)\ne0\). Put
\[
 F(s)=(as+x)^3-(bs+y)^3-C_0=A s^3+B s^2+C_1s+D,\qquad
 \Delta=\operatorname{disc}(F).
\]
Count distinct genuine solutions \(z^3=F(s)\), \(s,z\in\mathbb Z\), \(|s|,|z|\le M^{B_0}\); a fixed opposite overall sign is absorbed by \(z\mapsto-z\). Let \(K\) be this count. For every fixed \(\nu>0\), if \(K\ge M^\nu\) and \(M\) is sufficiently large in terms of \((B_0,\nu)\), then \(\Delta\ne0\) and
\[
 \left|\operatorname{Cl}\big(\mathbb Q(\sqrt{\Delta})\big)[3]\right|
 \ge K^{c(B_0,\nu)},\qquad
 \left|\operatorname{Cl}\big(\mathbb Q(\sqrt{-3\Delta})\big)[3]\right|
 \ge K^{c(B_0,\nu)}
\]
for a positive \(c(B_0,\nu)\). Both fields are actual quadratic fields in this case. This applies to \(K\ge n^\delta\) at polynomial height \(M\le n^{O(1)}\).

For literal lower points \((X,Y)=(as+x,bs+y)\), a primitive slope extracted from two distinct integral lower points and any integral basepoint have polynomial height. Primitivity makes \(s\) integral, and a nonzero integer slope bounds \(|s|\) by the original root diameter. In the pure-cube B10 fan, substitute the signed moving score \(c=\varepsilon(z^3-h^3)\) into the fixed top slot \(v=c+k\) and the supplied lower affine line for \(v=X^3-Y^3\). The offset \(C_0\) is the *same exact score combination* for all retained points, not a modular residue. A fixed \((X,Y)\) pins \(z\). If the rest of the fan row has only boundedly many other fixed-score, nonzero lower chords still to be chosen, each has divisor-many possibilities (the ordinary difference divides the fixed score and pins a quadratic in the sum). Thus these frozen slots do not affect a fixed positive exponent in translating between raw row counts and distinct \((s,z)\). Do not apply this to other freely varying data or unpaid zero chords. See [the conditional B10 line reduction](support-b10-fan-multiquadratic-line-reduction.md) for the role of a supplied line.

If \(\Delta=0\), a triple root forces \(ay-bx=0\) since the discriminant of \(F'\) is \(36ab(ay-bx)^2\). Then necessarily \(C_0=0\) and \(F=(a^3-b^3)(s+x/a)^3\). A nonzero \(z\) would make \(a^3-b^3\) a rational cube, excluded by Fermat's theorem for exponent three. If \(F\) has one double and one simple root, both are rational and
\[
 F(s)=\lambda L_1(s)^2L_2(s)
\]
with distinct primitive integral linears and rational \(\lambda\ne0\), all at polynomial height by the rational root theorem. The gcd of their nonzero evaluated values divides the fixed linear resultant. Outside its primes and those of the numerator and denominator of \(\lambda\), each valuation of \(L_i(s)\) is a multiple of three. Hence the two cube classes have \(M^{o(1)}\) possibilities. In each class write \(L_i(s)=d_i u_i^3\); elimination of \(s\) gives a bounded-height binary cubic norm equation \(A'u_1^3-B'u_2^3=N\), with \(A'B'N\ne0\). There are \(M^{o(1)}\) bounded solutions: factor off a rational linear factor in the split case, and otherwise use \(\mathrm{Norm}(A'u_1-\theta u_2)=A'^2N\), \(\theta^3=A'^2B'\). There are divisor-many principal ideals, and unit logarithms in bounded degree have a uniform positive separation by Northcott applied to bounded-height units (torsion is bounded). See [the power-class note](support-score-powerclass-prefix.md#1-uniform-bounded-height-power-difference-norm). Counting also the at most three zeros, every singular case has \(K=M^{o(1)}\).

## 2. Exact Mordell points and lattice packing

For nonzero discriminant define the polynomial covariants
\[
 H=F'^2-\tfrac32 FF'',\qquad G=2F'H-3FH'.
\]
The coefficients of \(H\) are \(B^2-3AC_1,\ BC_1-9AD,\ C_1^2-3BD\), in descending degree. Direct expansion gives \(4H^3-G^2=27\Delta F^2\). Each true \(z\ne0\) maps to
\[
  (4H(s)/z^2,\ 4G(s)/z^3)\in E_{-432\Delta}(\mathbb Q),
  \qquad E_b: Y^2=X^3+b .
\]
Every fibre has at most six points: fixing \(X\) implies \(X^3F(s)^2=64H(s)^3\), a nonzero polynomial equation of degree at most six. At a simple root of \(F\) one has \(H=F'^2\ne0\), proving nonidentity. For each true \(s\), \(z\) is unique. All coordinates have logarithmic height \(O_{B_0}(\log(2M))\).

Write \(-432\Delta=d^6 b\) with positive integer \(d\) and sixth-power-free nonzero \(b\), and rescale the coordinates by dividing by \(d^2,d^3\). The height order and fibre bound are unchanged. [Voutier–Yabuta, Theorems 1.2 and 1.3](https://arxiv.org/pdf/1305.6560), give canonical height \(O_{B_0}(\log(2M))\) on these points and a minimum \(\gg\log(2|b|)\) for non-torsion points. For the latter, use their positive logarithmic coefficient for large \(|b|\), then the positive lattice minimum for each of the finitely many remaining curves of positive rank. Torsion has absolutely bounded order. In the rank-\(r\) real Mordell–Weil lattice with squared norm the canonical height, disjoint balls of half the minimum distance centered at the images give
\[
 K\ll \left(1+C_{B_0}\sqrt{\frac{\log(2M)}{\log(2|b|)}}\right)^r. \tag{1}
\]
The absolute outside factor includes torsion, the fibre cap, and \(z=0\).

## 3. Rank transferred to actual class 3-torsion

Set \(L=\mathbb Q(\sqrt b)\), \(L'=\mathbb Q(\sqrt{-3b})\), allowing \(\mathbb Q\) in the trivial-character cases, and let \(\rho_3(L)=\log_3|\operatorname{Cl}(L)[3]|\). We use
\[
 r\le \rho_3(L)+\rho_3(L')+4\omega(6|b|)+O(1). \tag{2}
\]
There is no squarefree-congruence assumption. The rational 3-isogeny \(\phi:E_b\to E_{-27b}\) has kernel \(O,(0,\pm\sqrt b)\); the dual has character \(\chi_{-3b}\), and the composition is \([3]\). See [Top, Sections 3–4](https://www.math.rug.nl/~top/3rank.pdf) for the isogenies and Kummer maps. For the dual quotient on \(E_b\), the connecting map injects into \(H^1(\mathbb Q,\ker\hat\phi)\). Over \(L\) the character of \(\ker\hat\phi\) is cyclotomic modulo three, so its cohomology is \(L^*/L^{*3}\) by Kummer theory; restriction is injective because \([L:\mathbb Q]\le2\) is prime to three. For the other isogeny quotient use \(L'\), where \(\chi_b\) is cyclotomic. This includes torsion points without taking a potentially zero coordinate as a Kummer element.

At a prime outside \(6b\), both curves have good reduction and the degree-three isogeny extends étale. Over the maximal unramified extension the reduction of any local point has a preimage over the algebraic closure of the residue field, and Hensel lifting gives an unramified preimage. Thus the local Kummer class is unramified and its valuation in the local multiplicative description is divisible by three (the unramified extension does not enlarge the value group). Consequently the global Kummer classes lie in the subgroup of cube classes with valuations divisible by three away from the primes \(S\) over \(6b\). Taking fractional ideals in the \(S\)-integer ring maps this group onto its class 3-torsion, with kernel the \(S\)-units modulo cubes. The latter has dimension \(|S|+O(1)\) in degree at most two. Localizing the finite class group cannot increase its 3-rank, and \(|S|\le2\omega(6|b|)\) in each field. Finally \(3^r\le |E_b/[3]E_b|\) is bounded by the product of the two isogeny indices (the intermediate factor is a quotient of \(E_{-27b}/\phi E_b\)). This proves (2).

Since \(b=-432\Delta/d^6\), the two fields are exactly \(\mathbb Q(\sqrt{-3\Delta})\) and \(\mathbb Q(\sqrt{\Delta})\). Scholz reflection, recalled in [Top, Introduction](https://www.math.rug.nl/~top/3rank.pdf), gives 3-ranks differing by at most one. When either character is trivial the other field is \(\mathbb Q(\sqrt{-3})\), and both ranks are zero.

It is not enough to combine (1)–(2) with a crude \(r\gg\log K/\log\log M\). The trivial class-number upper bound gives \(r\ll\log(2|b|)\), since the field discriminants are \(O(|b|)\). With \(L_0=\log(2M)\) and \(u=\log(2|b|)/L_0\), (1) implies
\[
 \log K\ll 1+ L_0 u\log(1+C_{B_0}/\sqrt u).
\]
The function \(u\log(1+C_{B_0}/\sqrt u)\) tends to zero as \(u\) tends to zero. Thus \(K\ge M^\nu\) forces \(u\gg_{B_0,\nu}1\), and the ball-packing base in (1) is bounded. In particular \(r\gg_{B_0,\nu}\log K\). Since \(|b|\le M^{O(B_0)}\), the uniform estimate \(\omega(6|b|)=o(\log M)=o_\nu(\log K)\) holds. Apply (2) and reflection again to get both 3-ranks \(\gg_{B_0,\nu}\log K\). This proves the asserted bound for the *full class-group 3-torsion*. It rules out power-many rows on a sequence of lines/offsets whose discriminant fields have 3-rank \(o(\log M)\), or whose sixth-power-free \(b\) is \(M^{o(1)}\).

## 4. One non-origin line, moving exact shifts

Fix \((a,b,x,y)\) with \(d_0=ay-bx\ne0\) and \(ab(a-b)\ne0\); let \(C_0\) vary at polynomial height. Direct expansion gives the depressed-cubic identities
\[
 \begin{split}
 P&=B^2-3AC_1=9ab\,d_0^2,\\
 U&=2B^3-9ABC_1+27A^2D,\\
 27 A^2\Delta&=4P^3-U^2 .
 \end{split}
\]
Both \(P\) and \(U\) are invariant under changing the integral line basepoint; \(U\) is affine with nonzero slope in the *literal* offset \(C_0\). Fixing the signed squarefree \(\delta\) of \(\Delta\ne0\) gives
\[
 U^2+27 A^2\delta\,w^2=4P^3\ne0,\qquad \Delta=\delta w^2 .
\]
This fixed-field fibre has \(M^{o(1)}\) offsets uniformly: a bounded-height quadratic norm equation (or direct integer factorization if split), to which the same ideal/unit argument applies. This holds whether or not a shift has any true roots. For a line through the origin (\(d_0=0\)), each \(C_0\ne0\) is already divisor-thin by the above binary cubic norm after clearing the rational translation \(x/a\); \(C_0=0\) is excluded except for the zero root by Fermat as above.

Consequently an independent supplier of many distinct **power-rich exact shifts on one and the same non-origin line** would produce as many high-3-torsion quadratic fields up to a subpower loss. This deduction is not valid when the line also varies. Neither such a supplier at useful density nor an appropriate upper count of fields at their actual sizes is established here. A generic power upper bound for class-group 3-torsion in terms of the field discriminant does not contradict the lower bound in Section 1.

## 5. Dual field fibre: parallel lines at one exact shift

Writing \(d_0=ay-bx\) and \(S=a^3+b^3\), use a rational shift of \(s\) to take the basepoint \(x=0,y=d_0/a\) in the translation-invariant \(U\) of Section 4. This gives
\[
 U=-27(Sd_0^3+A^2 C_0),\qquad
 \Delta=-27\bigl[(d_0^3+S C_0)^2-4(ab)^3 C_0^2\bigr].
\]
Fix the primitive direction \((a,b)\) and one nonzero exact \(C_0\), now allowing the parallel line label \(d_0\) to vary. At a fixed signed squarefree class \(\delta\) of \(\Delta\ne0\), set \(V=d_0^3+S C_0\). Then
\[
 (9V)^2+3\delta w^2=324(ab)^3 C_0^2,\qquad \Delta=\delta w^2.
\]
The right side is fixed nonzero. The same norm argument bounds the number of literal parallel lines by \(M^{o(1)}\), because \(V\) determines \(d_0\). One can even fix only \(ab\ne0\) and \(C_0\), since the signed factor pairs of \(ab\) give divisor-many primitive directions. For \(C_0=0\) the discriminant is \(-27d_0^6\); this case is already excluded on nonzero literal triples by Fermat, independently of the class argument.

In either of these two supplied families (one literal line and moving \(C_0\), or one \(ab\) and nonzero \(C_0\) with moving \(d_0\)), the number of carriers with at least \(K\ge M^\nu\) true points and fundamental field discriminant at most \(X\) in absolute value is
\[
 \ll_{\nu,B_0,\epsilon} M^\epsilon X K^{-c(B_0,\nu)} .
\]
Indeed each field occurs only divisor-many times, and the sum of class 3-torsion sizes over all quadratic fields of discriminant norm up to \(X\) is \(O(X)\) by Davenport–Heilbronn (see [Bhargava–Varma, Theorem 1 and Sections 2–3](https://www.math.toronto.edu/~ila/BV.pdf)). This compares the supplier to the **fundamental** discriminant scale. The polynomial-image subset here is not a family specified by assigning a fixed set of finitely many local conditions. A theorem about the mean over such local specifications therefore does not on its own replace \(X\) by the number of prospective shifts or parallel lines. No supply at a favourable scale \(X\) has been shown.

[Exact BigInt regression](../experiments/check_support_single_line_mordell_covariant.js) checks 5,666 genuine smooth triples, the opposite sign, change of integral basepoint, the parallel-line discriminant identities, and the genuine singular double-root triple \((X,Y,z)=(115,83,105)\). This verifies the algebra only, not the height or descent theorems.
