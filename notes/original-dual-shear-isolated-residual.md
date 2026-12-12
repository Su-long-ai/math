# Two opposite degree shears pay a genuinely large isolated residual

**PROVED absolute receiver; unrestricted scalar eighth moment OPEN.** This is a continuation of [the common short-direction alternative](https://github.com/Su-long-ai/math/blob/5d05a1b82a9f28bb600103d081b4d3c09ffcc9d9/checkpoints/original-greedy-cubic-labels-and-true-spectrum-jumps.md). Work with genuine integer rows \((h,\ell)\), with \(h\) distinct, in a fixed raw bin translated to \(0\le h\le R\le M\). Let \(Q_2\) be any fixed real quadratic, and suppose
\[
 |\ell-Q_2(h)|\le M^{-\eta},\qquad
 P(h,\ell)\equiv0\pmod d,
 \qquad
 P(h,\ell)=A h^3+P_2(h)+B\ell ,
\]
where \(A\ne0\), \(A,B,d\) and the coefficients of \(P_2\) are integers (\(d>0\)), \(\deg P_2\le2\), and \(\eta>0\) is fixed. Put \(d_*=d/\gcd(d,A)\). If
\[
                          d_*\ge R^3 M^\kappa
\]
for fixed \(\kappa>0\), the number of actual rows in the bin is \(O_{\eta,\kappa}(1)\), **without** any algebraic curve, normalization, or genus restriction. If merely \(d_*\ge 2R^3\), the same argument gives \(O_\eta((1+\log M)^2)\) actual rows. These bounds need a genuinely small real error and the genuine stated congruence on the same rows, not on separate marginal samples.

## Exploiting the open interval of weights

Order \(h^a\ell^b\) by the weight \(a+\tfrac52 b\), with any monomial-order tie-break. On \(s\) chosen distinct raw rows greedily select an independent set of \(s\) evaluation columns (it exists by the \(h\)-Vandermonde). The determinant \(D\) is a nonzero integer. Any strictly lower-weight monomial than a retained column is spanned by earlier retained columns. There are two different such changes of basis:

* The real shear \(\ell\mapsto\ell-Q_2(h)\) strictly decreases weight in every new term. The unchanged determinant is thus bounded by \(s!R^{\sum a_i}M^{-\eta\sum b_i}\).
* Write \(a_i=3k_i+r_i,\ 0\le r_i\le2\). Replace \(h^{a_i}\ell^{b_i}\) by \(h^{r_i}(P(h,\ell)/A)^{k_i}\ell^{b_i}\). Every correction has lower weight because \(P-Ah^3\) has weight at most \(5/2<3\). The determinant is again unchanged. Upon multiplying the \(i\)-th transformed column by \(A^{k_i}\) its entries are integers divisible by \(d^{k_i}\) on these **same** rows. Thus \(d_*^{\sum k_i}\mid D\), prime by prime. This correctly retains all but a fixed factor when \(A=q'a_3\), \(q'\) a unit modulo the residual and \(a_3\) the fixed cubic coefficient, including prime powers dividing \(a_3\).

These operations are used separately on the *one* original nonzero determinant; they are not two independent divisibilities asserted to multiply. Comparing them,
\[
       1\le |D|/d_*^{\sum k_i}
       \le s! R^{2s}(R^3/d_*)^{\sum k_i} M^{-\eta\sum b_i}.           \tag{1}
\]
There are only \(O(L^2)\) distinct monomials with \(\lfloor a/3\rfloor+b\le L\). Taking sufficiently many fixed columns thus forces the right side below one for \(d_*/R^3\ge M^\kappa\). At \(d_*/R^3\ge2\) choose \(L\) a sufficiently large constant times \(1+\log M\), and \(s=O(L^2)\) so at least half the columns have \(\lfloor a/3\rfloor+b>L\). Indeed \(s!\le M^{o(s)}\). This proves the stated polylogarithmic variant as \(M\to\infty\), with bounded \(M\) harmless.

## Application to the original rank-two box and a critical improvement

Retain a primitive pair of integral strides \(b,c\) and a common short integer \((q,-p)\) with \(d_0=bq-cp\ne0\). Let \(g=\gcd(q,c)>0\), \((q',c',d')=(q,c,d_0)/g\) and \(\ell=p u+q v\) on the genuine rows. Then \((q',d')=1\), and \(q'(f(x)-a)-c'\ell=d'u\) with \(u,\ell\) integers. The cubic Taylor expansion gives
\[
 |\ell-Q_2(h)|\ll_f \frac{|q|R^3+|d_0|U}{|c|}
\]
in each raw bin, where \(Q_2\) can vary with that bin. Apply the preceding result with \(d=|d'|\), \(A=q'\operatorname{lc}(f)\), and \(d_*\asymp_f |d'|\). For \(M\asymp m^2\), \(W=UV\le m^{3-\delta}\) and \(|c|V\ge|b|U\) after reordering, and actual raw score span \(\gg M^3\) forcing \(|c|/U\gg m^{3+\delta}\), suppose the isolated direction is available from the common-direction lemma at \(R_0=m^{1+\delta/4}\). Thus \(|q|\le M^\epsilon U\), \(|d_0|\le M^\epsilon R_0^3\) with arbitrarily small fixed \(\epsilon\). These bounds give the same real error \(\ll m^{-\delta/4+2\epsilon}\) in **every** shorter bin. If \(|d'|\ge m^{3+\gamma}\) for any fixed \(\gamma>0\), choose \(R=m^{1+\rho}\) with \(0<\rho<\min(\gamma/3,\delta/4,1)\). There is fixed power slack in both requirements. The entire box contains \(O(M/R)=O(m^{1-\rho})\) original roots. Hence any counterexample with this occupied box, an isolated short direction and near-linear root count must have \(|d'|\le m^{3+o(1)}\). Nothing here excludes every such boundary-sized residual. The [rational local curve bound](original-short-direction-rational-curve-price.md) remains useful in the complementary curve-structured bins where the ratio \(d'/R^3\) is small.

### What a surviving high-degree curve must look like near the boundary

There is a conditional local geometric refinement when \(|d'|\) is only just below \(R^3\). Suppose a fixed irreducible actual plane curve \(G(h,\ell)=0\) of degree at most \(D_0\) has been supplied (for example by [saturated Taylor minors](original-saturated-taylor-score-box-curve.md)), and let \(h^{a_0}\ell^{b_0}\) be its leading monomial in the above weighted order. The standard monomials not divisible by this leading monomial form a basis in the quotient by \(G\). Both shears above are still lower triangular in that quotient after its monomial division. For all basis monomials up to weight \(L\),
\[
 \sum_i a_i=\tfrac12 b_0L^2+O_{D_0}(L),\qquad
 \sum_i b_i=\tfrac{2a_0}{25}L^2+O_{D_0}(L).
\]
These are just the horizontal strip \(b<b_0\) and vertical strip \(a<a_0\), whose overlap has bounded size. If \(a_0>0\), \(R^3/d_*\le M^\zeta\), and \(\zeta\ll_{D_0}\eta\) (for example \(0\le\zeta<\eta/(10 D_0)\) suffices), the upper side of (1) fails for sufficiently large but fixed \(L\). Therefore all full evaluation minors vanish. A nonzero relation in the standard-monomial span does not lie in \((G)\), so Bézout bounds their simultaneous genuine rows by a constant depending on \(\eta,D_0\). A populated irreducible curve in this regime must consequently have a highest weighted monomial \(\ell^{b_0}\) with no \(h\)-factor. Its leading coefficient in \(\ell\) is constant, and substituting the genuine modular cubic graph in \(h\) has unique top term of degree \(3b_0\), with that leading coefficient times the \(b_0\)-th power of the graph's cubic coefficient. This does not assert that either coefficient is a unit at every residual prime (though the cubic coefficient is a unit at good residual primes), that bad reductions are absent, or that this curve is rational.

The occurrence of a genuine fixed-rank compact score box or of the stated raw occupied scale has not been deduced for arbitrary excess. In particular this does not resolve the originally requested arbitrary sparse \(n^5\) theorem.
