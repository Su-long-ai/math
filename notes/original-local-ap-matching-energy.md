# Every short product of genuine arithmetic progressions has quadratic matching energy

This is an **unconditional supplier plus receiver**, not a hypothesis that an arithmetic curve was supplied. It concerns the [actual forced high-energy matching](https://github.com/Su-long-ai/math/blob/64c4642e5ed0d193cc16105c533583b1e0b3253f/notes/support-native-matching-pair-quotient-energy.md). Keep the original squarefree conductor \(D\), and any original score residue \(s\) (possibly nonunit), in a true matching with \(S(x,y)=f(x)+f(y)\equiv s\bmod D\) and \(f(x)=x^3+\kappa x\). All original heights and moduli are polynomial in \(M\), \(L=M^{o(1)}\).

**Theorem.** Choose independently two arithmetic progressions in the true physical coordinates, with arbitrary integer bases \(x_0,y_0\) and nonzero steps \(a,b\):
\[
 x=x_0+a u,\quad y=y_0+b v,\qquad 0\le u,v<H.
\]
Let \(D_*=\prod_{p\mid D,\ p\nmid ab}p=D/\gcd(D,ab)\). If \(H\le D_*^{1/300}\), then for *any* weights on the matching edges in this rectangle,
\[
 \int_0^1\left|\sum_e w_e e^{2\pi i\alpha S_e}\right|^4d\alpha
                   \le L\bigl(\sum_e |w_e|^2\bigr)^2 .
\]
The same holds for the actual integer quotients \((S_e-s_0)/D\). No low-height, genus or independence assumption on the physical support, on the bases or strides, or on how the rectangle was selected is required. The exponent is deliberately conservative. A bounded \(H\) is immediate. In particular contiguous rectangles of side a **fixed power** of the real conductor work at arbitrary locations. In fact the argument on one rectangle does not need that it be a matching if each ordered raw pair occurs once.

**1. Produce a genuine low-height *local* separated cubic.** The evaluated columns
\[
        1,\ u,\ v,\ u^2,\ v^2,\ u^3,\ v^3
\]
satisfy a single nontrivial modular relation for every edge: expand \(S(x_0+au,y_0+bv)-s\) at every \(p\mid D_*\). Its \(u^3\) coefficient \(a^3\) is a unit there. Consequently every \(7\)-row determinant is divisible by \(D_*\). Its absolute value is at most \(7!H^{12}\), since the column degrees sum to 12. For large \(H\) in the stated range all these determinants vanish as **integers**. Integral minors of a row basis therefore give a nonzero primitive local polynomial
\[
  F=A u^3+B v^3+C u^2+E v^2+J u+K v+W,\qquad
                  \|F\|_\infty\le 6! H^{12},
\]
vanishing on every actual pair in the rectangle. This *local* coefficient height is independent of \(x_0,y_0,a,b,D,s\): no large centre parameter is charged in the next test. Fewer than seven edges are harmless. If the rank is below six, solve on a nonzero maximal minor plus an extra column; the same bound works.

If the zero set of \(F\) has only components of geometric genus zero (lines, conics, rational singular cubics), their images in the original physical \((x,y)\) coordinates are still bounded-degree genus-zero curves. The [proved weighted matching receiver](https://github.com/Su-long-ai/math/blob/24dbedc9135016ea032844ee4a8f01cd23b57eb3/notes/original-rational-matching-score-energy.md) on these true coordinates and the fourth-norm triangle inequality prove the claimed bound. A geometric component not defined over the rationals has at most boundedly many rational points, from intersection with a distinct conjugate. The **only** alternative is that \(F\) itself is a smooth plane cubic.

**2. One translation- and stride-independent obstruction for this actual elliptic carrier.** Write \(\Delta_0\ne0\) for the ternary cubic discriminant of the projective homogenization, with \(|\Delta_0|\ll \|F\|_\infty^{12}\). This familiar degree-12 bound also follows directly from the multivariate resultant of the three ternary quadratic partial derivatives (degree four in each coefficient group); include primes 2,3 regardless. Outside this integer the reduction of \(F\) is a smooth, hence geometrically irreducible, plane cubic. Its reduction can share a component with the actual local score fibre only when the two cubic polynomials are proportional modulo that prime. This applies equally when the score fibre itself degenerates.

If one leading coefficient \(A,B\) is zero, proportionality is impossible at every such prime (both true strides are units), and we use only \(\Delta_0\). Otherwise set
\[
 E_1=3A J-C^2,\quad E_2=3B K-E^2,\qquad
                    \Delta_1=B^4 E_1^3-A^4 E_2^3 .
\]
Proportionality at \(p\) forces \(p\mid\Delta_1\). Indeed up to one common nonzero multiplier the two local cubics in \(u,v\) are the translated \(f(x_0+au)\) and \(f(y_0+bv)\); after depressing them, the normalized linear coefficients are \(\kappa/a^2,\kappa/b^2\), while the two cubic leading coefficients are proportional to \(a^3,b^3\). Thus their invariants \(A^2(\kappa/a^2)^3,\ B^2(\kappa/b^2)^3\) agree, and clearing denominators gives exactly the test above. This is the step that eliminates even the two arbitrarily large **different** strides, in addition to the centre and the score residue.

If \(\Delta_1\ne0\), the product of all possible bad native factors divides \(6|\Delta_0\Delta_1|\ll H^{264}\), up to an absolute constant. Indeed \(\Delta_1\) has degree ten in the local coefficients. If a leading coefficient vanished identically, use \(6|\Delta_0|\) instead. The remaining good product therefore exceeds \(H\) for all sufficiently large \(H\) in the stated range. At each such prime there are at most nine local \((u,v)\)-classes by Bézout. Their CRT gives at most \(9^{\omega(D)}=L\) classes modulo the *good* product. The two local coordinate intervals have length \(H\), less than that product, so every class contributes at most one integer pair. This bounds the whole local support by \(L\). The argument would be wrong if it only compared good moduli with the original, potentially much larger, height \(M\).

**3. Exact vanishing is arithmetically paid, not left as an adaptive elliptic exception.** Suppose both leading coefficients are nonzero and \(\Delta_1=0\). Put \(U=u+C/(3A),\ V=v+E/(3B)\). The true integer equation becomes
\[
        A(U^3+m U)+B(V^3+n V)=c,\quad
        m=E_1/(3A^2),\quad n=E_2/(3B^2),\qquad A^2m^3=B^2 n^3.
\]
All rational heights and common denominators here are polynomial in \(M\). If \(m,n\) are both nonzero, \(r=Bn/(Am)\) satisfies \(r^3=B/A,\ r^2=m/n\). Thus \(A^{-1}c=(U^3+mU)+((rV)^3+m(rV))\). Multiply by a common cube denominator (and clear that of \(m\), increasing the common scale if needed), obtaining an exact integer level with the same linear coefficient on its two cubic variables. A zero level has the linear factor \(U+rV\) and is inconsistent with geometric integrality. At a nonzero level the sum of the two scaled integer inputs divides the fixed integer score; each choice leaves only a quadratic equation. The total number of pairs is \(L\), including true parameters of either sign.

If \(m=n=0\), we instead have an exact diagonal binary cubic at nonzero level, with polynomial-height integral coordinates after a common scaling. For completeness this also costs \(L\) when \(B/A\) is not a rational cube. Over the splitting field (bounded degree), after a polynomial-height integral normalization, every nonzero linear factor of the binary form at the integer pair divides a fixed polynomial-height algebraic integer, by the nonzero level. Hence their ratios have polynomial height and finite support over rational primes dividing its norm. The bounded-degree small-support counting argument in [§2 of the matching receiver](https://github.com/Su-long-ai/math/blob/24dbedc9135016ea032844ee4a8f01cd23b57eb3/notes/original-rational-matching-score-energy.md) gives \(L\) possible ratios of two distinct factors. Each fixes the projective pair; the fixed nonzero cubic level leaves at most three scalings. This is uniform in the localized cubic coefficients. In both cases the smooth cubic branch has only \(L\) actual points. Together with §1 this proves the theorem.

**Consequence for a counterexample.** A group of \(J\) such rectangles on the same actual matching costs \(LJ^2m_{D,s}^2\) in fourth energy after assigning each covered edge to one rectangle. Thus if that matching has \(E_4\ge m^2n^\eta\), even deleting all edges in *any* \(J\le n^{\eta/2-\epsilon}\) suitably short AP rectangles leaves a complement with essentially the same fourth norm. Their positions, unequal steps, and the cover itself may be selected from the actual matching. The earlier rational-receiver conclusion required a geometric supplier; here the native congruence literally supplies the small local cubic, and a nonrational affine carrier is handled rather than presumed rational. This is a constraint on a hypothetical unrestricted counterexample, not a global covering theorem. There may be many more than \(n^{\eta/2}\) such boxes and cross-box differences are not bounded by adding the local pairwise lag counts. The original unrestricted \(E_8\) remains open.

[Exact regression](https://github.com/Su-long-ai/math/blob/68e23dda4de1b44f0c0c098b8720502faa419500/experiments/original-local-ap-matching-energy.py): 1,128 native determinant checks (895 genuinely nonzero), 144 rational stride rescalings, and an actual smooth integral cubic with two real matching pairs and both specified native primes bad for its local coefficients. The proof, not the finite range, gives the growing-modulus threshold.