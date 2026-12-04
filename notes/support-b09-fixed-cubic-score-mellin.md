# A fixed-score B09 spectrum and a genuine cubic-score Fourier receiver

**Status.** Proved for one literal B09 port: an additive cubic-score substitute for the raw graph-gap selector, and a fixed nonprincipal character spectrum on any two native nonzero score slices (equal scores included). One native score-matched parallel-chain population has a no-copy centered **additive** supply; no arbitrary-edge-mask or shared-character scalar closure is asserted.

## 1. The literal kernel and the nonzero-score curves

Over \(\mathbf F_p\), \(p>3\), write \(f(x)=x^3+\kappa x\), \(q(x,y)=x^2+xy+y^2+\kappa\), and \(D(x,y)=f(x)-f(y)\). For \(b=(X,Y)\), \(a=(z,w)\), put \(J=X-Y\), \(h=z-w\), and write the [literal gauge-free B09 kernel](https://github.com/Su-long-ai/math/blob/57ae727e/notes/support-parallel-ladder-b09-antisymmetric-kernel.md) as
\[
 \phi(b,a)=D(b)\theta(b,a)
   =\frac{N_b(a)\,[f(z)-f(X)]}{B_b(a)},
 \quad N_b(a)=Jq(z,w)-h q(X,Y),\quad
 B_b(a)=(z-X)q(w,Y)-(w-Y)q(z,X).
\tag{1}
\]
The chart uses the original live factors, in particular \(D(b),D(a)\ne0\), with forbidden cells assigned zero. This gauge is antisymmetric in \(a,b\). See the [fixed-score Laurent proof](https://github.com/Su-long-ai/math/blob/f7deef935798ce17e86e1e16fafcbab684887ebf/notes/support-b09-adjacent-generic-projection-separation.md) for the stronger nonconstancy of a ratio of two distinct references; the elementary single-reference calculation needed here is as follows.

The curve \(C_S=\{D(z,w)=S\}\), \(S\ne0\), is geometrically integral: its function field in \((h,s=z+w)\) satisfies \(s^2=(4S-h^3-4\kappa h)/(3h)\), with simple pole at \(h=0\). At its equal-root infinity branch \(w=z+O(z^{-2})\),
\[
 N_b(a)\sim 3J z^2,\quad B_b(a)\sim-2J z^2,\quad f(z)-f(X)\sim z^3,\quad
 \phi(b,a)\sim-\tfrac32z^3.
\tag{2}
\]
Thus for every live source \(b\) and \(S\ne0\), \(\theta(b,\cdot)\) is nonconstant on \(C_S\). The cleared \(\theta=\lambda\) equation has degree at most five, so Bézout yields
\[
 \boxed{(b,S,\theta)\ \Longrightarrow\ \text{at most }15\text{ live target residues}.}
\tag{3}
\]
There is no dependence on the score difference \(D(b)-S\), and no invertibility of \(D(b)-S\) is needed for (1)–(3).

## 2. A legally replaceable additive variable on the true closed graph

In [C05 CP08](https://github.com/Su-long-ai/math/blob/57ae727e/checkpoints/c05-voltage-audit-and-graph-gap-fourier.md), the existing graph-gap character uses the **raw** gap \(C_i-D_i\) of the graph chord, so it is not the cubic score. But on the same true oriented closed physical word the new additive identity
\[
 \sum_i\varepsilon_i\{f(C_i)-f(D_i)\}=0
\tag{4}
\]
is exact, since it still telescopes on the true graph vertices. Thus it is lawful on that carrier to put
\[
 e_p(\xi\varepsilon_i D_i^{\mathrm{score}}),\qquad
 D_i^{\mathrm{score}}=f(C_i)-f(D_i)
\]
instead of the raw-gap character. The complementary edges remain diagonal unitaries in the existing physical Hilbert space, exactly once. Fourier–Mellin Plancherel with (3) then gives the same one-port squared-energy bound \(15/p\) (times any inherited physical lift multiplicity), in the same synthesis normalization \(1/(p\sqrt{p-1})\). Indeed on the distinguished source fixed, \(\sum_{\xi,\chi}\|\sum_d a_d e_p(\xi D(d))\chi(\theta(b,d))\|^2\le15p(p-1)\sum_d\|a_d\|^2\). The two raw and cubic deltas are each true but this assertion **replaces** the earlier Fourier coordinate; it does not take an additional \(p^{-1}\) power by charging both. A general isolated scalar covariance atom is not declared a closed word.

## 3. Fixed character: a simple valuation at every pair of nonzero scores

Now **fix** a single nonprincipal \(\chi\) of any order. Let \(D(b)=T\ne0\), and vary \(a\in C_S\), \(S\ne0\), independently of \(b\). Delete the \(O(1)\) reference chords \(b\) whose heads fail \(f'(X)(3X^2+4\kappa)\ne0\). Thus the two roots \(\alpha\) of \(q(z,X)\) are simple, distinct from \(X\), and satisfy \(f(\alpha)=f(X)\), \(f'(\alpha)\ne0\).

* If \(S\ne T\), also delete reference heads with \(f(X)-S\) a critical value of \(f\). There are at most six such heads, and only \(O(1)\) reference chords at score \(T\). The three possible \(w\) with \(f(w)=f(X)-S\) are simple. They have \(w\ne\alpha\) and \(q(w,Y)\ne0\): equality in the latter would give \(f(w)=f(Y)\). At most two have \(N_b(\alpha,w)=0\), because this condition is \((\alpha-w)^2=J^2 S/T\). Choose one of the others.
* If \(S=T\), delete the \(O(1)\) critical tails \(f'(Y)=0\). Take \(w=Y\), so \(q(w,Y)=f'(Y)\ne0\). A zero of \(N_b(\alpha,Y)\) would require \(\alpha=X\) or \(\alpha=2Y-X\). The first is excluded and the second removes at most one of the two roots \(\alpha\).

In both cases \((\alpha,w)\) is smooth, \(z-\alpha\) is a local parameter since \(f'(w)\ne0\), and \(B_b(\alpha,w)=(\alpha-X)q(w,Y)\ne0\). Consequently (1) has a **simple zero** there. The chosen point may be over the algebraic closure. This is a geometric Kummer test, not a requirement that the boundary witness itself be an actual bank root.

For a competitor \(b'=(X',Y')\) of *any* specified nonzero score \(T'\), at most \(22\) choices on \(C_{T'}(\overline{\mathbf F}_p)\) can prevent this simple valuation of \(\phi(b,a)/\phi(b',a)\):
1. \(f(X')=f(\alpha)\) has at most three heads and three tails each.
2. \(N_{b'}(\alpha,w)=0\) fixes \(J'^2\) (since \(S\ne0\)), or equivalently \(J'^2=(\alpha-w)^2T'/S\). Each of the at most two nonzero gaps fixes at most two midpoints.
3. \(B_{b'}(\alpha,w)=0\) has at most nine points by Bézout: as a polynomial in \(X',Y'\) it has degree at most three, and is nonzero on \(C_{T'}\) by the equal-root infinity coefficient \(2(\alpha-w)X'^2\).

In particular for \(T'=T\), every retained row has at most \(22\) candidate off-diagonal bad rows, uniformly in \(S,T,p,\chi\). For every other pair the rational ratio has a simple valuation, hence is not an \(m\)-th power for any \(m>1\) even up to a constant over the algebraic closure.

## 4. Complete curves first; true bank restrictions afterwards

Normalize the projective plane cubic \(C_S\) (genus at most one). Remove infinity, singular affine points and the zeros/poles/forbidden points of both literal factors. There are \(O(1)\) such points: the source/target gaps, each cross root equality, its score equality, and each numerator or denominator is a bounded-degree polynomial, no forbidden one vanishes identically on \(C_S\) (use (2) or the elementary linear leading terms). On the surviving smooth curve the Kummer sheaf of the ratio has rank one, pure weight zero, tame conductor bounded in terms of these degrees, and is geometrically nontrivial by §3. By Deligne [Weil II, Thm. 3.3.1 / Cor. 3.3.4](https://numdam.org/item/10.1007/BF02684780.pdf#page=70) and Grothendieck–Ogg–Shafarevich, the complete sum is \(O(\sqrt p)\), uniformly in the order of \(\chi\): compactly supported \(H^2\) vanishes for the nontrivial geometric character and \(\dim H^1_c\) is bounded by the tame Euler characteristic. Adding/removing the bounded chart boundary does not matter.

For \(N_T\) distinct retained reference residues \(b\), form the Gram matrix on these \(b\)'s, summing over the **complete** \(C_S(\mathbf F_p)\), with the literal kernel \(K(b,a)=\chi(\phi(b,a))\) equal to zero on its missing chart. Its diagonal is \(O(p)\), each row has \(O(1)\) possible \(O(p)\) exceptions, and all other entries are \(O(\sqrt p)\). Schur gives
\[
 \boxed{\quad \|K\|_{2\to2}\ll (p+N_T\sqrt p)^{1/2} . \quad}
\tag{5}
\]
The \(O(1)\) discarded rows can themselves be put back at a cost \(O(\sqrt p)\) in norm (each has at most \(O(p)\) unit entries), so (5) holds without deleting the reference exceptions from the eventual physical weighted sum. It holds after any independent source/target restriction, addition of arbitrary vertex factors to the two vectors, and passage to a globally raw-injective true bank. Repeated representatives of one residue chord cost the square roots of the physical lift multiplicities in the two independent roles. A disjoint block sum over scores with any *prescribed bijective* shift \(S=T+D\) retains the same norm at the maximum block size; the additive \(e_p(\xi S)\) here is only a block unit factor. Given another actual positive-definite normalized displacement multiplier \(m(s'-s)=\int e(\beta(s'-s))\,d\nu(\beta)\), where \(s,s'\) are exact integer scores and \(\nu\) is a probability measure, Schur multiplication by **that** multiplier also preserves (5) by averaging conjugations with diagonal unitaries. For example \(m=R_\Delta/R_0\) from a complete original autocorrelation has this property. An arbitrary hard-level edge mask is not asserted to have it.

For \(N_T,N_S\asymp p\), (5) gives \(p^{3/4}\), a fixed-character gain over the unrestricted \(p\) bound. Balanced cohorts need size \(N\gg p^{1/2}\) with a power margin to obtain this kind of saving. If a total of \(K\) chains is merely broad and spread evenly across the \(p\) starting-score residues, their sizes may be \(K/p\); the guaranteed \(K\ge n^{1+\eta}\) does not alone reach this threshold at \(p\asymp n\). More precisely compare \((p+\min(N_S,N_T)\sqrt p)/(N_SN_T)\) to one after taking squares, using the transpose version of the same argument. This is a real one-literal-edge result, unlike the shared-character averaged one-port bound. It does not automatically bound a Hadamard product of two physical vertical phases; the global alternating B09 holonomy even cancels those vertical factors exactly.

## 5. Mixed phase extension, and why the exact two-port sum is still outside this gain

The bound (5) is stable under inserting an actual rational additive factor \(e_p(F(b,a))\), of degree bounded independently of \(p\) in the physical coordinates. For each row the reduced rational function must be defined generically on \(C_S\); a row whose denominators fail identically is off this chart. Other poles add only \(O_F(1)\) deleted points and bounded conductor. On a good relative pair, the multiplicative Kummer character has nontrivial prime-to-\(p\) inertia at the simple zero from §3. The Artin–Schreier factor for \(F(b,a)-F(b',a)\) has \(p\)-primary monodromy, so cannot cancel this inertia even if it has a pole at the same point. The mixed rank-one sheaf is still geometrically nontrivial, with Swan conductors bounded by the original pole orders. The same complete-curve Weil and Schur proof applies, uniformly in the choice of fixed additive frequency and nonprincipal \(\chi\).

For a complete one-port Cartesian operator on several native score slices, this can be used without losing independence of physical vertex masks: if \(m_T,m_S\) score labels are involved, the block norm test gives the maximum bound from (5) times \(\sqrt{m_Tm_S}\) (or the smaller corresponding Schur bound if fewer score pairs are admissible). It is not a claim about arbitrary edge masks.

In the older CP47 orientation [read after actual second-port reversal](https://github.com/Su-long-ai/math/blob/f165f8d5e5bea226f6cfa3c3439dcfb44e291863/notes/support-b09-full-native-gauge-third-reference.md), at fixed native score rows \(g,h\), \(p\mid t\), the live full \(H,Q\) factor separates into one \(M_+(c,d)\) and one \(M_-(c',d')\) with literal characters, rational additive factors, and a scalar row gauge. This tensorizes (5) on the two independent score curves for each vertex. Exact scalar \(t\) can be held without discarding it: write \(A_t(c,c')\) and \(B_t(d,d')\) for the genuine same-\(t\) two-chord vertex coefficients in these rows, with the original reciprocal-row weights. The basic Hilbert–Schmidt inequality bounds the tensorized pairing by \(\|M_+\|\|M_-\|\|A_t\|_{HS}\|B_t\|_{HS}\), then sum over \(t\) by Cauchy. A further arbitrary cross-edge mask cannot be hidden in this factorization. The physical shared-root mask alone is affordable at fixed native rows and exact \(t\) (the shared slot fixes its residue mate, the other chord has fixed exact score and divisor-many lifts).

This last observation is **not an exponent gain** on the true exact-level scalar sum. For \(p\asymp n\) and two wide \(n\)-sized rows, the tensor product norm is \(O(p^{3/2})\); the exact-level sum of squared coefficient norms per row with weight \((n^2 N_g)^{-1}\) is at most \(n^{-4}\), giving \(p^{3/2}n^{-4}\) per row pair. The direct unsigned exact-level bound is already \(O(Ln^{-3})\) in this setting: each row has only \(O(L N_g)\) records at a true \(t\) and \(\sum_t r_g(t)\le N_g^2\). The tensor estimate helps only against the *unmatched* complete pair population at these sizes. Thus a real two-port dependence or a stronger thin exact-level argument is still required.

## 6. Native centered additive supply on one real parallel word

Fix a genuine parallel cubic word with a bank \(p\) on its true private witness chains, with relative scalar \(\Delta=d'-d\). Pair only those with \(p\mid\Delta\). This is an exact native score match, not the original raw graph-gap match C05 uses. For nonnegative original chain weights \(u_i\) put \(W(\rho)=\sum_{\text{chains }i:d_i=\rho\bmod p}u_i\). The full score-match carries \(\sum_\rho W(\rho)^2\ge(\sum_i u_i)^2/p\).

One can remove the exact initial-score diagonal and every true shared root at cost \(L^{O(1)}\sum_i u_i^2\), **not** \(nL^{O(1)}\sum_i u_i^2\). Given one chain and a shared root in a specified slot and role of another, the other's score residue at that slot is fixed by the common \(\rho\) and the fixed word. Old globally signed score injectivity uniquely determines its actual mate. This determines its initial *integer* score, hence all the other actual scores, and divisor-many physical lifts. The same-integer-score relation is directly divisor-small. There are finitely many slot pairs. Symmetric degree plus \(2u_iu_j\le u_i^2+u_j^2\) proves the claim. Thus this is a positive private supplier whenever \((\sum_i u_i)^2\gg pL^{O(1)}\sum_i u_i^2\).

Choose a nonzero shift \(b\) on \(\mathbf F_p\). In the actual long domino \(b\) may be its literal middle increment if the two original anchor scores are in the clean injective bank. Color residues with three colors properly around the \(b\)-cycle (alternating colors on \(0,b,\ldots,(p-2)b\), final vertex third). Let \(W_e\) restrict \(W\) to one color. The actual pairs with \(p\mid\Delta\) already have equal color and no score-matched pair is lost. Every \(W_e\) has disjoint support with its \(b\)-translates, so exactly
\[
 \sum_\rho W(\rho)^2
 = \frac1{2p}\sum_{e=1}^3\sum_{\xi\ne0}
          |1-e_p(\xi b)|^2\,|\widehat W_e(\xi)|^2 .
\tag{6}
\]
Here \(\widehat W_e(\xi)=\sum_\rho W_e(\rho)e_p(\xi\rho)\); the convention changes no norms. Polarization gives the analogous two factorized weight version. There is no native-prime averaging, boundary deletion, or copies at different exact displacements. Equation (6) concerns the folded **actual chain vector after lawful colors**; it does not claim that the uncolored, unfolded hole difference survives native projection, which the [regression in the previous note](support-domino-hole-fourier-native-alias.md) disproves. Also, the p-score matched source is not automatically the shared raw graph-gap source or the full unsigned scalar mass across words.

**The unresolved step.** (3)–(6) give an honest cubic-score nonprincipal additive supplier/receiver option where that physical label is available, and (5) treats a single literal nonprincipal character once the two native score slices are supplied. They do not create a nonprincipal \(\chi\) attachment with the same original two-port weights. Selecting a separate phase mask for each \(\chi\) before averaging would break the common-coefficient Mellin orthogonality. The existing alternating closed-word signed problem and the unconditional scalar eighth remain OPEN.

The [finite regression](../experiments/check_b09_fixed_cubic_score_mellin.mjs) verifies the local valuation conditions in more than 112,000 split/equal-score configurations, both actual score orientations across over 8 million competitor tests, the finite score/phase fibres, and the exact three-color Fourier normalization. Nonsplit witness existence is proved over the algebraic closure above, not assumed from those finite split samples.

## 7. Why equal native scores do not turn this into elliptic convolution

There is a geometric obstruction to a simple \(\sqrt p\) shortcut. Suppose the fixed-score curve \(C_S\) is smooth, \(S=T\ne0\), and use its equal-root infinity point \(O\) as the elliptic origin. Both same-row score identities give \(f(z)-f(X)=f(w)-f(Y)\), so after rational cancellation in (1),
\[
 \phi(b,a)=-\,\frac{S(J+h)(z-X)(w-Y)}{Jh\,((z+w)-(X+Y))}.
\tag{7}
\]
Zero/pole discussion here is over the algebraic closure, before taking finite-field character values. The divisor \(h(a)+J(b)=0\) has at least one component dominating both curves and its generic points give a **simple** zero of (7): \(h\) is a degree-two map unramified at generic values; the denominator \((z+w)-(X+Y)\) cannot vanish on that component (same midpoint and opposite gaps would change the sign of the nonzero score). The cross factors are nonzero generically on each component. For instance if \(z=X\) identically, \(h=-J\) forces \(w=2X-Y\) and \(f(2X-Y)-f(Y)=0\) identically in \(b\). On the equal-root infinity branch this difference tends to \(2S\ne0\); the \(w=Y\) case is obtained by swapping the two roles. These exceptional coincidences therefore cannot comprise a dominating component.

The coordinate \(x=1/h\) has a unique pole of order two at \(O\) and is even under elliptic inversion (its deck involution fixes \(O\)). If this component were any fixed translation or translated inversion \(a=\pm b+\tau\), then \(x(a)=-x(b)\) would force \(\tau=O\) by the unique pole, and then \(x(a)=x(b)\), impossible. Thus the literal kernel cannot, up to separate rational vertex gauges, be a rational function of \(a-b\), of \(a+b\), or a product of such functions. In particular a simple odd non-translation divisor remains even modulo squares. This obstruction to an algebraic group-convolution factorization does not exclude accidental finite-field character equalities or a genuinely more complicated spectral proof.
