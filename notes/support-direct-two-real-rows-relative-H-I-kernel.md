# Two genuine upper rows: direct geometric bound for the relative unnormalized H′ and I kernel

**Scalar eighth moment open.** This result concerns the *same lower column* on two real upper rows at the *same exact nonzero* lag \(t\) and the *same* ordinary native \(p\mid t\). Apart from \(\mathcal L n^5\) ordered \((t,p,x_1,x_2)\) row pairs, every numerical forecast
\[
         H'_1(Y_*)-H'_2(Y_*)=d,\qquad
         I_1(Y_*)/I_2(Y_*)=\iota\in\mathbf F_p^\times
\]
has **\(O(n)\) actual lower columns**. Both forecasts can be arbitrary functions of the two full upper rows, actual \(t,p\) and the underlying palette, but they are held fixed as the lower quartet varies. They do not read the true first lower head \(A\). No small order/height or common phase assumption is needed.

In particular if arbitrary row and column numerical gauges are supplied for **both** original words, the number of genuine marked matches \(H'(x,Y_*)=\alpha_x+\beta_{Y_*}\), \(I(x,Y_*)=r_x c_{Y_*}\ne0\), is at most
\[
                    \mathcal L (n^5 E_8)^{1/2}.
\]
More generally suppose on the selected graph that for each pair of real upper rows all realized **paired** relative readings on common columns lie in a menu of at most \(m\ge1\) arbitrary pairs. Then the bound is multiplied by \(\sqrt m\). The previous [multiplicative-only gauge bound](https://github.com/Su-long-ai/math/blob/da0ab55fc90f973b6a244765c817db865f277165/notes/support-two-sided-native-I-gauge-and-row-pair-vocabulary.md) still applies when one knows nothing at all about the additive differences, and even allows its menus to read \(A\). These are numerical statements on a true finite stock, not a character-bias estimate or an unrestricted scalar closure.

## Genuine parameters and inexpensive bad row pairs

Use the literal formulas and domains at the [one-row raw receiver](https://github.com/Su-long-ai/math/blob/de3800d46d259d273ee464dd8f5a9d542304f071/notes/support-actual-native-single-word-incidence-and-literal-pair-price.md). For row \(r\) write \(B_r=b_r-a_r,\ u_r=v_r-y_r,\ j_r=a_r-y_r,\ k_r=b_r-v_r,\ g_r=f(b_r)-f(a_r),\ G_r=f(a_r)-f(y_r)\). At the same \(t,p\), \(g_r\equiv f(v_r)-f(y_r)\), \(G_r\equiv f(b_r)-f(v_r)\). For the lower quartet write \(D=Z-A,\ w=V-Y,\ J=Y-A,\ K=V-Z=J+w-D,\ P_A(X)=f(A+X)-f(A)\). All are modular readings in the next paragraph. Normalize \(f=X^3+\kappa X\), use \(p>3\) and native raw injectivity (or bounded lifts), and the ordinary \(B_r u_r j_r k_r G_r w K I_r\ne0\).
\[
\begin{split}
H_r&=(P_A(D)-g_r)
      \left(1-\frac{D}{D-B_r}-\frac{w}{w-u_r}\right),\\
I_r&= k_r K\, (P_A(J)+G_r)(J+j_r)(K+k_r)(JK-j_rk_r),\\
 f(A+J+w)-f(A+J)&=P_A(D).
\end{split}
\]
Use only the genuine locus where both rows have their finite readings. The optional previous \(T_r=P_A(D)-g_r=0\bmod p\) four-slot allowance is **per original edge**; remove the negligible set of such edges before the paired argument, rather than multiplying that allowance by the number of other rows. All common columns counted below lie on \(T_1T_2\ne0\). Signed cancellation/duplicate input exceptions in bounding bad **row pairs** are themselves eight-slot counts at most \(\mathcal L n^5\) as in the referenced solver.

Call an ordinary row pair good if
\[
 B_1\ne B_2,\quad u_1\ne u_2,\quad j_1\ne j_2,\quad
         B_1^3\ne u_1^3,\quad B_1^3\ne u_2^3\pmod p .
\]
The cross-row failures in this list have the opposite-four-slot price. For instance \(B_1^3-u_2^3\) is a nonzero polynomial in two actual raw roots of each row; exact zeros use \(O(n^3)\) such four-tuples, with \(\mathcal L n^2\) completions via the exact equal-lag relation. Otherwise the four integers give only \(\mathcal L\) possible primes, then one further free raw root and \(p\mid t\) determine its fourth row mate up to three physical residues, and the other two true roots solve a nonzero exact binary score. The linear cross-row checks have the identical price; binary zero/cancellation cases were covered separately.

For the *same*-row exceptional congruence \(B_1^3=u_1^3\), first fix \(a,b,y\) of that row. The congruence requires \(v=y+\zeta(b-a)\bmod p\) for some \(\zeta^3=1\) and the true upper lag gives \(f(v)-f(y)\equiv f(b)-f(a)\). Thus \(p\) divides the fixed integer
\[
   Q(a,b,y)=\prod_{\zeta^3=1}
     [f(y+\zeta(b-a))-f(y)-f(b)+f(a)].
\]
This symmetric product is a nonzero polynomial: each factor as a polynomial in \(y\) has leading coefficient \(3\zeta(b-a)\), generically nonzero. Exact vanishing gives \(O(n^2)\) triples and at most \(n\) actual \(v\)'s (then only divisor-many primes for the nonzero true lag). Otherwise there are divisor-many possible primes and at most three lifted \(v\)'s. The other row at fixed nonzero \(t\) costs \(\mathcal L n^2\). This proves the claimed absolute \(\mathcal L n^5\) bound for all bad ordered row pairs. No density estimate on a generic open subset of the raw product was assumed.

## The common relative fibre has dimension at most one

Fix a good pair and its definite finite-field forecasts \(d,\iota\). Work over the algebraic closure of the finite base field on the affine open domain; all equations have absolute bounded degrees after clearing denominators. Suppose there were a component of dimension at least two. At a fixed \(A,D\) in the true domain, the function \(H_1-H_2\) in \(w\) has two distinct true poles, at \(u_1,u_2\), with nonzero coefficients because \(T_1,T_2\ne0\). Consequently \(H_1-H_2=d\) permits at most two \(w\)'s. The lag equation with \(w\ne0\) is then a genuine quadratic in \(J\), leading coefficient \(3w\). Thus the projection to \((A,D)\) has finite fibres on this domain. A dimension-two component must dominate the \((A,D)\)-plane. In particular with \(A\) treated as transcendental and the coefficient field replaced by the algebraic closure of \(\overline{\mathbf F}_p(A)\), there is a curve component with \(D\) nonconstant.

On its projective normalization choose a place with **\(D=B_1\)**. Here \(T_r(B_1)=P_A(B_1)-g_r\ne0\) as a polynomial in transcendental \(A\), since \(B_1\ne0\). If \(w\) were finite different from both \(u_1,u_2\), or if \(w=\infty\), the terms \(w/(w-u_r)\) would remain regular at this place. The sole pole in \(H_1-H_2\) would then be from \(D/(D-B_1)\), since \(B_1\ne B_2\), impossible. Hence \(w=u_\ell\ne0\) there for \(\ell=1\) or 2. The lag equation forces \(J\) finite there as well: a pole in \(J\) would yield the uncancelled term \(3wJ^2\). Taking residues at that place, put \(Y_0=A+J\), and \(\gamma=u_\ell-B_1\); one obtains in an algebraic extension of the \(A\)-line
\[
        f(Y_0+u_\ell)-f(Y_0)=P_A(B_1),\qquad K=J+\gamma .
\]

Now take a place over \(A=\infty\) in this algebraic function field. The displayed quadratic gives \(Y_0\sim\alpha A,\ \alpha^2=B_1/u_\ell\): both leading coefficients \(3u_\ell,3B_1\) are nonzero. The good-pair cut \(B_1^3\ne u_\ell^3\) ensures \(\alpha^3\ne1,\ \alpha\ne1,\ \gamma\ne0\). In particular \(J\sim(\alpha-1)A\), \(P_A(J)=f(Y_0)-f(A)\sim(\alpha^3-1)A^3\). None of \(K,J+j_r,K+k_r,JK-j_rk_r,P_A(J)+G_r\) vanishes identically in the residue field. The fixed \(I\)-ratio equation therefore specializes there without an undefined common zero. Its leading term forces \(\iota=k_1/k_2\).

Define the monic quartic
\[
       W_r(X)=(X+j_r)(X+\gamma+k_r)
                    (X^2+\gamma X-j_r k_r).
\]
After removing the common \(K\), the ratio identity now says
\((P_A(J)+G_1)W_1(J)=(P_A(J)+G_2)W_2(J)\). Since \(P_A(J)\) grows cubically with \(J\), while \(G_rW_r(J)\) grows at most quartically, one must have \(\deg(W_1-W_2)\le1\) (or zero difference). The \(X^3\) coefficient of \(W_r\) is \(j_r+k_r+2\gamma\); its \(X^2\) coefficient is \(\gamma(2j_r+k_r+\gamma)\). Equality of both coefficients forces first \(j_1+k_1=j_2+k_2\) and then \(\gamma(j_1-j_2)=0\), contradicting \(j_1\ne j_2\). This proves the required dimension bound. The passage to \(A=\infty\) uses that the two forecasts are *constant on the lower quartet*; an arbitrary function of the unknown lower head would invalidate it.

All components of the genuine four-raw-coordinate fibre now have dimension at most one and uniform bounded total degree by affine Bézout (one can add the inverse of the product of the domain denominators to keep only the open). On each positive-dimensional component some **raw coordinate** is nonconstant, so cutting that coordinate to any one of its \(n\) possible physical residues has boundedly many solutions. Summing the boundedly many components and accounting for bounded lifts per coordinate proves \(O(n)\) actual lower columns, even if \(A\) happens to be constant on a particular curve. Finite isolated components give only \(O(1)\). This is a genuine uniform bound across the whole lower quartet, not a separate \(O(n)\) fee for each \(A\).

## Two-row incidence on the unchanged marked bins

As in the preceding receivers, let \(N_{t,p}\) be a complete eligible population of physical quartets at that nonzero exact lag and prime. One has \(\sum N_{t,p}\le\mathcal L n^4\) and \(\sum N_{t,p}^2\le\mathcal L E_8\). Sample two independent uniform rows in each bin. If the measured subgraph has density \(\rho\) relative to \(N^2\), the chance both hit a uniform common column is at least \(\rho^2\). A bad pair can have at most \(N\) common columns; their absolute number over all bins is at most \(\mathcal L n^5\). For a good pair every one of the at most \(m\) offered joint ratios/differences captures at most \(O(n)\) columns, by the uniform geometry. Thus
\[
  \sum_{t,p}N^2\rho^2 \ll
      \#\{\text{bad ordered row pairs}\}+m n\sum_{t,p}N
       \ \ll\ \mathcal L(1+m)n^5.
\]
Cauchy–Schwarz gives the stated bound for the marked match count; when \(E_8\le n^5\) use the trivial full-stock bound instead to absorb any deleted ordinary exceptions. No new auxiliary prime, independently sampled occurrence or assumption of statistical independence enters this proof.