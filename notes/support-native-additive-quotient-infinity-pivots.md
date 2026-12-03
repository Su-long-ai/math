# Additive literal quotient: infinity readback with arbitrary source scores

This is an addendum to the [fixed-score multiplicative quotient and two additive gauges](support-actual-b09-quotient-fixed-score-curves.md). It uses a different frequency, namely a nonzero **additive test of the literal quotient itself**. The source score need not be fixed. This is not the positive-to-signed reduction, and is not equivalent to replacing a Mellin test by an additive one in the old formula.

Use the same actual \(e=x-y,\ s=(x+y)/2,\ G=f(x)-f(y)\ne0,\ D=f(a)-f(b)\ne0,\ r=a-b\), and physical functions
\[
 \theta=\frac{e}{G}\,(f(a)-f(x))
       \frac{D/r-(G/e^2)r}{B},\quad
 B=(a-x)R(b,y)-(b-y)R(a,x),\quad
 Z_1=\frac{(G-D)r}{e-r},\quad Z_2=\frac{(G-D)(a-x)}{e-r},
\]
where \(R(X,Y)=X^2+XY+Y^2+\kappa\). The same statement holds in the alternative literal chart using \(f(b)-f(y)\) in the numerator. An arbitrary score- or root-dependent multiplicative *change of the actual quotient* is not an allowable additive gauge.

**Claim.** Let the source consist of any \(L\) distinct actual ordered residue pairs, not necessarily on one score curve. Each may choose its own additive coefficients \(\lambda_i\ne0,\xi_i,\eta_i\) and Mellin character \(\rho_i\). Fix only the nonzero target score \(D\). The operator on the target curve with entry
\[
 \rho_i(\theta_i)\psi(\lambda_i\theta_i+\xi_iZ_{1,i}+\eta_iZ_{2,i})
\]
has norm \(O((p+L\sqrt p)^{1/2})\) for \(p>3\), on the usual live chart. A mixed comparison with one \(\lambda_i=0\) and the other nonzero is also bounded by \(O(\sqrt p)\); the claim does not control the submatrix of two zero-frequency source rows with changing source scores. Bounded-degree live masks can remove boundedly many points of each true row (or remove the entire row), not impose arbitrary edge-dependent deletions in the complete estimate.

Indeed the geometrically integral target cubic's normalization is smooth at its three infinity points \(b/a=\zeta\), \(\zeta^3=1\); \(a\) has a simple pole at each. At \(\zeta\ne1\),
\[
 \theta_i=\frac{a}{\zeta e_i}+O(1),\qquad Z_{1,i},Z_{2,i}=O(1).
\]
In this expansion \(r=(1-\zeta)a+O(a^{-1})\) and the leading coefficient of \(B\) is \(\zeta^2-\zeta\) in degree three. At \(\zeta=1\), \(D/r=3a^2+\kappa+O(a^{-1})\), and substitution gives
\[
 B=-2e_i a^2-2e_i s_i a+O(1),\quad
 (f(a)-f(x_i))(D/r-(G_i/e_i^2)r)=3a^5+O(a^3),
\]
\[
 \theta_i=-\frac{3}{2G_i}a^3+\frac{3s_i}{2G_i}a^2+O(a),
 \qquad Z_{1,i}=O(a^{-2}),\quad Z_{2,i}=O(a).
\]
The other literal vertical numerator has the same leading coefficients.

If two rows' combined additive functions have no nonzero pole of these displayed orders, their tuples \((\lambda_i/e_i,\lambda_i/G_i,\lambda_i s_i/G_i)\) coincide. This recovers \(s_i\) and \(G_i/e_i\) and hence \(e_i^2\), from \(G_i/e_i=3s_i^2+e_i^2/4+\kappa\). Thus at most two actual source pairs can share the exceptional tuple, even with changing \(G_i,\lambda_i\). Otherwise the additive difference has a pole of order one, two, or three, not divisible by \(p\). It produces nontrivial wild Artin--Schreier inertia, which any tame Mellin factor cannot cancel. Mixed-character Weil on the fixed-degree target curve gives \(O(\sqrt p)\) for that complete row comparison with bounded conductor; the bounded exceptional comparisons cost \(O(p)\) each. Gram row sums give the stated norm.

Consequently for a supplied union of \(J\) genuine target score rows, concatenation costs \(\sqrt J\), not \(J\), in the complete \(L^2\) estimate. Original weighted submatrices are obtained by compression, multiplying the bilinear bound by \(\sqrt{B_SB_TW_SW_T}\) for actual per-residue weight caps \(B_S,B_T\) and side masses \(W_S,W_T\). For example there is a power saving on \(L\asymp p\) actual source pairs and \(\asymp p\) actual target entries in one genuine target-score row, even when all source scores move. There is no such conclusion here when the actual target weight is dispersed across many thin score rows without a thickness budget. A nonzero additive coefficient of the literal quotient is required, rather than a nonprincipal Mellin frequency alone on moving sources.

[Exact Laurent replay](../experiments/verify_support_native_quotient_infinity_pivots.js) checks 3,528 formal jets and 137,928 actual oriented-source/frequency labels over small split fields; the maximum pivot-fibre multiplicity is two.
