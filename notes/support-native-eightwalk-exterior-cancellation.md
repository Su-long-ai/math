# Exact native eight-walks: an early cancellation price and a genuine exterior obstruction

**Unrestricted scalar E8 OPEN.** This concerns the same exact canonical determinant as the [real six-walk](https://github.com/Su-long-ai/math/blob/25810598876bb60e4d6aece26aedf8c4840dde83/checkpoints/original-real-ceva-sixwalk-and-pinned-rational-menu.md), not a replacement of the literal \(H'\) by its numerator. In an original same-score box with \(m\) physical rows on each shore, repeated directions, early-supported cancellation and genuine paired linear-factor identities have an \(m^5\) count. There are **actual** original eight-walks, live at two common primes even for the full mixed circulation, whose exterior cancellation is large relative to real height. This is a counterexample to automatic small exterior cancellation, **not** to an \(m^5\) count, a power-scale prime-bank estimate, or the main theorem.

## 1. Freeze four actual targets and one actual source

At the true nonzero level \(C\), write the source and target gaps as \((j,r),(k,s)\), with nonzero ordinary gaps, and \(P(E,F)=jk-rs\). Work on live edges where this is nonzero. Away from the already paid zero-centre-norm domain the [exact slope multiplicity](https://github.com/Su-long-ai/math/blob/25810598876bb60e4d6aece26aedf8c4840dde83/checkpoints/original-real-ceva-sixwalk-and-pinned-rational-menu.md) is \(L=M^{o(1)}\) physical rows per signed rational ray at this same integer \(C\). The rank-two factors on each side of the native integer \(I=C(j-r)ks(k-s)P\) are unary and cancel from the literal alternating product. Its exact eight-walk equation is
\[
                \Gamma=\prod_{i=0}^3 P(E_i,F_i)/P(E_{i+1},F_i)=1 .
\]
Indices are cyclic. This equation is in particular the actual full-Mellin condition modulo a sufficiently deep **common** prime power, by polynomial height and unit denominators. A shallow-only congruence or a wild-only congruence is not silently identified with equality.

On a true cycle with four distinct target rays freeze \(E_0,F_0,F_1,F_2,F_3\). Work where all four auxiliary **actual** baseline determinants \(P(E_0,F_i)\ne0\). For \(i=1,2,3\), define the signed rational
\[
    L_i=\frac{P(E_i,F_i)P(E_0,F_{i-1})}
              {P(E_i,F_{i-1})P(E_0,F_i)}
          = \frac{A_i}{B_i},\qquad B_i>0,\quad (A_i,B_i)=1 .
\]
Then \(\Gamma=1\) is \(\prod L_i=1\). Each \(L_i\) is a nonconstant fractional-linear function of the true ray \(j_i/r_i\), as the two frozen target rays differ. Thus knowing all three exact \(L_i\)'s determines the missing true rows up to \(L^3\).

Now set \(g=\prod|A_i|=\prod B_i\) at equality. Let \(D_0\ne0\) be **any polynomial-height integer function of just the five frozen physical rows** and any earlier fixed parameters. If the factor of \(g\) outside the prime support of \(D_0\) is at most \(J\), that family costs \(O(LJm^5)\) physical walks. Indeed there are at most \(J\) candidates for the outside part. The inside part, although not necessarily a divisor of \(D_0\), also has polynomial height, and the number of such integers supported on the primes dividing \(D_0\) is \(M^{o(1)}\) uniformly: for every \(\eta>0\), Rankin gives \(M^{O(\eta)}\prod_{\ell\mid D_0}(1-\ell^{-\eta})^{-1}=M^{O(\eta)+o(1)}\). This uses \(\omega(D_0)=O(\log M/\log\log M)\) and \(\sum_{j\le\omega(D_0)}j^{-\eta}=o(\log M)\). Given \(g\), factor both products into three signed numerators and three positive denominators; the fixed-order divisor bound gives \(L\) lists. This proves the claim without giving any late prime name for free. Outside the early support, any cancellation prime must appear in determinants of two **different unknown sources**, because each \(A_i/B_i\) is in lowest terms. Those two actual edges may in general share a target. The construction below has two disjoint such edges.

If an auxiliary baseline determinant \(P(E_0,F_i)\) is zero over the integers, it is not a live-graph edge assumption: fixing \(E_0\) prescribes that one physical target ray up to \(L\). There is a constant-cost way to remove this loophole when the intended application only needs a positive fraction of its genuine stock. Color each distinct exact rational ray independently left or right, keeping a physical source when \(j/r\) is left and a physical target when \(s/k\) is right. Each live physical edge has different ray values on its two shores, hence is retained with probability \(1/4\), with its original weight. One deterministic choice retains at least a quarter of the full original weight on the already selected native graph. Now **every** auxiliary cross-shore baseline determinant is nonzero, even off the retained edges. This is a unary pre-frequency deletion; if needed rerun an original pointwise witness on the resulting actual stock. It does not upper-bound the eight-walks of the unthinned graph that fail the baseline condition.

Repeated **exact rays** on either shore have the unconditional bound \(O(Lm^5)\) for exact \(\Gamma=1\). An adjacent repeat cancels its intervening target locally and costs at most \(L m\) times the genuine \(Lm^4\) six-walk count. An opposite repeated source ray splits the equation into a product of two true four-walk ratios about that ray. For each remaining source ray \(v\) unequal to it, the pinned four-walk ratio has the form \(h_v(F_1)/h_v(F_2)\), with \(h_v\) nonconstant fractional-linear and of polynomial height. Its exact ratio histogram has squared \(\ell^2\) norm \(\ll Lm^2\) by the [bounded-height rational fourth-moment lemma](https://github.com/Su-long-ai/math/blob/781f97755a42191ffcfea107e4d771918011a87c/notes/original-same-prime-high-wild-canonical-mellin.md#2-a-bounded-height-rational-moment-lemma), with the paid target-ray multiplicity. Summing the histograms in \(\ell^2\) over the at most \(m\) physical remaining sources gives \(Lm^2\). The \(O(L)\) radial sources have histogram solely at one and each mass at most \(m^2\), costing the same. Cauchy for the two ratios, then the \(m\) anchored directions and the \(L\) repeat multiplicity, gives \(Lm^5\). The reverse estimate follows by transposition. The same counts dominate any fixed physical edge mask and absolute row weights \(\le1\). They do not assume positive off-diagonal Fourier coefficients after imposing an additive phase.

## 2. A different \(m^5\) branch even if the exterior factor is huge

Suppose in **one fixed, nonadaptive projective frame on the two actual rays** the nonzero canonical determinants, after unary gauge factors, are \(a(E)b(F)-c\) with \(a,b\) injective nonzero projective readings; here \(c\) is a constant on the box. Suppose their two signed four-factor **multisets agree** across the genuine eight-walk. This is stronger than product equality. With distinct directions, choose the matching permutation \(\pi\) so that
\[
                a_i b_i = a_{\pi(i)+1} b_{\pi(i)} .
\]
Set \(\sigma(i)=\pi(i)+1\). No cycle of length one is possible because then \(b_i=b_{i-1}\). If \(\sigma\) has one cycle, naming the four actual targets and one actual source reads all other \(a_i\) by successive nonzero products. If it has two 2-cycles, let \(S\) be either index pair. Multiplying along this cycle gives \(\prod_{i\in S} b_i=\prod_{i\in\pi(S)} b_i\), where \(\pi(S)=S-1\ne S\). There is an index of exact exponent \(\pm1\), so three actual targets read the fourth; one actual source per cycle then reads every \(a_i\). In both cases there are \(O(Lm^5)\) physical walks. This argument may not adapt a projective frame after reading the target which is supposedly determined. The example below belongs to this paid multiset branch; its purpose is to rule out a shortcut that would charge all walks by small exterior cancellation alone.

## 3. Genuine common-prime mixed cycles with unbounded exterior cancellation

Use the fixed cubic \(f(z)=z^3-111z\), exact \(C=220\). The familiar polynomial row at a positive integer \(u\) is
\[
 (140u^2+118u+17,\ 140u^2+108u+17;\
   70u^2+59u+10,\ 70u^2+19u-10).
\]
Its gaps are \(j=10u,r=40u+20\); its midpoints in the sum convention are \(M_1=x+y\), \(M_2=X+Y\). Replace the midpoints by \(e\) steps of the **exact integral** recurrence
\[
 (M_1,M_2)\longmapsto\big((4u+1)M_1+(8u+4)M_2,\,
                          2uM_1+(4u+1)M_2\big).
\]
This is multiplication by \((4u+1)+\sqrt{jr}/5\) on \(jM_1+M_2\sqrt{jr}\), with norm one because \((4u+1)^2-jr/25=1\). Hence it fixes \(jM_1^2-rM_2^2\) and the literal fixed score
\(4C=j(3M_1^2+j^2+4\kappa)-r(3M_2^2+r^2+4\kappa)\). Both original midpoint parities are preserved. The endpoints reconstructed as half the sum and difference are positive true integers for the fields used here.

Set
\[
\begin{split}
 a&=(171466,82381,130321,148426),\qquad
 K=20861435674021229127327916,\\
 b_i&=K/(a_i a_{i+1}),\\
 (e_i^{E};e_i^{F})&=(1197,845,566,43;\ 195,698,2318,242).
\end{split}
\]
Take \(T\equiv46493\bmod(15\cdot59\cdot197)\), with \(T\) positive, and use
\(u_{E_i}=(a_iT-8)/15,\ u_{F_i}=(b_iT-8)/15\) and those individual Pell exponents. All \(a_i,b_i\) are distinct positive integers congruent to 1 modulo 15. The midpoint polynomials have positive leading coefficients, degree \(e+2\), and leading ratio 2 between the upper and lower midpoint; all eight exponents are distinct. Thus the 32 actual integers are distinct for sufficiently large \(T\), and the eight exact \(G=f(x)-f(y)\)'s have different leading degrees \(2e+5\), hence are distinct as well. The height \(M\asymp T^{2320}\) has fixed exponent. In particular no pile-up of raw rows is used in this example.

The physical determinants are exactly
\[
              P(E_i,F_j)=-\frac{20}{3}\,(a_i b_j T^2-4).
\]
The positive/negative factors have the same four-element multiset by
\(a_i b_i=K/a_{i+1},\,a_{i+1}b_i=K/a_i\); all unary factors cancel in the literal \(I\)-circulation. At both \(q=59,p=197\), the exact integer \(G\)'s share a residue (33 and 102 respectively), and every true lag in the cycle is therefore nonzero and divisible by the common \(qp\). The actual first \(H'\) and original \(I\) are units on all eight edges at both primes. Their literal \(H'\) alternations vanish at **both** primes, with no modulus shift. Each individual edge has eight signed-distinct residues at either prime, and at \(p=197\) all 32 signed residues are distinct simultaneously. These local facts are direct calculations by the displayed recurrence and full literal formula; they persist on the whole CRT progression. Thus the walk really survives original shallow mixed orthogonality at both actual primes and full Mellin lifting to arbitrary depths. This does not claim an exact rational equality between the additive \(H'\)'s.

For its \(E_0,F_0,\dots,F_3\) take the natural early prime support of \(6Cpq\), the four true \(P(E_0,F_i)\)'s, and all actual target-ray determinants. Up to fixed rational multipliers included in \(2,3,5\), the latter are \((b_i-b_j)T\). In the normalized step \(L_1\) from §1, the numerator contains \(dT^2-4\) with \(d=K/a_2\); its denominator contains \((K/a_0)T^2-4\) and one baseline factor. The five different leading coefficients \(K/a_0\), \(a_0b_0,\ldots,a_0b_3\) are all different from \(d\). A prime common to \(dT^2-4\) and \(cT^2-4\) for such a \(c\ne d\) divides \(4(d-c)\); one common to \((b_i-b_j)T\) divides \(2(b_i-b_j)\). Thus all offending primes are in a fixed nonzero integer \(D_*\) depending only on the displayed constants. Set \(T_0=46493\), let \(v\) be the complete part of \(dT_0^2-4\) supported on the primes of \(D_*\), and further impose \(T\equiv T_0\bmod (15\cdot59\cdot197)|D_*|v\). At every prime of \(D_*\) the valuation of \(dT^2-4\) is now constant (thanks to the extra factor \(|D_*|\) in addition to \(v\)). Consequently the remaining factor \((dT^2-4)/v\asymp T^2\) survives reduction in the exact numerator of \(L_1\) and lies outside the natural early support. It divides the exterior part of \(g\).

This proves a growing exterior factor \(\gg M^{1/1160}\) on a genuine, two-prime live **mixed** exact multiplicative cycle; the primes and the number of rows are fixed. It is not a large-size extremizer and does not satisfy an asymptotic requirement \(M\le n^{C_0},p\asymp U/n^e\) with growing \(n\): no such extension is inferred from fixed CRT. Nor does it defeat an arbitrary smarter early-support choice; it defeats automatic small exterior cancellation outside the stated natural determinant supports. The \(\Gamma=1\) eight-walks not paid by §§1–2, and a matching positive excess above sparse variance, remain open.

[Exact Python regression](https://github.com/Su-long-ai/math/blob/fba7f8bbbd260bd9b89d0517c3b1f65e76537690/experiments/check_native_eightwalk_exterior_cancellation.py): two sets of 32 positive physical roots with exact \(C=220\), verified on every cycle edge at both \(59,197\); both full mixed curls pass. Four exterior-growth checks use the literal normalized rational products on the final progression.