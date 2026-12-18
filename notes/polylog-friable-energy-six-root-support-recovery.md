# Recover intersecting actual support factors in the unmarked six-root count

18 December 2026 UTC. **Unconditional payments for specified shapes of six actual smooth roots. The general long return is open.**

Use the true full stock \(A\subset[1,T]\) at a cutoff \(y\le C(\log T)^{3/2}\), and the actual equation
\[
                         n_1+n_2+n_3=n_4+n_5+n_6 .
\]
Here \(N=|A|\le T^{1/3+o(1)}\) and the near-critical \(E(A)\le T^{3/4+o(1)}\) is available from the [same-height calibration](polylog-friable-energy-critical-cutoff-angular-layer.md). One can impose the genuine long gaps and rich rows defining the return count; the estimates below only enlarge the allowed set. They count **all** true endpoint witnesses, not one representative per gap.

## Eliminate actual zero subsums first

If a proper nonempty signed subset of roots sums to zero, it or its complement has size two or three. A size-two zero subsum costs \(N\) and leaves the literal four-root energy. A size-three zero subsum is an additive triple; the number of these is \(\sum_{c\in A}r_{A+A}(c)\le (NE(A))^{1/2}\). Its complementary triple has the same bound. Thus all degenerate six words cost \(O(NE(A))\le T^{13/12+o(1)}\), with a fixed number of slot choices. Below, **no** proper nonempty actual signed subsum vanishes.

## One or two actual support factors

Suppose a genuine factor \(g_S\) occurs exactly in the slots \(S\subseteq[6]\) of a multiplicative decomposition, with \(S\) nonempty and proper. After the other factors are fixed, the equation is linear in \(g_S\); its coefficient is the actual signed sum on \(S\), divided by \(g_S\), and is nonzero.

For two distinct such factors \(x=g_S,y=g_{S'}\) with nonempty intersection, fixing the other factors leaves
\[
 A_0xy+B_0x+C_0y+D_0=0,\qquad
 (A_0x+C_0)(A_0y+B_0)=B_0C_0-A_0D_0 .
\]
The signed sum on the actual slots \(S\cap S'\) is \(xyA_0\), hence \(A_0\ne0\). If the right side vanishes, then one of the two factors vanishes, giving zero signed subsum on the actual proper slot set \(S'\) or \(S\). This is excluded, even for nested supports. Hence the nonzero right side has polynomial size (the fixed cofactor at each slot is at most \(T\) on any feasible word). Its signed divisors determine \(x,y\) up to \(T^{o(1)}\) possibilities. No coprimality between the other factors is required.

This uses the identity from the [fixed-mark triple](polylog-friable-energy-marked-triple-factor-recovery.md), but not that receiver's three fixed mark labels or its limit to variables in at most two slots meeting at one slot. The stronger nondegeneracy here justifies arbitrary intersecting proper supports. For each of the decompositions below put \(\gamma_S=\log_T g_S\), and let \(\Gamma\) be the largest exponent sum recovered by either of the preceding operations (zero if no label with positive exponent is recovered).

## Two actual shape bounds

**Valuation-level decomposition.** For each prime \(p\) and each level \(1\le j\le\max_i v_p(n_i)\), put one \(p\) into the factor whose support is the set of slots with valuation at least \(j\). Thus \(n_i=\prod_{S\ni i}g_S\), the factor product is the actual LCM, of height \(T^\ell\), and \(\sum_S |S|\gamma_S\le6\). Each remaining smooth factor costs its height to the \(1/3\) power, up to subpower factors. After recovery the count in one shape is
\[
                         T^{(\ell-\Gamma)/3+o(1)}.
\]
Writing \(X=\sum_i\gamma_{\{i\}}\), \(Y=\sum_{i<j}\gamma_{\{i,j\}}\), the 30 singleton–double-slot incidences give \(5X+2Y\le30\Gamma\). Also
\[
 4\ell-9\le\sum_S(4-\tfrac32|S|)\gamma_S
           \le \tfrac52 X+Y\le15\Gamma .
\]
In particular every \(\ell<4.05\) with fixed slack pays the \(1.19\) target. The shape formula can pay further than this uniform cutoff. For example, as a size profile (not an existence claim), give two complementary three-slot factors height exponent \(.35\) each, all six single-slot factors \(29/60\) each, and all fifteen double-slot factors \(1/30\) each. Each root then has total exponent \(1\) and \(\ell=4.1\). The single-/double-slot recovery alone omits at most \(31/60\) and gives exponent \(1.19444\ldots\). Recovering a three-slot factor and one of its single-slot factors instead omits \(5/6\), giving \(1.08888\ldots\).

**Powerful part and squarefree residual.** Alternatively take \(P_i\) to be the product of the complete prime powers of exponent at least two in the \(i\)-th root, and define \(g_S\) from the support of a prime among the six remaining squarefree parts. The root identity now has the additional factors \(P_i\), all fixed during recovery. A prime can occur in a residual label and in another slot's \(P_i\); allowing this does not affect the identity or the counting upper bound. Write \(\delta_i=\log_T P_i\). A smooth squarefull menu of height \(T^{\delta_i}\) has size at most \(T^{\delta_i/6+o(1)}\), since its integers can be written \(a^2b^3\) with smooth \(a,b\) and squarefree \(b\) (or by a Rankin exponent just above \(1/6\)). Hence the shape bound is
\[
                   T^{\sum_i\delta_i/6+\sum_S\gamma_S/3-\Gamma/3+o(1)} .
\]
Let \(p_{\mathrm{priv}}=\sum_{|S|=1}\gamma_S\), the mass of primes in just one of the six **squarefree residuals**, not necessarily absent from the other original powerful parts. Since \(\sum_i\delta_i+\sum_S|S|\gamma_S\le6\), the exponent before recovery is at most \(1+p_{\mathrm{priv}}/6\). A heaviest single-slot label gives \(\Gamma\ge p_{\mathrm{priv}}/6\), so the resulting count is \(\le T^{1+p_{\mathrm{priv}}/9+o(1)}\). This pays \(p_{\mathrm{priv}}<1.71\) with fixed slack.

All shapes can be taken as dyadic height boxes for the finitely many actual factors, including unit factors. The number of boxes, and the errors from replacing true exponents by box endpoints, are subpower; this is not enumeration of assignments of individual primes. The two bounds can be applied separately. Neither the angular source nor the actual long return is known to force these paid shapes.
