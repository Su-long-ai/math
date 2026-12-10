# Shared-pivot frames: a physical large-modulus boundary and a positive small-prime star constraint

Independent check of [main 219b9db9](https://github.com/Su-long-ai/math/blob/219b9db9/checkpoints/original-shared-pivot-private-affine-frame-obstruction.md), plus two consequences that point in opposite directions. The unrestricted scalar eighth moment remains open. All completions throughout use the same two true pivot roots.

## 1. Audit of the frame and coupled Mahler levels

For a fixed pivot and any prescribed one of the six raw slots, the completed count is at most \(nT_4(A)\ll L n^3\), by Fourier on the true five free roots. An internal equal pair either cancels (opposite signs; the repeated root gives \(n\) choices and a four-root coefficient of \(T_4\)) or gives \(F(2\theta)\) (like signs, at most \(n\) in absolute value). An opposite-side triple of fixed cube-score has at most \(L n\) choices by the signed-divisor factorization of its two remaining roots. The exceptional zero factor after depression occurs at one possible two-root score, hence for at most three choices of the singled-out root, and contributes \(O_f(n)\) in total. Thus any one prescribed raw affine plane for a triple costs \(L n^3\), as do fixed root slots. The existence of the four-point nonsingular rational interpolating map on both true shores, and the polynomial height of it and its inverse, follow directly from real affine independence and Cramer's rule. All three pruning costs in main are correctly aligned with the same fixed pivot and the same true original pool.

Write Mahler's positive triple
\[
   C_U(t)=(9t^4,\ U^4-9Ut^3,\ 3U^3t-9t^4).
\]
It sums in cubes to \(U^{12}\) (expand the two nonmonomial cubes); see [Maynard, §1](https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/jlms.70554). With \(U=N,V=2N\), the two actual pivots \(U^4,V^4\) have fixed score difference \(V^{12}-U^{12}\). The true alphabet including both parameter families for \(1\le t\le N/10\) and both pivots has \(n\asymp N,\ M=(2N)^4\). The two parameter ranges give \(\gg N^2\) coupled exact octets at this pivot. Cross-family root coincidences cost only \(O(N)\) tuples: after fixing either parameter and the pair of slots, the other variable solves a fixed nonconstant polynomial of bounded degree. All internal or pivot coincidences occur for \(O(1)\) parameters by the same method. This invalidates a uniform pointwise subpower bound on the simultaneous triple levels, but these two levels alone do not supply \(D\gg n^{3+\delta}\).

## 2. Mahler frames with no admissible large modular fits

In the exact same true alphabet and on the same two cube-score levels set
\[
                   Y(t)=C_U(t),\qquad X(t)=C_V(t+1),
\]
for valid positive consecutive parameters \(t\) in some interval inside \([1,N/10-1]\). The six coordinate polynomials are nonconstant and pairwise distinct: the two fourth-power monomials are shifted differently, the two cubic coordinates have different leading coefficients, and the two fourth-degree nonmonomial coordinates have different degree-three parts. Cross equality of the first and third polynomials is excluded by their opposite fourth-degree coefficients (and the remaining comparisons are by degree). Thus internal repeats or fixed pivot hits cost only finitely many parameters. At each fixed parameter there are only \(O(1)\) other parameters sharing any root with it, by the one-variable polynomial equation. Greedy constant-degree-conflict removal keeps a fixed fraction of the interval with all roots private.

The four affine coordinates of \(Y(t)\) are an invertible constant linear recombination of \(1,t,t^3,t^4\); those of \(X(t)\) are the same in \(s=t+1\). For any four distinct positive \(t_i\) the relevant generalized Vandermonde is the ordinary Vandermonde times the positive elementary symmetric \(e_2(t_1,\ldots,t_4)\). One can see this without a generalized determinant identity: any polynomial in the span \(1,t,t^3,t^4\) vanishing at \(t_1,\ldots,t_4\) would be proportional to their monic fourth-degree root polynomial, whose \(t^2\)-coefficient is the nonzero \(e_2\). Hence every four points in either real shore are affinely independent.

For those four earlier pairs let \(J_4\) denote the unique exact affine chart. Consider the first output coordinate \(9(t+1)^4\), whose only term outside \(\operatorname{span}(1,t,t^3,t^4)\) is \(54t^2\). At any fifth distinct parameter its exact discrepancy is
\[
 X_1(t)-\bigl(J_4(Y(t))\bigr)_1
       =54\,\frac{\prod_{i=1}^4(t-t_i)}{e_2(t_1,t_2,t_3,t_4)}.                  \tag{1}
\]
Indeed the difference is a polynomial of degree at most four, vanishes on the four anchors, and has prescribed \(t^2\) coefficient 54. In particular it is nonzero. If the rational chart is defined modulo \(m\) and the later record has a fit, \(m\) divides the reduced numerator of (1), thus divides the explicitly factored integer \(54\prod_i(t-t_i)\).

* Taking a parameter interval of length \(c_0N\) gives \(\gg n\) true private completions, in affine general position. None can be a fifth fit to any preceding four at any large prime \(p\gtrsim\sqrt M\): all difference factors have size \(O(N)\), whereas \(p\gg N^2\).
* For a fixed \(c>0\), taking interval length \(K=c_1\sqrt N\) with sufficiently small positive \(c_1\) gives \(\gg\sqrt n\) private completions and **no** fifth fit at any composite or prime \(m\ge c\sqrt M\), since \(54 K^4<c\sqrt M\). This argument applies even if the rational map happens to reduce integrally despite degeneracy of the particular earlier Vandermonde.
* Conversely, at small primes not dividing \(6U\,e_2(t_i)e_2(t_i+1)\), the exact four-point chart is a unit affine chart and a later fifth fit occurs **if and only if** it repeats one of the four parameter residues. The forward/inverse Cramer denominators are units by the earlier Vandermonde-independent affine chart remainders, and the determinant is \(16 e_2(t_i+1)/e_2(t_i)\). Equation (1) proves necessity; a repeated parameter gives the same actual six raw residue points as an anchored row and proves sufficiency. This is not a claim that the small-prime sixth bounds always hold.

Thus the large-modulus frame-only obstruction, even at a length far above \(n^{\delta/4}\), cannot by itself contradict genuine cubic equality. The example neither has a verified high excess pivot nor excludes all small admissible moduli.

## 3. Star extraction gives an inverse condition at genuinely small primes

In contrast, on a true heavy pivot \(D\gg L n^3\) one can obtain the following positive strengthening for small primes. The shorter proof uses only a **three-row star**, not all earlier quadruples.

Select three original completions affinely noncollinear on both real shores; after each earlier row the unsuitable line or its containing plane costs \(L n^3\). Fix those three. At each next step avoid their two fixed real affine planes, prior roots, and the chart determined by these three and **each** previously selected further row. Each such chart is one fixed polynomial-height rational affine map, costs \(L n^3\) by the already checked source-pivot theorem, and can be excluded at all its valid moduli together. This greedy version costs \(O(L(i+1)n^3)\) per stage, so keeps
\[
                      k\gg D/(L n^3)                                                     \tag{2}
\]
private further completions, with no later fit to a chart formed by the fixed triple and an earlier further row. The same is true after starting from any positive fraction of the pivot stock.

For a prime \(p\), outside the \(O(\log M)\) primes dividing a fixed nonzero two-dimensional minor of the first three rows on either shore, those base points span affine planes on both shores. Let \(A_p\) count later rows all of whose actual used six leaves pass the uniform sixth-moment gate at \(p\). Let \(E_p\) count later rows whose tetrahedron with the first three is degenerate modulo \(p\) on at least one shore. Every one of the \(A_p-E_p\) or more remaining rows supplies a definite affine chart mod \(p\) extending the first three correspondence points. There are exactly \(p^3-p^2\) such invertible charts: once the map on the affine plane has been fixed, the image of one transverse direction is any vector outside the target linear plane. Their charts are distinct, for otherwise the earlier of two rows plus the fixed three would exclude the later admissible row. For the finitely many exceptional base primes simply pay \(k\). Consequently on any bank \(\mathcal P\subset[2,P]\) of primes,
\[
             \sum_{p\in\mathcal P}A_p \le |\mathcal P|P^3+O(k\log M).                    \tag{3}
\]
Indeed the sum of \(E_p\)'s is \(O(k\log M)\): for each true row both real tetrahedral determinants are nonzero polynomial-height integers, each with \(O(\log M)\) distinct prime factors. This uses the **six later** leaf bounds only; no later-coordinate bounds on the first three fixed rows are presumed.

There is an input-level consequence. Let \(B_p\) be the set of **actual raw roots in \(A\)** whose \(p\)-leaf fails the specified \(T_6\) gate. On a fixed pivot each distinguished slot taking any particular root has at most \(L n^3\) completions. Thus the total incidences of bad prime and bad candidate completion are at most \(6 L n^3\sum_{p\in\mathcal P}|B_p|\). If the average \(|B_p|\) were sufficiently below \(D/(Ln^3)\), discard less than half of the original candidates so that every remaining candidate has all six leaves good for at least \(3|\mathcal P|/4\) primes. Run the same star selection (2) on the remaining stock. Its good-incidence lower then contradicts (3) whenever \(P^3\) is sufficiently below \(D/(Ln^3)\) and \(|\mathcal P|\gg\log M\). In particular, taking the bank to consist of the supposed exceptional primes, **all but \(O(\log M)\)** primes in this range must have
\[
                        |B_p|\gg D/(L n^3).
\]
At a power excess this puts the required bad-leaf root mass \(\gg n^\delta/L\) at almost every small prime up to \(n^{\delta/3-\varepsilon}\) in the bank. It does not rule such bad leaves out: the previously known uniform large-prime leaf bounds need \(p\gtrsim\sqrt M\), and no proof here transfers them into this small-prime range. This is a new necessary condition on the real input, not an assumed local-to-global cancellation or a proof of the main theorem.


The star estimate also keeps the **weight on each original completion** and yields a sharper quantitative consequence. Put \(B=|\mathcal P|\), let \(g(Q)\) count primes of this fixed bank on which all six original leaves of a completion \(Q\) pass the gate, and put \(d(\theta)=\#\{Q:g(Q)\ge \theta B\}\). Apply the star to these \(d(\theta)\) original completions. If \(\theta>C\log M/B\) (with \(C\) large enough), (2)–(3) give
\[
                   d(\theta)\ll \frac{L n^3 P^3}{\theta},
\]
also trivially true when there are too few completions to select a star. Integrating the finite distribution (and using \(d(\theta)\le D\) below that cutoff) gives
\[
 \frac1B \sum_{Q}g(Q)
       \ll D\frac{\log M}{B}+L n^3 P^3\log(2B).                         \tag{4}
\]
The same proof works on any true subset of the pivot stock; it is not a uniformity assertion about residue boxes. Summing (4) over all genuine unequal-score pivots, with the equal-score pivots separately paid, bounds the average original eight-root mass with **six good leaves on this prime** by
\[
     O\!\left(T\frac{\log M}{B}+L n^5 P^3\log(2B)+L n^5\right).
\]
At \(T\ge n^{5+\delta}\), \(P\le n^{\delta/3-\varepsilon}\), and \(B\) of polynomial size, this is a power-small fraction of the original mass (for any sufficiently small exponent in the subpower factors). The conclusion is a conditional-on-excess **inverse**: almost all pairs of an original octet and a small prime have a bad leaf among the selected six. It provides no upper on those bad-leaf records.

## 4. One combined exact regression

[GitHub Actions 48605494876](https://github.com/Su-long-ai/math/actions/runs/48605494876), job 149363136786, passed the [combined source](https://github.com/Su-long-ai/math/blob/7c3dc7b3256a5d495f198ca4af071131a2626ae1/experiments/support-mahler-shared-pivot-frame-and-determinants.py). The actual coupled levels at \(N=100,1000\) have respectively 90 and 9,900 fully distinct original completions. Across four genuine frame panels it checked 42,456 five-row determinant identities (including two \(X(t)=C_V(t^2)\) panels for the independent \(t^2\) superposition identity). The shifted panel at \(N=10007\) has nine actual private rows: its maximum unreduced discrepancy-numerator bound is 1,451,520, below \(\sqrt M=400,560,196\). The shifted panels also contain the expected genuine small-\(p=5\) repeated-parameter fits on unit charts, not evidence of absence of smaller moduli. The asymptotic star implication in §3 is proved by the exact chart and determinant count, not inferred from the finite panels.
