# Square-root-scale complete raw Gram for the literal alternate additive word

**Main scalar theorem OPEN.** This improves the complete raw operator of the [sliced proof](https://github.com/Su-long-ai/math/blob/2d3c8940ea5f940730957b01844f7e974ccd57f6/notes/support-native-hks-alternate-mixed-gram.md) from \(O(p^{7/4})\) to \(O(p^{3/2})\) for its **literal** alternate additive word and its old Jacobi multiplicative companion, with crossed-unilateral gauges. Use [the exact original chart](https://github.com/Su-long-ai/math/blob/2d3c8940ea5f940730957b01844f7e974ccd57f6/notes/support-native-hks-alternate-mixed-gram.md#1-exact-charts-and-statement); the old C and G box is unchanged. The proof completes the whole two-curve Gram and uses an explicit clean extension at infinity. No abstract alternative phase, extra coupled mask, multiplicative factor on a different recut, or excess-specific signed lower is assumed.

## 1. Statement and the actual Gram

Let \(a,b=a-C\ne0\bmod p\) with \(C\ne0\) the old true crossed score, \(f(z)=z^3+\kappa z\), and \(p>3\). Both crossed-shore raw state spaces are the actual \(C_a\times C_b\), where \(C_c\) is \(f(x)-f(y)=c\). Let \(E=(x,y;X,Y)\) be a source, \(F=(u,v;U,V)\) a target, write
\[
 d_1=x-X,\quad d_2=y-Y,\quad S_E=f(x)-f(X),\quad
 A=(X-Y)/(x-y),\quad B=(U-V)/(u-v).
\]
The literal alternate word is
\[
 H'_E(F)=\big(S_E-f(u)+f(U)\big)
 \left(\frac{x-u}{U-u+d_1}+\frac{y-v}{V-v+d_2}-1\right).
 \tag{1}
\]
The literal old \(H/C=(1-A)^{-1}+(1-B)^{-1}-1\) is crossed-unary. After removing only verified crossed-unary factors, the old Mellin word \(Hks\) becomes \(\chi(1-AB)\). This is valid for arbitrary orders: the physical \(k^2\), the \(B\) factor and the old denominator factors remain unary, rather than being declared squares for every character.

For every \(\xi\ne0\bmod p\), the kernel \(e_p(\xi H'_E(F))\chi(1-AB)\) on the stated live poles has counting-measure \(\ell^2\) operator norm \(O(p^{3/2})\), absolute for the fixed cubic degree, uniformly in \(a,b,C\) and \(\chi\). As in the old chart, at a zero in a multiplicative argument or in an alternate denominator we use the zero chart convention. Old \(\xi_0H\) and arbitrary crossed-unary phase weights do not change the conclusion. In the proof, **first** extend the ungauged \(\chi(1-AB)\) formula to the whole raw target wherever that formula is defined (old \(B=1\), target repeat slots and target horizontal differences can be left in). Apply those old target-unary cuts only after obtaining the complete norm. Some old unary-locus deletions would, if incorporated into the Gram compactification itself, cross a simple-zero jet; extending before restricting avoids asserting they are immaterial local divisors.

For two reference sources \(E,E_*\), write \(\Delta\) for the difference \(E-E_*\). The Gram target summand is the rank-one Artin--Schreier/Kummer sheaf for
\[
 \Phi=H'_E-H'_{E_*},\qquad \Theta=(1-AB)/(1-A_*B).
 \tag{2}
\]
Exclude finite singular raw chord points if needed: since every \(C_c\) is a nonlinear geometrically integral cubic, a bounded set in either chord accounts for \(O(p)\) source or target states. Such whole rows or columns have Frobenius cost \(O(p^{3/2})\). We may therefore work on the normalized projective curves, on their affine charts, while treating those bounded points as optional principal-open holes. Whenever \(\xi\ne0\), harmless rescaling of the displayed additive phase by \(\xi\) does not change the geometric discussion.

## 2. Exact two-dimensional infinity model

Each normalized chord has three smooth infinity branches, labeled by \(\lambda^3=1\) or \(\mu^3=1\). At these branches,
\[
 v=\lambda u+O(u^{-1}),\qquad V=\mu U+O(U^{-1}),
\]
where \(1/u,1/U\) are uniformizers. On the branch \(\lambda=1\), the gap \(u-v\) has leading \(a/(3u^2)\), and similarly the branch \(\mu=1\) gives \(U-V\sim b/(3U^2)\). These expansions follow from the true cubic equations; in particular they use \(a,b\ne0\), not a dense-root approximation.

Away from the nine paired infinity corners, at \(u=\infty,U,V\) finite the phase \(\Phi\) has pole order 2 with leading coefficient \(\Delta X+\lambda^{-1}\Delta Y\); at \(U=\infty,u,v\) finite its leading coefficient is \(\Delta x+\mu^{-1}\Delta y\). We require these nonzero for each of the finitely many branches. At a paired infinity corner blow up once and write \(\tau=1/u,\ k=U/u\) on the first exceptional. At finite \(k\) away from \(1,\eta=\lambda/\mu\), the leading expression is
\[
 \Phi=\tau^{-2}\big(F_2(k)+O(\tau)\big),\quad
 F_2(k)=(k^3-1)\left[
 \frac{\Delta x}{k-1}+\frac{\Delta d_1}{(k-1)^2}
 +\frac{\Delta y}{\mu k-\lambda}
 +\frac{\lambda\Delta d_2}{(\mu k-\lambda)^2}\right].
 \tag{3}
\]
Indeed the two bracket differences in (1) start at order \(\tau\); the shared leading cubic score difference is \((k^3-1)\tau^{-3}\). The source unary \(\Delta S_E\) only contributes lower order on this chart. At \(k=0\) the value of \(F_2\) is \(\Delta X+\lambda^{-1}\Delta Y\); at infinity \(F_2(k)/k^2\to\Delta x+\mu^{-1}\Delta y\). In the first blowup chart near \(k=0\), with \(\sigma=1/U,\ \tau=k\sigma\), the phase is exactly \(k^{-2}\sigma^{-2}\) times a unit. This follows by factoring the target denominators by \(u\); the finite denominator leading terms are \(k-1,\mu k-\lambda\), units there. Likewise near \(k=\infty\) put \(\sigma=(1/k)\tau\), and the phase is exactly \(\sigma^{-2}\) times a unit (denominators factored by \(U\)). No formal neglected term can have larger order in those charts, since the displayed denominator leading terms are units.

Blow up again at the center \(k=1,\tau=0\), and also at \(k=\eta\) if it is distinct. At \(k=1\) use \(s=U-u=(k-1)/\tau\). The leading term is \(\tau^{-3}F_3(s)\), where
\[
 F_3(s)=-3s\left(\frac1{s+d_1}-\frac1{s+d_{1*}}
       +{\boldsymbol 1}_{\lambda=\mu}
          \left[\frac1{s+d_2/\lambda}-\frac1{s+d_{2*}/\lambda}\right]\right).
 \tag{4}
\]
Indeed \(f(U)-f(u)=3s u^2+O(u)\), and the two active quotients in the equal-branch case have the leading numerator \(-u\) after dividing the second by \(\lambda\). At \(k=\eta\ne1\) instead use \(s=\mu U-\lambda u\); only the second reciprocal is active, and \(F_3=-3s((s+d_2)^{-1}-(s+d_{2*})^{-1})\), since \(\eta^3=1\). Require the active denominator shifts at each center to be nonzero and distinct, and \(F_3\) to have simple zeros (in particular simple at \(0,\infty\)), all away from its own poles. Then each polar divisor meets this exceptional transversally, at its own simple pole. At the intersection of first and second exceptionals use \(l=k-1,\ r=\tau/l\) (or \(l=k-\eta\)). The phase is exactly \(l^{-3}r^{-2}\) times a unit. For example denominator \(U-u+d_1=(1+d_1r)/r\); \(f(U)-f(u)\) has leading \(l\tau^{-3}\) times a unit; the active bracket difference has leading \(r/l\) times its nonzero residue. In the coinciding center case these residues sum as in (4). This checks the transition of the pole of \(F_2\) and the simple zero at \(s=\infty\) without leaving an uncovered zero chart.

Here are the **actual old Mellin crossings**. On the first exceptional away from \(0,\infty\), when both \(\lambda,\mu\ne1\) the leading target ratio is
\((1-\mu)k/(1-\lambda)\); when \(\lambda=\mu=1\) it is \((b/a)k^{-2}\). In the mixed cases it tends identically to zero or infinity, and the ratio \(\Theta\) is a unit after cancelling any common pole. In the two finite cases, the \(1-AB,1-A_*B\) divisors meet this exceptional transversally since these functions of \(k\) have nonzero derivative there. We require zeros of \(F_2\) to miss their sites. At the second exceptionals the target ratio has the fixed limiting value of the same function at \(1\) or \(\eta\), or is identically zero/infinity. Remove the finitely many source ratios \(A\) that could hit one of the finite nonzero such values reciprocally. Then the Mellin divisors miss these second exceptionals entirely. At the corners \(k=0,\infty\) neither Mellin divisor hits: if both directions are primitive the ratio tends to zero/infinity with \(k\); when both equal one it does so with \(k^{-2}\); when mixed it tends to infinity like \(Uu^2\), or zero like \(1/(U^2u)\). Single-infinity charts likewise have target ratio zero or infinity, since the finite chord has nonzero gap. Optional finite punctures at bounded raw chord points meet only these single-infinity charts, transversally. We have thus checked all infinity charts of the actual mixed function.

## 3. Clean infinity comparison

The elementary local fact used here can be phrased for a sheaf already extended **by zero through the finite holes**. Suppose in a smooth surface chart at an infinity boundary one has:
* a pure prefix \(t^{-N} z^{-m}\) times a unit, \(N>0,\ m\ge0,\ p\nmid N\), with \(t=0\) an infinity component and the only additional local puncture, if any, a coordinate divisor \(z=0\), or
* a prefix \(t^{-N}G(t,z)\) with \(G(0,z)\) a simple zero at the point and no other puncture through that point.

In the first case absorb the unit by an étale root into \(t\), preserving \(z=0\). The local transformation
\[
             t\longmapsto t(1+c\,t^N z^m)^{-1/N}
\]
over a new \(c\)-line sends the additive phase to itself plus \(c\) and fixes the chosen point along that entire \(c\)-line. Take the étale germ using the root congruent to 1 along the boundary. It fixes any additional coordinate divisor and changes its tame Kummer factors only by units equal to 1 along the boundary; these units are trivialized by a further prime-to-\(p\) Kummer étale germ along the entire \(c\)-line. In the second case replace \(z\) by the étale coordinate \(G\) and translate \(z\mapsto z+c t^N\), with the same properties. The maps to the local chart before and after transformation are smooth near this selected section (étale in local chart coordinates relative to \(c\)). Smooth base change for \(Rj_*\) across the infinity open therefore identifies the constant complex of stalks on the \(c\)-line with its tensor by \(\mathcal L_{\psi(\xi c)}\). Since \(\xi\ne0\), every stalk cohomology group must be zero. This also covers the monomial corners where both coordinate divisors belong to infinity. Any finite punctures in the first case are extended by zero and preserved by the maps, so the argument does not require cleanness at interior tame axes.

In (3)--(4) the simple-zero condition gives the second case; the nonzero leading coefficients, separated polar crossings and monomial corners give the first. All pole orders in the required \(t\) variable are fixed (use sufficiently large \(p\)). This proves clean extension **across the complement of the affine target product** on its proper blown-up compactification. On that affine normalized target product, first put \(P=j_{{\rm fin}!}\mathcal L[2]\), where \(j_{\rm fin}\) is the affine open removing the actual finite zeros/poles (and optional finite singular chord points). It is perverse. By clean extension at infinity and properness, compactly supported and ordinary cohomology of \(P\) on the affine product are equal. The two directions of Artin vanishing then leave only degree zero for \(P\), i.e. only \(H_c^2\) for \(\mathcal L\). No equality of direct images at arbitrary internal Kummer axes was used.

The rank-one Gram has uniformly bounded total Betti number by [Katz, *Sums of Betti Numbers in Arbitrary Characteristic*, Theorem 12](https://www.sciencedirect.com/science/article/pii/S1071579700903034/pdf): use inverse variables for the finitely many displayed denominators and principal opens of bounded degree, and if necessary omit a polynomially specified bounded set on each chord to realize the normal smooth locus as the actual affine raw variety. Thus one needs no bound depending on \({\rm ord}(\chi)\). Deligne's weight bound gives \(O(p)\) for this two-dimensional Gram entry.

## 4. Uniform accounting of the good and bad source pairs

The required nonvanishing and simple-root conditions have bounded algebraic complexity uniformly in the old \(a,b\). The two chord curves are geometrically nonlinear; their difference maps \(C_a\times C_a\to\mathbb A^2\), \(C_b\times C_b\to\mathbb A^2\), and the mixed map \(C_a\times C_b\to\mathbb A^2\) are dominant, since the two tangent directions vary (or use that a constant tangent direction forces a linear coordinate map purely inseparable or constant, and its degree is \(\le3<p\)). Hence the four source differences in (3), and separately the four \(d\)'s in (4), vary on dominant parameter maps for source pairs. When \(\eta=1\), (3) is \((k^2+k+1)(L+D/(k-1))\) for two independent linear forms \(L,D\), so generic zeros are simple. When \(\eta\ne1\), after taking out the remaining fixed cube-root zero, the other numerator is a general cubic: the coefficient directions, after clearing the two poles, are
\((k-1)(k-\eta)^2,(k-1)^2(k-\eta),(k-\eta)^2,(k-1)^2\), a basis. The model (4) with one pair of poles is immediate, and the four-pole case has a generic squarefree numerator, including the zero at \(s=0\); the [exact regression](../experiments/check_support_full_alternate_raw_gram.py) gives a witness. All these discriminant tests are nonzero for sufficiently large \(p\).

For the possible Mellin crossing at a zero of (3), first remove the finitely many ratios \(A\) for which a Mellin zero lands on a **forced** cube-root zero (or one of the centers). This costs \(O(p)\) raw source states: \(A\) is nonconstant on the irreducible two-chord product, its finite fibres are bounded-degree curves. For each remaining \(A\), each geometric root of its Mellin equation at finite \(k\) imposes a nontrivial affine linear equation on \(E_*\) by (3). The coefficient vector is not zero outside the excluded forced zeros and the poles. The product of the two nonlinear cubic curves cannot lie in any such hyperplane. This proves the required geometric generic noncoincidence for this side, and for \(A_*\) by reversal. All residue-unity gates for the second exceptionals were already finite unary exceptions. Excluding \(O(p)\) further source states, the resulting nonzero polynomials on \(E,E_*\) cut at most \(O(p)\) choices of \(E_*\) for each \(E\): a whole surface fibre would be the entire irreducible chord product, and the set of \(E\) with this property is a proper bounded-degree algebraic subset. Equivalently test those fibres by coefficient remainders in the two cubic coordinate rings and apply bounded-degree point counting.

There are \(O(p^2)\) source states, \(O(p)\) bad mates per retained state, and \(O(p^2)\) target states even for a bad mate. Schur on the Hermitian Gram gives \(O(p^3)\) for its norm, using \(O(p)\) for all other entries. The discarded \(O(p)\) sources/targets can be put back by the Frobenius bound \(O(p^{3/2})\). Fixed small primes are covered by adjusting the absolute constant. This proves the advertised complete \(O(p^{3/2})\) raw norm.

## 5. Scope on the original positive stocks

On a true **full-raw diffuse** cap \(b_C\le B^2m_C/p^3\) the same folded original weights give \(O(B^2 T/p^{3/2})\) for the nonzero alternate frequency at the old prime. Tensoring on diffuse common CRT paths now gives gain \(q_A^{-1/2}\), not \(q_A^{-1/4}\), and broad boxes with joint density \(p^{-1/2+\epsilon}\) can be handled there by the same Fourier \(\ell^1\) ledger. On the [arbitrary whole-surface branch](https://github.com/Su-long-ai/math/blob/f7318a9f8334ec9771bf8a7f0186550d55009725/checkpoints/original-unconditional-growing-mixed-alternate-upper.md) the proof completes a different one-curve target; the \(p^{3/4}\) curved bound and its original result are not automatically improved. A natural signed lower at the old Gauss scale would meet this stronger **diffuse** upper in exponent **if it had one pair of global crossed-unary gauges for this literal observable**. The existing [target-head-conditioned lower](https://github.com/Su-long-ai/math/blob/5b902bff8f055e81e56893b732028465c33441eb/notes/support-true-head-conditioned-phase-variance-scale.md) has a source phase depending on the target head residue; this is not such a lower and is not controlled by the present matrix norm. Converting its pooled \(L^1\) by a random sign on the target-head residue and Khintchine loses up to \(\sqrt Q\) and provides only the lower scale \(T/Q^2\). In the conditional formulation even a blanket \(O(p)\) rectangular norm would only match the \(T/Q^{3/2}\) adapted scale after summing head labels; it cannot improve below \(p\) on a dense live \(p^2\)-by-\(p\) rectangle, by Frobenius norm and rank. This does not claim an excess-specific lower or a closure.
