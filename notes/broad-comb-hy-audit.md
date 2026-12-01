# Whole eighth moment on broad cubic combs: weighted carry improvement

Let \(P(x)=ax^3+bx^2+cx+e\) be fixed integral cubic. Let \(A\) be any subset of the proper comb \(\{dj+u:1\le j\le J,\ 1\le u\le H<d\}\), of cardinality \(n\), with all parameters of polynomial height in \(M\). Define
\[
 Z_0=1+H^3/d,\quad Z_1=1+JH^2/d,\quad Z_2=1+J^2H/d.
\]
Then the whole weighted eighth moment (\(|w_x|\le1\)) satisfies
\[
 E_8\ll_{P,\epsilon}M^\epsilon n^4\,J Z_2(Z_0Z_1)^{2/3}.
\]
If the low digit is restricted to \(P'(u)(3au+b)\ne0\), it also satisfies the same with multiplier \(H Z_0(Z_1Z_2)^{2/3}\). For a general polynomial use finitely many exceptional low slices by Minkowski if this second orientation is preferred; each separate exceptional slice of size \(m_u\) costs \(M^\epsilon Jm_u^4\). For pure cubes on positive digits there are no exceptional slices.

## Carries and weighted partial Fourier summation

Use the exact expansion \(P(dj+u)=P(u)+djP'(u)+d^2j^2(3au+b)+ad^3j^3\). For an actual equality let \(A_0,A_1,A_2,A_3\) denote signed sums of the four displayed coefficient terms without factors \(d^i\). There are unique integer carries with \(A_0=dc_0,\ A_1+c_0=dc_1,\ A_2+c_1=dc_2,\ A_3+c_2=0\). Their cardinalities are \(O_P(Z_i)\): earlier inherited terms are dominated by the stated bounds using \(H<d\).

Fix the eight \(j\)-digits. Then \(c_2\) is determined. For each actual fibre \(B_j\) of low digits use
\[
 f_j(\boldsymbol\alpha)=\sum_{u\in B_j}|w_{dj+u}|e(\alpha_0P(u)+\alpha_1 jP'(u)+\alpha_2 j^2(3au+b)).
\]
The integral coefficient map on \(u,u^2,u^3\) is nonsingular for \(j\ne0\), so its torus homomorphism pushes Haar probability to Haar probability. The weighted critical cubic mean value theorem gives \(\|f_j\|_{12}\ll M^\epsilon \sqrt{|B_j|}\). The eight-factor product \(G\), conjugated in the negative slots, therefore has \(\|G\|_{3/2}\ll M^\epsilon\prod_i\sqrt{|B_{j_i}|}\) by Hölder. Hausdorff–Young gives the same bound for \(\|\widehat G\|_{\ell^3}\). The target frequency \((dc_0,dc_1-c_0,dc_2-c_1)\) is injective in \((c_0,c_1)\); sum the associated coefficients by Hölder in \(\ell^3\). The cost is \((Z_0Z_1)^{2/3}\), not \(Z_0Z_1\).

Sum the remaining \(j_i\)'s at each allowed \(c_2\) as a scalar weighted shifted eighth coefficient with weights \(\sqrt{|B_j|}\), whose squared mass sums to \(n\). This coefficient is at most the zero coefficient (nonnegative integrand). [Hughes–Wooley, Theorem 4.1](https://arxiv.org/abs/1911.12262) gives \(M^\epsilon Jn^4\). The same calculation after fixing all eight \(u\)'s freezes \(c_0\) and sums \((c_1,c_2)\) in \(\ell^3\): in each \(j\)-fibre the three phases are \(jP'(u),\,j^2(3au+b),\,aj^3\), hence nonsingular exactly in the stated regular case. The outer scalar frequency then lies on \(P(u)\), and the same theorem gives factor \(H\).

For exceptional slices with variable coefficient height, the proof of Hughes–Wooley is uniform up to \(M^\epsilon\) in polynomial-height coefficients. The ordinary fourth uses a fixed nonzero polynomial difference, factor out the input difference and solve the remaining quadratic. In their equal-ordinary 2+2 fibre, a specified nonzero level factors as \(-(3aS+2b)(x_1-y_1)(x_2-y_1)\) for common sum \(S\), determining the roots up to divisor-many choices. The zero level is either diagonal or one fixed sum, \(O(m_u^2)\). These bounds only use polynomial height in the divisor estimate. Dyadic weights, or their weighted lemma, give the asserted extension.

## Numerical range and a two-generator extension

For \(dJ\asymp n^2\), put \(J=n^\beta,H=n^\gamma\). Let \(z_0=(\beta+3\gamma-2)_+\), \(z_1=(2\beta+2\gamma-2)_+\), \(z_2=(3\beta+\gamma-2)_+\). The respective sufficient budgets are \(\beta+z_2+\frac23(z_0+z_1)\le1\) and \(\gamma+z_0+\frac23(z_1+z_2)\le1\). Balanced sides \(J,H\asymp n^{17/31}\) work. The first inequality also works at \((\beta,\gamma)=(3/7,5/7)\), giving box area \(n^{8/7}\), with \(d\asymp n^{11/7}\). The swapped orientation has the symmetric range in the pure case. The earlier fixed-level cubic tensor and polynomial carry results in repository notes bound whole moments via the full digit-box area; their target required box area \(n^{1+o(1)}\), and they do not contain this full-moment weighted argument.

For pure cubes replace \(dj+u\) by \(dj+gu\) with \((g,d)=1,\ H<d,\ gH\ll dJ\); injectivity only needs \(H<d\) here. Writing \(A_0,A_1,A_2,A_3\) for the signed coefficients of \(u^3,ju^2,j^2u,j^3\), respectively, the equality implies
\[
 A_0=dc_0,\qquad gc_0+3A_1=dc_1,\qquad gc_1+3A_2=dc_2,\qquad A_3=-gc_2
\]
by successive reduction and coprimality. The same carry bounds hold because \(gH\ll dJ\) dominates inherited terms. Freezing the high or low digits again freezes the last or first carry, and the same phase integrals and weighted scalar bounds apply. This includes interleaved proper two-generator boxes where \(gH\asymp dJ\asymp n^2\).
