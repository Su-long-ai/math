# Actual two-port receiver: exact additive label plus exact multiplicative squareclass

**Result.** On the full **literal original** two-port B09 receiver on a fixed true nonzero exact level, an exact relative additive \(H\)-value and just the **squareclass** of the full relative \(Q\)-value (not its exact rational value) still leave only \(nM^\epsilon\) integer targets. All physically surviving target records, the common exact score and the moving denominators are retained. The genuine exceptions are a subpower set of source rows and an \(nM^\epsilon\)-degree source conflict relation. This yields a fourth bound with the original weights for shared **exact-label** Fourier/Mellin, not the old chosen finite-field projector, nor a scalar lower.

## 1. Data, true source screening, and the two equations

Use the exact formulas of the [original same-root receiver](support-relative-full-word-true-root-receiver.md) with the true nonzero integer level \(T\), not its reduction \(0\bmod p\). Put \(f(z)=z^3+\kappa z\), \(Q(x,y)=x^2+xy+y^2+\kappa\). Source row \(i\) has two actual chords \((x_i,y_i),(x_i',y_i')\), gaps \(j_i,j_i'\), scores \(G_i,G_i-T\), all nonzero. Use analogous row \(k\). Put
\[
 \gamma_i=G_i/j_i^2,\quad\gamma_k=G_k/j_k^2,\quad
 \gamma_s'=(G_s-T)/(j_s')^2\quad(s=i,k).
\]
Write the target \((a,b),(c,d)\), with scores \(D=f(a)-f(b),D-T=f(c)-f(d)\). Remain on the old live chart, including the nonzero score and active \(G_s-D\) masks and all true B09 factors. Let \(\Delta x=x_k-x_i,\Delta y=y_k-y_i\), with primed analogues, and \(g=a-b, g'=c-d\). Define
\[
 \begin{aligned}
 \mathcal A(a,b)&=(G_i-D)\frac{a-x_i}{j_i-g}
                     -(G_k-D)\frac{a-x_k}{j_k-g},\\
 \mathcal B(c,d)&=(G_i-D)\frac{c-x_i'}{j_i'-g'}
                     -(G_k-D)\frac{c-x_k'}{j_k'-g'}.
 \end{aligned}
\]
The full relative labels used in this note are
\[
 \mathcal A-\mathcal B=h,\qquad
 \left[\frac{G_i-T}{G_k-T}
          \frac{\theta_i(a,b)}{\theta_k(a,b)}
          \frac{\theta_i'(c,d)}{\theta_k'(c,d)}\right]=\lambda,
\tag{1}
\]
with square brackets exact rational squareclasses. Multiplicative row score constants are harmless but explicitly kept in (1). For every literal port use the numerator/denominator polynomials in [the one-leg exact-class proof](support-literal-b09-exact-relative-squareclass.md).

Discard source rows where
\[
 [(G_i-T)/G_i]\in\{[1],[-3]\}.
\tag{2}
\]
There are \(M^\epsilon\) such actual rows at this exact \(T\), by the single \(T\)-shifted center Pell lemma and then the two true exact binary score fibres. Also remove the finitely many bad raw head/endpoint values of the anchored lemma, which may be handled as a separate \(nM^\epsilon\)-size row sector. Do **not** infer that these rows have small arbitrary sum of weights just from their population.

Further impose on the ordered pair
\[
 x_i\ne x_k,\quad
 \Delta x'\Delta y'\ne0,\quad j_i'\ne j_k',
 \quad\gamma_i\ne\gamma_k,\quad
 [\gamma_k'/\gamma_i]\notin\{[1],[-3]\}.
\tag{3}
\]
These conflicts have \(nM^\epsilon\) actual partners per source in either direction, with the old nonzero complementary score masks:
- A fixed physical endpoint or fixed primed gap leaves \(n\) choices for one other true root, then determines that chord score and hence the complementary score.
- At fixed \(\gamma_k=\gamma_i\), each true first head \(x_k\) leaves a quadratic equation for \(y_k\) since \(Q(x_k,y_k)=\gamma_i(x_k-y_k)\).
- Since \([\gamma_k']=[G_k-T]\), the last condition fails only for either of two fixed exact classes of the true primed chord score. Choose its actual rooted endpoint and use the [anchored cubic squareclass Pell lemma](support-parallel-induced-domino-center-class-obstruction.md#2-a-uniform-anchored-squareclass-cut-on-one-genuine-physical-root) (with \(-v\) in place of \(v\)); then complete the other original chord by its exact score. For the reversed degree, fix \([\gamma_k']\) and use the same anchored argument for the unprimed chord. Squares of the actual gaps do not change these classes.

## 2. The chosen quadratic and absence of fixed-additive bad infinity

Distinguish the literal first numerator factor of row \(i\),
\[
 P_0(a,b)=Q(a,b)-\gamma_i(a-b).
\tag{4}
\]
In \(b\) it is a monic quadratic with discriminant \(-3a^2+6\gamma_i a+\gamma_i^2-4\kappa\). Along any algebraic branch of \(P_0=0\) with \(a\) tending to infinity, \(b/a\to\rho\in\{\omega,\omega^2\}\), \(\omega^2+\omega+1=0\); \(D=\gamma_i g^2\sim\gamma_i(1-\rho)^2 a^2\). This immediately removes all components at \(D\in\{0,T,G_i,G_k\}\), and both first additive denominators. The other first numerator factor \(Q(a,b)-\gamma_k(a-b)\) equals \((\gamma_i-\gamma_k)g\) there, and each first literal switched denominator has leading \((\rho^2-\rho)a^3\ne0\). The first head factors in \(a\) only exclude finitely many heads. Thus all these potential bad \(a\)'s number \(O(1)\) by bounded-degree elimination, uniformly. Clearing the fixed denominators in (1) does not create a second-port additive base point on (4): at \(g'=j_s'\) the other primed denominator is nonzero by (3), the active coefficient is nonzero, and \(c=x_s'\) there would force \(D=G_s\) by the exact second score. Hence every remaining solution on (4) of the cleared \(H-h\) equation is a genuine value of \(\mathcal A-\mathcal B\).

At such a branch,
\[
 \mathcal A(a,b)=\gamma_i(\Delta y-\rho\Delta x)a+o(a)
\tag{5}
\]
with nonzero coefficient. For example expand \(Z_s=(a-x_s)/(j_s-g)=-(a-x_s)/g-j_s(a-x_s)/g^2+O(a^{-2})\), then \(-D(Z_i-Z_k)=\gamma_i(\Delta x\,g-(j_k-j_i)a)+O(1)\). In the following comparisons all powers are pole orders on the normalization of an algebraic curve; no archimedean distribution of the input is assumed.

We now check that no further literal factor in the second port can vanish on a branch of (4) with \(\mathcal A-\mathcal B\) fixed.

* If a second head factor \((c-x_s')Q(c,x_s')\) vanishes, \(c\) is bounded, \(d\) has order \(a^{2/3}\) from its score, and \(\mathcal B\) has order \(a^{4/3}\) with nonzero coefficient from \(\Delta x'\). The analogous dominating-\(c\) case with bounded \(d\) uses \(\Delta y'\).
* If a second literal denominator
\[
 (c-x_s')Q(d,y_s')-(d-y_s')Q(c,x_s')
\tag{6}
\]
vanishes and one of \(c,d\) dominates at a pole, the other cannot also grow more slowly: the unequal leading terms have orders \(c d^2\) and \(d c^2\). So the other is bounded, just treated. If their orders are equal, the leading \(cd(d-c)\) forces \(d/c\to1\). An unbounded \(g'=o(c)\) still makes \(-g'c^2\) dominate in (6), so \(g'\) is bounded and the leading coefficient after division by \(c^2\) is \(-g'-2j_s'\). Thus \(g'\to-2j_s'\ne0\), and the exact second score makes \(c,d\) of order \(a\). The numerator of \(Z_i'-Z_k'\) is
\[
 \Delta x'(d-c)+(j_k'-j_i')c+x_k'j_i'-x_i'j_k',
\]
of order \(a\); both denominator factors are bounded and at most one tends to zero. It follows that \((G_i-D)(Z_i'-Z_k')\) has order at least \(a^3\) and dominates the correction \((G_i-G_k)Z_k'\). Indeed its quotient by \(Z_k'\) has at least the order of \(D\). Again it cannot match (5).
* If a second literal numerator factor \(Q(c,d)-\gamma_s'(c-d)\) vanishes, then \(D-T=\gamma_s'(g')^2\), so \(g'\) has order \(a\). The exact score forces \(c,d\) both of order \(a\), \(d/c\to\sigma\in\{\omega,\omega^2\}\): a dominating term of higher or lower order cannot give the known gap and score, and \(Q(c,d)\) loses the leading quadratic term. Put \(g'/g\to\tau\), so \(\tau^2=\gamma_i/\gamma_s'\). The leading counterpart of (5) for \(\mathcal B\) is \(\gamma_s'(\Delta y'-\sigma\Delta x')c\), with \(c/a\to\tau(1-\rho)/(1-\sigma)\). Equality of the two leading coefficients would give
\[
 \gamma_i\left(\frac{\Delta y-\rho\Delta x}{1-\rho}\right)^2
   =\gamma_s'\left(\frac{\Delta y'-\sigma\Delta x'}{1-\sigma}\right)^2 .
\tag{7}
\]
The two parenthesized numbers are nonzero in the quadratic field \(\mathbb Q(\omega)\). A rational number that is a square in this field has exact rational class \(1\) or \(-3\), by squaring \(u+v\sqrt{-3}\). Thus (7) is impossible by (2) or (3), respectively at \(s=i,k\).

For a fixed realized exact \(h\), the common-zero system of (4), the second true score equation, the cleared additive equation and any other literal polynomial factor therefore has **no component dominating \(a\)**. The exclusions already made are finite uniformly. Indeed a dominant component can be cut to a curve still dominating \(a\), and on its normalization a pole of \(a\) gives one of the contradictions above. Equivalently one may use that at a fixed live \(a,b\) the primed additive equation has finite score fibre. By the fixed-degree, fixed-variable elimination bound, there are only \(O(1)\) further ordinary target heads \(a\) with such a common zero, for each fixed \(h\). This is a count at fixed \(h\), not merely a finite number of exceptional \(h\)'s at each head.

## 3. Recover the physical fibre by uniform Pell, not a modular lift

For every other \(a\), clear denominators and let \(P(b)\) be the chosen quadratic (4), and \(B(b,c,d)\) the product of all other variable numerator and denominator factors in the actual multiplicative ratio (1). The four integer polynomials \(P,B,\text{score},\text{cleared }H-h\) have no common complex point, by §2. By [Krick–Pardo–Sombra, Theorem 1](https://www.maia.ub.edu/~sombra/publications/arith-nss/maino.pdf) the ideal they generate contains a nonzero integer \(C\) of polynomial height. Here there are three actual unresolved variables, a fixed degree bound, and coefficient logarithmic height \(O(\log M)\) since \(h\) is a realized rational value. Include all fixed row constants and fixed denominator clears in \(C\) if needed. For any actual target, every prime dividing \(P(b)\) and any other literal factor divides that integer, because the two cleared equations hold **exactly**. This argument avoids an incorrect assumption that H or B09 denominators are units at the auxiliary prime divisors of \(P(b)\).

As row constants are fixed and inverses have the same squareclass, (1) now forces \([P(b)]\) to be supported on the fixed \(C\) and the prescribed \(\lambda\). It has a divisor-small menu of signed squarefree parts. The nonzero discriminant of the integer quadratic \(P\) then pays \(M^\epsilon\) possible \(b\)'s by completing its square and applying the uniform quadratic norm estimate. Any realized \(\lambda\) itself has polynomial-height representative, since the actual rational phase has fixed degrees and polynomial-height roots and coefficients.

For **each** fixed actual \(a,b\), including at a finitely exceptional head \(a\), the second nonzero-score curve \(f(c)-f(d)=D-T\) is irreducible: in coordinates \(g'=c-d\), \(c+d\), the square of the second coordinate has a simple pole at \(g'=0\). On it \(\mathcal B\) has a genuine pole at the line \(g'=j_i'\); that line has a finite algebraic point of the cubic, its numerator cannot vanish there since \(D\ne G_i\), and the other source gap is different. Hence the prescribed true relative additive value leaves \(O(1)\) possible \((c,d)\) by Bézout, even on the allowed singular score fibres. The finitely exceptional heads each cost at most \(n\) choices of actual \(b\). The other at most \(n\) real heads cost \(M^\epsilon\) actual \(b\)'s each. Together (1) has at most \(nM^\epsilon\) genuine target records.

## 4. What this does and does not attach to the old operator

On the retained true \(T\) chart, use an arbitrary exact pair weight matrix \(W\), including all its original typed masks and pads. Twisting by the **same** additive character of the finitely generated exact rational additive group and the **same** character on the finite space generated by the exact rational \(Q\)-classes gives the genuine shared fourth bound
\[
 \mathbb E_{\psi,\chi} \|W\odot \psi(H)\chi([Q])\|_{S^4}^4
 \ll M^\epsilon n\left(\sum_i\Big(\sum_j|W_{ij}|^2\Big)^2+
                       \sum_j\Big(\sum_i|W_{ij}|^2\Big)^2\right).
\]
Cauchy within the exact joint relative fibre gives the column term. Weighted Schur on the real two-way source conflicts (3) gives the row term. Bad original rows in (2) and the finite raw-head exclusions can only be restored with their actual weights; cardinality alone is not arbitrary weighted negligibility. For the additive average, clear one common denominator of the finitely many exact additive labels and use ordinary torus Haar. No such clearing is imposed on the original finite-field signed lower.

This keeps the target-scale receiver bound while replacing full exact \(Q\) equality by its substantially weaker true squareclass on the **same** full relative \(H\). It does not imply an upper for a single chosen native character family nor supply its missing positive lower. The whole theorem uses \(T\ne0\) over the integers, notably to price (2); one may not apply it to the reduced condition \(T=0\bmod p\) by treating this as the same exact arithmetic statement.


[Exact regression](../experiments/check_full_b09_exact_squareclass_receiver.mjs): use the genuine two-domino four-record bundle as sources at \(T=72992\) (both physical ports), and 200 fully distinct target records on that same exact level in \([2,90]\). It checks 2,072 live relative phase placements and 136 separate moving-denominator leading coefficient identities. The finite maximum at fixed \((a,h,[Q])\) is one in this experiment, not the asserted uniform bound.


### Native-prime boundary: a true full-projector collision

The same regression verifies one case where even **full** shared finite-field \((H,Q)\) agrees while both exact labels used here differ. At \(f=X^3-3X\) take prime \(p=2281\) and true \(T=72992=32p\), with source ports \(((38,22),(47,51))\) and \(((56,52),(39,46))\). The two independent targets are \(((429,505),(134,374))\) and \(((76,75),(136,137))\). All sixteen raw roots are distinct, the full signed raw and signed score dictionaries are injective mod \(p\), and all original port factors are live. Their native relative pair is exactly \((1110,1468)\) in both cases, but the exact additive values are \(-5110121556671/274940\) and \(2316203/5\). Their exact relative multiplicative values even have **opposite signs**, so their exact squareclasses are distinct. No old prime, roots, or weights have been replaced. This disproves the identity of the two projections on genuine original records; it is not a high-mass counterexample or a statement that no transfer can be obtained by additional arithmetic.
