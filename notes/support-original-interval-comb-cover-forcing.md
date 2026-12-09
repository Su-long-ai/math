# A least-height scalar counterexample must occupy many genuine interval-comb components

**Unrestricted scalar cubic eighth moment OPEN.** This is a full-circle reduction with no progression assumption on the true high set. At a least-height, then least-cardinality counterexample, a high dyad with target-scale mass needs much larger interval-cover complexity than the unweighted complete-kernel oscillation diagnostic. It need not have near-saturated scalar fourth moment. Section 3 gives an independent, unconditional additive-expansion obstruction for the middle amplitude.

Fix \(P\in\mathbb Z[X]\) of degree three and fixed \(C_0,\epsilon>0\). Suppose \(A\subset[1,M]\) is a counterexample to
\(\int |F_A|^8\le C_0 M^\epsilon |A|^5\), first at minimal integer \(M\), then at minimal \(n=|A|\) for this \(M\). Thus the bound, with this same \(P,C_0,\epsilon\), holds on every smaller-height root set and on every strict subset of \(A\). Let \(\Omega\) be a true dyadic subset \(\{V\le |F_A|\le2V\}\) with \(m=|\Omega|\) and
\[
                  mV^8\ge C_0 M^\epsilon n^{5-o(1)}.         \tag{1}
\]
At least one actual dyad has this property by the eighth-moment counterexample and the logarithmic amplitude split. This does not presume fourth-moment saturation on that dyad.

## 1. Tail removal, arbitrary true interval cover, and literal residue bins

Fix small \(\sigma,\kappa>0\) independent of \(n\). Remove the actual roots \(x\le M n^{-\sigma}\) and write \(F_{\rm tail}\) for the rest. By the smaller-height premise and Markov, the removed sum exceeds \(V/2\) on only
\[
        O(C_0 M^\epsilon n^{5-\sigma\epsilon}/V^8)=o(m)
\]
of the whole circle. On the surviving part of the same \(\Omega\), of measure \((1-o(1))m\), \(|F_{\rm tail}|\ge V/2\). The original cover below is not reapplied only to a handpicked coherent sublevel of the tail.

For a true integer \(q\ge1\), suppose that \(\Omega\) is contained in the inverse image under \(\theta\mapsto q\theta\bmod1\) of a union \(U\) of \(J\) arbitrary intervals of total union measure \(w\). For \(Y\ge2\), let \(E\) be the \(1/Y\)-neighborhood of \(U\) in the circle and put
\[
 \varrho_q(\theta)=C\,(\mathbf1_E*\mathcal F_{\lfloor Y\rfloor})(q\theta)
\]
for \(C\) an absolute constant. The normalized Fejér kernel has a fixed positive amount of its mass at \(\|\theta\|\le 1/Y\); hence \(\varrho_q\ge1\) on the original cover. The kernel has mass one, so
\[
        0\le \varrho_q\le C,\qquad
        \int\varrho_q\ll w+J/Y,\qquad
        \widehat{\varrho_q}(t)=0
             \ \text{unless }t\in q\mathbb Z,\quad |t|<qY .  \tag{2}
\]
The real \(q\)-fold covering has Haar pushforward equal to Haar, so there is **no outer factor \(q\)** in the mass. Arbitrarily overlapping, shifted, or wrapping intervals cause no difficulty after taking their union and thickening its at most \(J\) components.

Partition the true tail roots by \(c=P(x)\bmod q\), then by intervals of length \(\lceil Y\rceil\) in the exact integer quotient \((P(x)-c)/q\). Call these physical cells \(A_b\) and put \(D=\max_b|A_b|\). Equation (2) kills the entire cross rectangle outside neighboring quotient cells of the same residue; each cell has at most three neighbors. Apply the positive whole-cell Cauchy inequality from [the phase-deck argument](support-whole-cell-phase-deck-minimal-root-receiver.md#2-actual-root-cells-and-the-least-cardinality-bound), with no far error here. On \(D<n\) each retained cell is a strict original subset; Hölder and \(\sum_b|A_b|^{5/4}\le nD^{1/4}\) give
\[
   m V^2\ll (w+J/Y)^{3/4}(C_0 M^\epsilon)^{1/4} nD^{1/4},
 \qquad
   m V^8\ll C_0 M^\epsilon n^4 D
                          \left(\frac{w+J/Y}{m}\right)^3.    \tag{3}
\]
This holds with the same \(V,m\) as the original dyad, up to absolute constants in the tail deletion step. Unlike a statement in a lag difference variable, these are arbitrary covers of the measured **actual original scalar phase** \(\theta\).

## 2. A genuinely longer score window than single-root orthogonality

For \(q\) of polynomial height, the [prime-power interpolation bound, §2](spectral-comb-and-bohr-rectangles.md#2-a-uniform-exclusion-for-thin-periodic-combs) covers each true score residue by \(M^{o(1)}\) physical root classes of step \(\gg_P q^{1/3}\). The same conclusion can use
\(\prod_{p^e\parallel q}p^{\max(0,\lceil(e-v_p(\operatorname{lc} P))/3\rceil)}\)
as the pitch, if larger. On \(x>Mn^{-\sigma}\) we have \(|P'(x)|\gg_P M^2 n^{-2\sigma}\) and one monotone tail. Thus a fixed cell has
\[
       D\ll M^{o(1)}
       \left(1+\min\left(Y^{1/3},
              \frac{Y q^{2/3}}{M^2 n^{-2\sigma}}\right)\right).
\]
The first bound is the ordinary score progression cap: the raw range in a monotone tail for a score interval of diameter \(qY\) has diameter \(O_P((qY)^{1/3})\), and use the actual root pitch \(q^{1/3}\). The second uses the sharper derivative lower bound on the tail. For \(q\) exceeding the total actual score span, every occupied residue has bounded multiplicity directly and only exact-equal score pairs appear. This high-conductor case already rules out a cover of \(w=O(m)\) at \(V\gg\sqrt n\) by tail deck Parseval (no need for an artificial polynomial height assumption).

The counterexample itself is automatically polynomial height: \(C_0 M^\epsilon n^5<n^8\). Thus if \(q\) lies in the nontrivial range, take
\[
 Y=\max\left(n^{3-3\kappa},\
            M^2 n^{1-2\sigma-\kappa}q^{-2/3}\right).
\]
Then \(D\le n^{1-\kappa+o(1)}\). If \(w=O(m)\), (1) and (3) force
\[
          J\gg mY\,n^{\kappa/3-o(1)}.                         \tag{4}
\]
More generally (3) rules out any supplied cover with \((w+J/Y)/m\le n^{\kappa/3-c}\) for a fixed \(c>0\). For \(q=1,\ M\asymp n^2,\ V=n^{3/4+\eta}\) it follows that \(J\ge n^{4-8\eta-2\sigma-2\kappa/3-o(1)}\); \(\sigma,\kappa\) are arbitrary small fixed margins. This is a lower bound on the number of covering intervals of total measure \(O(m)\), not just on the count of connected components of \(\Omega\). It does not assert such a cover is forced or give a contradiction with an arbitrary highly fragmented high set.

A finite union of different comb envelopes can be treated directly when there is a genuine measure budget: if their pad masses are \(\ll w_i+J_i/Y_i\) and their maximal physical cells are \(D_i<n\), summing the first inequality of (3) **before raising to the fourth power** and applying Hölder yields the same inequality with \(w+J/Y\) and \(D\) replaced by \(\sum_i(w_i+J_i/Y_i)\) and \(\sum_i D_i\). There is no cheap replacement for that sum of cell caps if an arbitrarily large bank of combs is used.

## 3. An unconditional expansion obstruction for the true middle high set

Here no induction or cover is needed. Let \(S\) be any actual measurable set with \(|F_A(\theta)|\ge V\), \(a=|S|>0\), and \(B\) any positive-measure set of \(\theta\)'s. Use a measurable cover of their exact sumset \(S+B\), or take compact subsets first and pass to their measures. Put \(u=|S+B|\), \(b=|B|\). The positive function
\[
              g=\mathbf1_{S+B}*\mathbf1_{-B}/b
\]
satisfies \(g=1\) on \(S\), \(0\le g\le1\), and \(\int g=u\). In the actual \(|F_A|^2\) expansion coefficient zero is \(O_P(n)\) and every nonzero coefficient is bounded by \(L=M^{o(1)}\) using binary cubic divisors. The two Fourier factors of \(g\) have \(\ell^1\) product at most \(\sqrt{ub}/b\) by Cauchy and Parseval on the same real circle. Consequently
\[
                           a V^2\ \ll_P\ n u+L\sqrt{u/b}.     \tag{5}
\]
This accommodates arbitrary fixed bounded complex weights in \(F_A\) as well. The finite cyclic-grid version is identical when the actual cubic differences are unaliased, and uses normalized measures. Neither (4) nor any choice of \(\varrho_q\) is used in (5).

Taking \(B=S\), write \(K=|S+S|/|S|\). Then
\[
                K\gg_P \min(V^2/n,\ (aV^2/L)^2).
\]
Thus, for \(M\le n^{C_1}\), if an actual high subset retains \(a V^8\ge n^{5+\delta-o(1)}\) and \(V=n^{3/4+\eta}\), it must have
\[
                K\ge n^{\min(1/2+2\eta,\;1+2\delta-12\eta)-o(1)} .
\]
In particular, for \(\eta<1/12\) (or with the stated positive \(\delta\) margin), a true middle-high subset retaining the contribution up to subpower cannot itself have subpower doubling. This is a reason the near-unit small-doubling supplier cannot simply be moved down to the moderate-amplitude level while retaining the same scalar mass. It does not contradict ordinary Balog–Szemerédi–Gowers with a fixed-power loss, and does not rule out high intersections with carriers at polynomially small relative density.

## 4. Unconditional interval-cover cost using the true localized cubic bound

There is a version for a fixed-power dyadic excess without selecting a least counterexample. Let \(T_\Omega=mV^8\) for a true original high dyad as before and retain the same cover \(q,U,J,w\). Divide the actual roots into \(O(\log M)\) positive dyadic raw shells. For each original high phase, the triangle inequality supplies one shell sum of modulus at least \(V/O(\log M)\). Thus one fixed actual shell \(A_R\subset(R/2,R]\), \(n_R=|A_R|\), has this property on at least \(m/O(\log M)\) of the original phase measure. This uses no relationship between the phases of different shell sums. In the stated high-amplitude range \(R\) is sufficiently large for the cubic to be monotone there.

Apply (2)–(3)'s positive whole-cell decomposition to this one physical shell, with all its original weights. There is a different **unconditional** cell price. On a same-residue score cell of width \(qY\), the true root pitch \(q^{1/3}\) splits \(A_b\) into \(L=M^{o(1)}\) root progressions. In each progression's actual affine integer parameter the root span is
\[
                       O_P\!\left(1+\min
                                 (Y^{1/3},Yq^{2/3}/R^2)\right).
\]
This follows respectively from the cubic raw score diameter and from the derivative \(\asymp_P R^2\) on the actual shell. Put \(H\ge1\), take \(Y\asymp\max(H^3,R^2H/q^{2/3})\), and use the [localized ordinary-defect eighth moment](cubic-length-band-energy.md#uniform-localized-bound-with-ambient-height) on each such progression. It applies to the true translated/dilated polynomial in the affine parameter: its coefficients have fixed polynomial height, and the proof uses only that height in the divisor factor. Minkowski over the at most \(L\) pieces, and Cauchy on their actual cardinalities, give \(\int|F_b|^8\ll L H|A_b|^4\), adjusting \(L\). Therefore, instead of the induction and \(nD^{1/4}\) in (3), use \(\sum_b |A_b|=n_R\). Absorbing the actual logarithmic shell-selection loss, the result is
\[
             T_\Omega\ll L n_R^4 H
                      \left(\frac{w+J/Y}{m}\right)^3.          \tag{6}
\]
For bounded complex weights the same holds by positive coefficient domination in each cell's eighth moment. For superpolynomial \(q\), each tail score residue already contains no distinct scores; genuine deck Parseval then rules out \(w=O(m)\) for the high \(V\) at issue, as before.

If \(w=O(m)\) and \(T_\Omega\ge n^{5+\delta}\), take \(H\asymp T_\Omega/(L' n_R^4)\) with a sufficiently slowly growing subpower factor \(L'\) dominating the \(L\) and the logarithms in (6), and large enough that its right side without \(J/Y\) is little-oh of \(T_\Omega\). Then \(J\gg mY\), so for \(q=1\) one obtains
\[
                     J\ \ge\ m R^2 T_\Omega/n_R^4\cdot n^{-o(1)}
\]
at polynomial height. In the favorable actual shell regime \(R\asymp M\asymp n^2\), \(V=n^{3/4+\eta}\), this is \(J\ge n^{4+2\delta-8\eta-o(1)}\). If the selected shell is at smaller \(R\), its exact \(R,n_R\) enter (6). This conditional-on-a-cover inequality is otherwise unconditional, and does not rely on assuming the target theorem on smaller sets. It is not an upper bound on the number of components of an arbitrary high set.
