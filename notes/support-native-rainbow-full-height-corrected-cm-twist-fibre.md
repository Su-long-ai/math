# Full-height exact quartic-twist fibres on the original binary edge

**Proved.** After three exact fifth-scale cuts, prescribing the *whole* isomorphism class over \(F=\mathbf Q(\sqrt{-3})\) of the [corrected binary CM curve](support-native-rainbow-corrected-binary-norm.md) leaves only \(M^{o(1)}\) real targets at a fixed source and exact \(t\), with no isomorphism-height restriction. The original signed rainbow can therefore exclude repeated exact twist classes on distinct edges at the same cost as repeated exact parameters. The external height input concerns ordinary rational points, not hypothesized heights over \(F\). The exact fibre statement uses only the two ordinary moments and applies to the original binary pairs for any fixed cubic with the existing true score divisor bound; only its identification with the pair of local absolute CM curves at the original \(q\) uses pure cubes.

## 1. The actual normalized point doubles to a rational point

Let \(L=x+u-a-b\), \(U=x^2+u^2-a^2-b^2\), \(\Lambda=L^4+3U^2>0\) on a true binary edge. The exact coefficient of its corrected rational-field curve is \(B=36\Lambda>0\). Write
\[
 B=B_0 D^4,\qquad B_0\text{ a positive fourth-power-free integer},\quad D\ge1.
\]
Put \(l=L/D\), \(v=U/D^2\), and choose \(A_0=\sqrt{-3}\). On the normalized curve \(E_{B_0}:Z^2=X^3+B_0X\) the original physical moments give
\[
 P=(X,Z),\qquad
 X=-6l^2+6A_0v,\qquad Z=2A_0 lX,\qquad B_0=36(l^4+3v^2).
\]
The product \(X\bar X=B_0\) implies \(X\ne0\). Field conjugation sends \((X,Z)\) to \((B_0/X,-B_0 Z/X^2)\), which is precisely \(P+(0,0)\) by the ordinary elliptic addition law. Consequently \(2P\) is rational. We will pay the exact \(L=0\) case below, so when forming a shape one may use the explicit duplication formula
\[
 2P=\left(\frac{9v^2}{l^2},-\frac{9v(2l^4+3v^2)}{l^3}\right)\in E_{B_0}(\mathbf Q).
\]
Indeed \(X+\bar X=-12l^2\), \(X-\bar X=12A_0v\), and substituting these in the square-slope addition formula proves both coordinates. The rational logarithmic \(x\)-height is \(O(\log M)\): \(L=O(M)\), \(U=O(M^2)\), \(D=O(M)\), and the formula has fixed degree. We handle the point at infinity and torsion with a bounded fibre rather than dividing by their heights.

As shown in the predecessor, a fixed isomorphism class over \(F\) allows at most two choices of \(B_0\) (a ratio in \(\mathbf Q^{\times4}\) or \(9\mathbf Q^{\times4}\), since the coefficients are positive). For a given rational \(2P\), multiplication by \(2\) has at most four preimages over an algebraic closure. Each such \(P\) fixes the actual normalized \((l,v)\) by the inverse \(l=Z/(2A_0X)\), \(v=(X/(2A_0)-A_0l^2)/3\). Thus a count of rational \(2P\)'s already counts the real normalized shapes, without any unproved rank or heights over \(F\).

## 2. Uniform subpower count of these rational points

For each possible fourth-power-free \(B_0\), set \(G=\log(2|B_0|)\) and \(H=\log(2M)\); then \(G=O(H)\). By [Voutier–Yabuta, arXiv:1104.4645v4, Theorems 1.2 and 1.5](https://arxiv.org/pdf/1104.4645), a non-torsion rational point has canonical height at least \((1/16)\log |B_0|-O(1)\), while a rational point of \(x\)-height \(O(H)\) has canonical height \(O(H)\). The latter uses the lower side of the height-difference inequality, including its stated small-\(|B_0|\) alternative; it does not use the wrong side of the height comparison. The finite small-coefficient cases give a uniform positive shortest height whenever rank is positive. Therefore any two distinct lattice points modulo torsion are separated by \(\gg\sqrt G\) in the Euclidean canonical-height norm. The rational torsion group has order at most four in this family; see the end of §8 of the same paper. There is no need to assume the real points reduce to large order first.

The elementary 2-isogeny descent gives \(r(E_{B_0}(\mathbf Q))=O(1+\omega(2B_0))\). In detail, use the rational 2-isogenous model \(E_{-4B_0}\) and the standard \(x\)-squareclass maps on both curves (\(O\mapsto1\), \((0,0)\mapsto\) the constant coefficient, with kernel the dual-isogeny image). The image on either curve is supported only on primes dividing \(2B_0\) and sign: for \(p\nmid2B_0\), the equation \(y^2=x(x^2+B)\) has even \(v_p(x)\), using the noncanceling term when \(v_p(x)\ne0\). The finite index of \(2E(\mathbf Q)\) is bounded by the product of the two isogeny indices, yielding the asserted rank bound. One way to see the kernel explicitly is to use \(x_{\rm isog}=(y/x)^2\) (and the square scaling on the dual); conversely if the destination \(x\) is a rational square, the quadratic determining its preimage has square discriminant by the destination curve equation. The two torsion cases are included by the displayed conventions.

Disjoint radius-\(\gg\sqrt G\) balls in the rank \(r\) lattice therefore give at most
\[
 O(1)(1+C\sqrt{H/G})^{\,r}
\]
points of the indicated size, including torsion. This is uniformly \(M^{o(1)}\) as \(M\to\infty\). For \(G\le\sqrt H\), even the elementary \(r=O(G)\) yields logarithm \(O(\sqrt H\log H)=o(H)\). For \(G>\sqrt H\), the standard prime-factor bound \(\omega(B_0)=O(G/\log G)\) follows already by multiplying the least possible distinct prime factors. The logarithm above is \(O(H/\log H)\), since \(s\log(1+C/\sqrt{s})\) is bounded on \(0<s\ll1\), with \(s=G/H\). This proves the uniform shape bound without bounding the rank by a constant and without summing the curves.

## 3. Recover the actual unnormalized roots by a nonzero quadratic norm

Fix an incident source binary pair \((x,u)\) and one normalized \((l,v)\), with \(l\ne0\). Set
\[
 S=x+u,\quad D_s=x-u,\quad d=a-b,\quad c=1+2v/l^2=1+2U/L^2.
\]
The ordinary sum of the target is \(S-L\). Its sum of squares gives precisely
\[
 d^2+c L^2-2S L=D_s^2.
\]
If \(c=C_1/C_2\ne0\) in lowest terms, this implies
\[
 (C_1 L-C_2 S)^2+C_1C_2 d^2
       =N:=C_2^2S^2+C_1C_2D_s^2 .
\]
All coefficients and searched coordinates have polynomial height: \(U/L^2\) is a rational number formed by the true ordinary moments. If \(N\ne0\), this is uniformly a subpower integral fibre. If the radicand \(-C_1C_2\) is a square, factor into two integer linear forms and count the nonzero divisors of \(N\). Otherwise the combination
\[
 (C_1 L-C_2 S)+d\sqrt{-C_1C_2}
\]
is a quadratic-field algebraic integer of norm \(N\). Its principal ideal divides \((N)\), with subpower many choices for the ideal uniformly in the varying quadratic field (over each rational prime at most two prime ideals, with at most twice the rational exponent). For each principal ideal, possible generators differ by units. There are a bounded number in the imaginary case and \(O(\log M)\) possible shifts in the real case: both conjugate sizes are polynomially bounded, the nonzero integral norm gives a polynomial lower bound, and a nontrivial quadratic unit has a uniformly positive logarithmic step. This proof needs no class-number control. Each value recovers \(L,d\) up to only a bounded factor, hence the actual ordered roots \(a,b\). The opposite physical pair costs the fixed exact-score divisor number after \(t\) is imposed.

There are three degeneracies excluded from this argument, paid on the original positive marked source rather than silently discarded:
- \(L=0\): the actual target sum is the fixed \(S\), so there are \(O(n)\) target pairs incident to a source pair.
- \(c=0\): the actual parabola is \(d^2-2SL=D_s^2\), with at most two possible second roots for each first root (leading square coefficient one).
- \(c\ne0,\ N=0\): \(c=-S^2/D_s^2\) is determined by the source (here \(D_s\ne0\)). The conic becomes the union of two lines, neither all of the plane, and each line has \(O(n)\) true target pairs even if it is vertical or horizontal.

Pick the source pair with \(n^2\) choices, its target pair with \(O(n)\) choices on any of these degeneracies, and the other source pair with \(n^2\) choices. The remaining true pair has fixed exact score from equality of the two records' \(t\)'s, with divisor-many choices. Both old marks \(p\mid t\ne0,\ q\mid h\ne0\) attach to actual nonzero quantities and are counted by their bounded divisor attachment. This is \(n^{5+o(1)}\) overall, for either upper or lower case and any fixed orientation. These are global paid classes, not hypothetical height exclusions. The norm recovery after these cuts gives **\(M^{o(1)}\) targets at any fixed source, exact \(t\), and fixed exact quartic-twist class**, for both directions, without an isomorphism-size assumption.

## 4. Consequence on the same old trace, and its limit

On two distinct edges of a signed native four-edge trace, expose three vertices so that one reference edge class is known; the remaining vertex lies across a tested edge incident to one old vertex. The new fibre bounds its actual choices by \(n^{o(1)}\), even if its class was chosen by the exposed data. Thus repeated exact twist classes (including across upper/lower choices on *different* edges) contribute only \(n^{o(1)}N_t^3/n^{12}\) in absolute original trace weight. A menu of \(J\) exact classes multiplies this by \(J\). With the old same-weight primitive lower \(\gg n^{-o(1)}\rho_t^4N_t^4/(R^4n^{12})\), any such menu with \(JR^4\le n^{1+\eta-\varepsilon_1}\) is power-small. If the test is merely equality of exact classes, the usual \(4\theta<\eta\) after the original private-rainbow extraction more than suffices. Hence the original positive/signed mechanism can select a ribbon whose four binary edges have pairwise distinct **exact** CM twist classes, while each still uses the same local palette where the pure-cubic CM attachment applies. This does not show that local residue classes of those curves at separate primes remain different, nor provide an upper on the global variation across unrestricted classes.

[Exact arithmetic regression](../experiments/check_support_rainbow_full_fourth_twist_fibre.js) checks the quadratic-field conjugation, rational doubling and conic norm on both sides of the four true rough rainbow edges, verifies fixed normalized points under four independent actual scaling factors, and checks true positive-root parabolic and two-line exceptions \((1,7;4,6)\) and \((8,2;7,6)\). The arithmetic recovery and the cited height theorem, not a finite survey, give the fibre estimate.

**Remaining.** Any common exact CM twist **or subcritical exact class menu** is now a paid exceptional case on the native rainbow. A main-proof upper would still have to control the signed trace on the genuinely broad population of exact classes, without discarding the two original prime marks and small-\(R\) phase.
