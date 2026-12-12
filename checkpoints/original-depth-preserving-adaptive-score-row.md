# Additional modular score rows retain a true fraction of their primitive depth

**A conditional receiver, not new supply or a proof of the unrestricted scalar bound.** The [four-source-adaptive row argument](original-four-source-adaptive-linear-row.md) safely reduced every extra row to its first nontrivial prime digit. The same proof can retain deeper digits by grouping coefficient directions, with no assumption that the offset or the fourth coefficient is constant on a group. In particular an actual deep test must have that depth *after* removing the common \(p\)-power of its coefficient differences.

Use the same fixed cubic \(f\), true positive raw \(A\subset[1,M]\), \(n,F,T,T_4\), and actual \(r_j\) notation as there; in particular \(r_2\ll L\) for sums and \(O(L)\) for nonzero differences, \(r_3\ll Ln\), \(r_4\ll Ln^2\), where \(L\ll_{f,\epsilon}M^\epsilon\). For a fixed prime \(p\), put
\[
       \rho_j=n^{-1}\max_{r\bmod p^j}|\{x\in A:f(x)\equiv r\bmod p^j\}|;
       \qquad j\ge1.
\]
After each whole true source quadruple, choose any one extra affine row on the four *actual target scores*, with exact congruence at least \(p^H\) in primitive depth. This means that after subtracting a common coefficient times the actual total and dividing by the maximal common \(p\)-power of the remaining coefficients, the surviving test has modulus \(p^h\) with \(h\ge H\), and its coefficients are not all congruent modulo \(p\). Empty offsets can be omitted. Reduce to \(p^H\), which only enlarges the passing set.

For integers \(1\le e\le K\le H\), the count \(N\) of true passing octets obeys
\[
 \boxed{\quad N\ll L n^6\left(
        \rho_e+\sqrt{\rho_{H-K+1}}+
             (\rho_{K-e+1}T/n^6)^{1/4}\right).\quad}                 \tag{1}
\]
Taking \(d=\lceil H/3\rceil,\ e=d,\ K=2d-1\) gives the original receiver with \(\rho=\rho_d\) in place of \(\rho_1\). This is valid for *all* primitive coefficient patterns, not just four separate slopes modulo \(p\). If at least three of the four coefficients have distinct residues modulo \(p\) on the stock in question, normalize on such a triple; omit the repeated case and take \(e=1\), \(K\) near \((H+1)/2\), retaining \(\lceil H/2\rceil\) digits. Allowing \(J\) tests per source costs at most \(J\) by a maximum or union, just as before.

## 1. Repeated coefficients at chosen depth

At each actual integer total \(z\), take the test that accepts the most true targets of that total. This does not cost the number of sources or the number of distinct test values. If two weights coincide modulo \(p^e\), subtract their common coefficient times \(z\) and reduce to that modulus. There are at most two remaining nonzero coefficient slots, and at least one coefficient is a \(p\)-unit due to initial primitiveness. After fixing the other exceptional slot (or an arbitrary other slot if only one remains), the unit slot's original score is determined modulo \(p^e\), with at most \(n\rho_e\) choices. There are at most \(L\) actual integer completions, by the two-score sum bound at the unchanged total \(z\). This costs \(Ln^6\rho_e\) on the whole branch.

On the other totals, all coefficient pairs differ modulo \(p^e\). Since primitiveness gives a pair with unit difference, permute the target slots to normalize those two coefficients to \(0,1\) after subtracting and dividing by a unit. A permutation preserves the exact target counts at any \(z\). The row becomes
\[
              S(y_2)+\alpha_z S(y_3)+\beta_z S(y_4)
                             \equiv b_z\bmod p^H,\qquad S(x)=f(x).
\]
Both \(v_p(\alpha_z)\) and \(v_p(\alpha_z-1)\) are at most \(e-1\). Put the totals in groups given by \(\alpha_z\bmod p^K\).

## 2. Far groups see their first differing digit without losing the integer total

Set \(\mu_z=r_4(z)/n^4\), and for a subfamily \(\mathcal D\) of the non-repeated branch write \(u=n^{-2}\sum_{z\in\mathcal D}\mu_z g_z\), with \(g_z\) the true passing target count at \(z\). Weight each ordered bottom triple by the total \(\mu_z\) over its fourth-root completions. Their weights sum to \(n^2u\), so their squared sum is at least \(n u^2\). For equal completed totals the contribution is at most \(L\), by the at-most-three multiplicity of one score and the usual bound on \(\mu_z\). For two different integer totals \(z,z'\), the two actual fourth roots \((w,w')\) satisfy \(S(w)-S(w')=z-z'\ne0\), hence there are at most \(L\) such pairs. The first three roots have a fixed actual integer sum.

If the totals lie in different groups, subtract the two actual congruences on their common triple. The coefficient \(\alpha_z-\alpha_{z'}\) has capped valuation at most \(K-1\). Either the resulting congruence is inconsistent, or \(S(y_3)\) is determined modulo at least \(p^{H-K+1}\). Thus there are at most \(L n\rho_{H-K+1}\) possible common triples after the two real fourth roots; for same-group comparisons use \(Ln\). With \(\nu_g=\sum_{z\in\mathcal D\cap g}\mu_z\), this proves
\[
                        u^2\ll L\bigl(\rho_{H-K+1}+\sum_g\nu_g^2\bigr).       \tag{2}
\]
The exact integer nonzero difference \(z-z'\), not its modular image, was needed for the two-root count.

## 3. A common early direction still permits an arbitrary fourth coefficient

In each group, reduce the row to \(p^K\); the coefficient \(\alpha\) is now common and both slopes \(\alpha,\alpha-1\) have valuation at most \(e-1\). Define \(R_\alpha(\sigma)\) by taking the largest number of actual triples of exact sum \(\sigma\) with a fixed score row \(S(y_2)+\alpha S(y_3)\bmod p^K\), its right side optimized separately for every \(\sigma\). Dropping the maximum to the square-sum over right sides, orthogonality and Cauchy give
\[
 \|R_\alpha\|_2^2
   \le\mathbb E_{v\bmod p^K,\,t\in\mathbb T}
       |F(t)F(t+v/p^K)F(t+\alpha v/p^K)|^2
   \le Ln^4 \rho_{K-e+1}.
\]
In the last estimate the two Cauchy factors translate \(t\) so that the averaging slopes are \(\alpha\) and \(\alpha-1\), respectively. A slope of valuation \(j\) traverses the genuine reduced grid of modulus \(p^{K-j}\) with uniform multiplicity. Each such mean square at a fixed real angle is the sum of squared true score-class phase sums, at most \(n^2\rho_{K-j}\le n^2\rho_{K-e+1}\). The remaining fourth norm is bounded by \(T_4\ll Ln^2\). This calculation keeps the effective reduced modulus, not the nominal \(p^K\), when the slope is a nonunit.

For one group \(g\), the total passing mass is therefore at most \(Ln^3\sqrt{\rho_{K-e+1}T_g}\), \(T_g=\sum_{z\in g}r_4(z)^2\), using the same exact fourth-root convolution since \(b_z,\beta_z\) are allowed to vary with \(z\). Groups of mass less than \(\tau\) cost \(Ln^6\sqrt{\rho_{H-K+1}+\tau}\) by (2). There are at most \(1/\tau\) others, with total cost \(\le Ln^3\sqrt{\rho_{K-e+1}T/\tau}\). Optimize with \(\tau=\sqrt{\rho_{K-e+1}T/n^6}\), the trivial bound handling \(\tau>1\). This proves (1).

## 4. Near-full precision if the normalized true rational slopes have bounded height

Suppose the chosen unit normalization gives \(\alpha_z\bmod p^H\) as the reduction of a rational \(a_z/b_z'\), in lowest terms, with \(p\nmid b_z'\) and both numerator and denominator bounded by \(B\ge1\). There is no such restriction on \(\beta_z\) or the row offset. Set \(V=\lceil\log_p(2B^2)\rceil\), and assume \(H>V\).

If \(\alpha_z\) is precisely \(0\) or \(1\) as a rational, two coefficients coincide at the **full original** \(p^H\) depth; the repeated bound uses \(\rho_H\). Otherwise group by the actual rational value. Distinct rationals of this height have a nonzero cross-product numerator of magnitude at most \(2B^2\), hence the valuation in (2) is at most \(V\). On each same-rational group one may use the entire \(p^H\) modulus in §3, and the two averaging slopes have valuation at most \(V\). Both places thus use \(\rho_{H-V}\). The resulting receiver is
\[
                N\ll L n^6\left(\sqrt{\rho_{H-V}}
                       +(\rho_{H-V}T/n^6)^{1/4}\right).                    \tag{3}
\]
If the slopes are specified from the original source, maximizing over allowed tests at an exact total is still legitimate because it selects a row retaining the same rational height condition. Alternatively for known source-dependent slope records one can keep the per-source weights; the same integer diagonal cost is controlled after grouping all equal totals and \(\sum_g\sum_z r_{4,g}(z)^2\le T\).

**Boundary.** For \(p\asymp n\) the one-digit score class cap may already be \(n^{-1+o(1)}\), so deeper precision need not change the power. The new depth is most relevant on smaller native primes or with genuinely exceptional coarse classes. No step supplies the extra row on a fixed proportion of the original source-anchored stock, and a row whose coefficient differences are all divisible by a huge common power cannot have that lost precision restored. The cases \(p^H\) large with weights represented by dense unrelated residues are covered by (1), not automatically by the bounded rational direction improvement (3).
