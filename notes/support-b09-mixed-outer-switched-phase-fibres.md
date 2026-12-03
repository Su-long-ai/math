# The actual B09 mixed outer anchor has a constant switched-prime two-port fibre

**Result.** The switched-prime phase fibre can be bounded after fixing **exactly** the two mixed outer pair vertices of [B09 checkpoint 11](https://github.com/Su-long-ai/math/blob/research/aux-b09-anchored-conic-incidence/auxiliary/B09/checkpoint-11-two-pairing-prime-transport.md), not a whole original record. On the actual doubly marked and clean source, a bounded list of explicit outer polynomial masks suffices. Given this outer anchor and the literal \(q\)-recut voltage and multiplicative phase, at most 630 true inner pair-pairs remain. This improves the physically relevant \(n^3\) one-anchor norm to \(n^2\) when the full \(q\)-label is already present; it does **not** replace the positive endpoint energy of [B09 checkpoint 12](https://github.com/Su-long-ai/math/blob/research/aux-b09-anchored-conic-incidence/auxiliary/B09/checkpoint-12-phase-slice-summation-and-normalization-audit.md) by an unearned signed class-square.

## 1. True outer anchor and target planes

Write the two original same-exact-\(t\) records as
\[
 (U_r;V_r)=(x,u;y,v),\qquad (U_s;V_s)=(A,W;V,B).
\]
The switched common level is
\[
 h=f(x)+f(u)-f(A)-f(W)=f(y)+f(v)-f(V)-f(B).
\]
The B09 alternate-pairing outer is precisely \((U_r,V_s)=(x,u;V,B)\), in either the original or switched orientations. Thus \(x,u,V,B\) are fixed here, and \(A,W,y,v\) vary. The integer score anti-diagonal is
\[
 f(y)+f(v)+f(A)+f(W)=f(x)+f(u)+f(V)+f(B).                       \tag{1}
\]
At \(q\mid h\) the true modular unknown pairs are in the fixed planes
\[
 f(A)+f(W)=f(x)+f(u),\qquad f(y)+f(v)=f(V)+f(B)\pmod q.         \tag{2}
\]
No exact \(t\) need be frozen in the following fibre proof. Work in a good characteristic \(q>5,\ q\equiv2\bmod3\) and assume the live chart. As in the [exact directed crossing](support-native-shared-translate-signed-fibres.md), the \(q\)-native recut labels are \((-H,Q^{-1})\), where
\[
 \begin{split}
 H&=(f(x)+f(V)-f(A)-f(y))
 \left(1+\frac{A-x}{x+V-y-A}+\frac{W-u}{u+B-v-W}\right),\\
 Q&=\theta\big((x,y),(A,V)\big)\theta\big((B,W),(v,u)\big).
 \end{split}                                                  \tag{3}
\]
These are literal ordered phases. In particular neither a row gauge nor the physical opposite direction is omitted. The proof works with these original rational expressions reduced at \(q\) and hence with the single switched \(q\)-label, not with two post-hoc characters.

Put
\[
 a=x-V,\quad b=B-u,\quad S=x+V,\quad T=u+B.
\]
Distinct signed raw roots give \(a,b,S,T\ne0\). The exceptional outer masks are
\[
 a\pm b=0,\qquad S\pm T=0,\qquad T=5S,\qquad S=5T,\qquad
 \prod_{\rho^3=-1}
 \{a(\rho^2S+5\rho T)+b(5\rho S+T)\}=0.                         \tag{4}
\]
The last product is a fixed integral polynomial, nonzero by \(x=1,u=V=B=0\). These masks really are proper on the unrestricted mixed-four-root outer space.

## 2. Infinity audit of the label fibres

If \((H,Q)=(H_*,Q_*)\) with \(Q_*\ne0\) contained a common live curve, examine a pole on its completed normalization. As soon as \(A\) and \(y\) diverge, (2) gives
\[
 W=\rho A+O(A^{-1}),\quad v=\sigma y+O(y^{-1}),\quad
 \rho^3=\sigma^3=-1 .
\]
A pole of just one of \(A,y\), or different pole orders, makes the bracket in \(H\) tend to \(-1\) or \(1\) according as \(A\) or \(y\) dominates, while the active edge level has a cubic pole. Thus \(y/A\to\lambda\ne0\) and put \(\eta=\sigma/\rho,\ \lambda'=\eta\lambda\).

### Both nonparallel: \(\lambda,\lambda'\ne-1\)

The limits of the two literal phase factors are \(\lambda^{-3},(\lambda')^3\), so \(Q_*=1\). Their relative first expansion is
\[
 Q=1+\frac{(1-1/\lambda)a+(1/\lambda'-1)b/\rho}{A}
       +o(A^{-1}).                                           \tag{5}
\]
For clarity, one direct local expansion with \(y=\lambda A+\beta\) and bounded \(\beta\) is
\[
 \theta((x,y),(A,V))
 =\lambda^{-3}\left(1+\frac{(\lambda-1)(x-V)-3\beta}{\lambda A}
      +O(A^{-2})\right).
\]
The second literal factor uses base \(v\) and slope \(W/v\); the offset terms cancel. Formula (5) does not require a bounded offset: instead expand the two quotients uniformly at their exact running slopes \(y/A\) and \(W/v\) in neighborhoods of the limiting units, neither equal to \(-1\); the product of the leading slope factors is \(1+O(A^{-2})\) by (2).

If \(\lambda^3\ne-1\), finite \(H\) forces its bracket's leading limit to vanish, i.e. \(1-1/(1+\lambda)-1/(1+\lambda')=0\), so \(\lambda'=1/\lambda\) and \(\lambda^3=1\). For \(\lambda\ne1\), (5) would force \(b=-\rho a/\lambda\), hence \(b=a\) in \(\mathbb F_q\) by injectivity of cubing. If \(\lambda^3=-1\), both nonparallel slopes are in the negative primitive pair. They are equal or reciprocal; (5) forces \(b=\rho a\) or \(b=-\rho a/\lambda\), respectively. Both give \(b=-a\) by cubing. These cases are excluded by (4).

The remaining slope-one case has \(\lambda=\lambda'=1,\ \sigma=\rho\). The leading active level is \(-2A^3\); bounded \(H\) first forces \(y-A=O(1)\) and then the additive bracket's first coefficient yields
\[
 y-A\to\beta_0=-(a-b/\rho)/2 .
\]
The needed next quotient coefficient is exact:
\[
 \theta((x,y),(A,V))
       =(A/y)^3\left(1+\frac{(y-A)(x-V)}{A^2}+O(A^{-3})\right)
       \quad(y-A=O(1)).
\]
The same calculation on the second port gives the term \(-\beta_0 b/\rho\). The product of the two base slope factors is \(1+O(A^{-3})\), since \(v=\rho y+c/y+O(y^{-2})\), \(W=\rho A+c/A+O(A^{-2})\) have the **same** \(c\) (depending only on \(\rho,\kappa\), not on the constants in (2)). So the second coefficient of \(Q\) is \(-\tfrac12(a-b/\rho)^2\), not zero off (4). This rules out \(Q=1\) identically.

### Exactly one parallel slope

If \(\lambda=-1\), the first term of the \(H\) bracket has a pole of size \(A/(S-(y+A))\), dominating the bounded other term. Finite \(H\) forces the active level to tend to zero, hence \(y+A=O(A^{-2})\). Directly in this parallel chart the first phase is
\[
  -\left(1-\frac{x-V}{A}+O(A^{-2})\right),
\]
rather than a specialization of the generic nonparallel coefficient. The other slope is a negative primitive; the product tends to \(1\) and its first coefficient is \(-a+\eta b/\rho\). Its vanishing gives \(b=-a\) by cubing. For \(\lambda'=-1\) the same calculation on the reversed literal second port gives first coefficient \(-\eta^2 a+b/\rho\), again excluded.

### Both parallel slopes

Here \(\lambda=\lambda'=-1,\sigma=\rho\). Set \(\beta=y+A\). If \(\beta\) diverges sublinearly, the bracket is asymptotic to \(-2A/\beta\) and the active edge level has size \(A^2\beta\), so \(H\) has a pole. Thus \(\beta\) has finite limit. An approach to a graph denominator pole \(S-\beta=0\) or \(T-\rho\beta=0\) is impossible: by (4) they do not coincide, the individual term would dominate, and for the nonzero pole value the active level has order two. If \(\beta\to0\), \(1/S+\rho/T\ne0\) off (4), so finite \(H\) again forces \(\beta=O(A^{-2})\); the first coefficient of \(Q\) is \(-a+b/\rho\), excluded.

Finally, for a finite nonzero \(\beta_0\), bounded \(H\) forces
\(\beta_0=(S+T/\rho)/2\). The leading parallel phase for the first port is \(-1\) provided \(2S+\beta_0\ne0\); if \(2S+\beta_0=0\) it gives \(T=-5\rho S\), hence \(T=5S\) over the old residue field. The second likewise has its first pivot nonzero, excluding \(S=5T\). One direct expansion of the first quotient then gives its relative \(A^{-1}\) coefficient
\[
 3\beta_0-a+\frac{3a\beta_0}{2S+\beta_0}.
\]
The second uses offset \(\rho\beta_0\) and base \(v\sim-\rho A\). Setting \(s=S,\ t'=T/\rho\), their product \(Q\) tends to \(1\) with relative coefficient
\[
 2(t'-s)\left[\frac{a}{5s+t'}+\frac{b/\rho}{s+5t'}\right].
\]
Its nonzero linear prefactor follows from (4). Vanishing of the bracket is exactly the corresponding \(\rho\) factor of the last mask in (4). Again there is a contradiction.

All infinity possibilities are now excluded, including \(H_*=0\) and \(Q_*=1\). In the four unknown coordinates the two plane equations (2) have degree 3 each, the cleared \(H\) equation degree at most 5 and the literal product-quotient equation degree at most 14 (each direct quotient numerator and denominator have degree at most 7 here). The isolated-intersection bound is therefore
\[
 \boxed{3\cdot3\cdot5\cdot14=630}.
\]
The statement is a residue fibre theorem. On the actual globally raw-residue-clean \(B_q\) it counts true inner vertices without a lift loss.

## 3. Actual price on the marked source and the anchor norm it supplies

Each polynomial cut in (4) has \(O(q^3)=O(n^3)\) possible actual outer quadruples in the one fixed \(B_q\) support. For one such fixed outer, (2) gives at most \(O(n)\) choices of one unknown actual pair by global cubic-score injectivity. Its **exact** integer score fixes the complementary unknown score by (1), with at most \(D_0=M^{o(1)}\) real possibilities. Hence the exceptional outer cuts cost \(n^{5+o(1)}\) across the \(q\) bank. Old \(p\)'s attach only \(M^{o(1)}\) ways to each such actual atom because \(p\mid t\ne0\). The true q-native chart failures are separately paid as in the existing switched-prime note. Simultaneously compatible ordered \(p/q\) root roles may be frozen at their honest constant probability before the original positive extraction; no arbitrary role reassignment is needed here.

Given one fixed physical outer \(U=(U_r,V_s)\), denote by \(I=(V_r,U_s)\) the actual inner choices obeying (1). There are at most \(D_0n^2\), and each physical pair \((U,I)\) attaches only \(M^{o(1)}\) choices of \((p,q)\) through its two literal nonzero levels. Grouping arbitrary complex original coefficients into the already-labelled \(q\) blocks gives
\[
 \sum_{q,\ell}\left|\sum_{p,I:\,\ell_q(U,I)=\ell}c_{p,q}(U,I)\right|^2
 \ll M^{o(1)}\sum_{p,q,I}|c_{p,q}(U,I)|^2,\qquad
 \ell_q=(H_{\rm rc,q},Q_q).                                    \tag{6}
\]
The original row factor and the normalized outer \(\ell^2\) mass may be kept literally in \(c\) and in a direct sum over \(U\), respectively. With counting-size coefficients \(c\), this is \(n^{2+o(1)}\) per outer (inside the same conventions as B09 checkpoint 11). If the operator retains the physical product quotient but does not retain an additive voltage at all, forgetting \(H\) increases the fibre by at most \(q\), giving \(n^{3+o(1)}\) for the corresponding genuinely signed class-square. No new \(\xi\) average is necessary just to use this last estimate. Refined keys such as a genuinely retained B09 \((\lambda_+,\mu_+,\lambda_-,\mu_-)\) determine the same quotient and only split these cells.

The scopes in the two B09 checkpoints are essential. Equation (6) is an upper on an already-labelled **signed class-square**. It cannot replace the **positive atomwise endpoint energies** after checkpoint 12's lossless phase-slice resummation. The source and target of the monomial phase permutation can be tagged with the physically fixed outer on each actual atom, but this is not a proof that summing the tagged inner coefficients is isometric on the original positive Bessel endpoint. A positive outer amplitude repeated across independent inner classes can incur their cardinality in its norm. A valid scalar closure still needs an actual early signed projection, a genuine rank restriction on the phase dependence, or another arithmetic inequality. No final theorem is claimed.


[Direct finite residue regression](../experiments/check_support_b09_mixed_outer_phase_fibres.js): 273481 live target comparisons with the actual two mixed outer anchors and distinct source-fixed planes, 3542 graph-zero cases, observed maximum 7. [Independent finite Laurent regression](../experiments/check_support_b09_mixed_outer_phase_jets.js): solve the two actual cubic score constraints by formal coefficient recursion; compute the two direct ordered quotient products and compare the first or second true Laurent coefficient in all four limiting regimes. All 6678 branches tested across five fields and both pure/non-pure cubics passed; this includes actual parallel pivots and mixed orientations, not just substitution of a generic rational slope into a parallel case.


### Reverse anchor

On the actual \(q\)-native pair, exchanging the two whole switched records replaces the outer \((U_r,V_s)\) by \((V_r,U_s)\), the former inner. Its literal \(Q_q\) is unchanged because the two native exact \(h\)'s are equal and \(q\mid h\) (the whole-record row multiplier is one). The literal recut voltage is also unchanged: reversing each port adds its active level and the two given active levels are opposite. Thus, after applying the same priced outer masks at both ends, the physically labelled anti-diagonal matrix has row **and** column degree at most 630 per \(q\)-label. This strengthens deterministic vector tests on that matrix; neither operator-supremum interchange nor a positive-to-signed B09 lower is asserted.
