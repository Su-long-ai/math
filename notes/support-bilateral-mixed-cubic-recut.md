# Four true degree-three mixed head–gap projections force a special quadric

**Unrestricted scalar eighth moment OPEN.** Work on the same actual nonzero signed four-root level
\[
 V_C:f(x)-f(y)-f(u)+f(v)=C,\qquad f(z)=z^3+\kappa z,
\]
and set \(j=x-y,\ k=u-v,\ M=x+y,\ N=u+v\). Let \(S\) be a supplied rational geometrically integral surface of fixed bounded raw degree and polynomial coefficient height in the projective \(V_C\). Use the same genuine recut that exchanges the two negative slots \(y,u\); its gaps are \(j'=x-u,\ k'=y-v\). No prime hypothesis or positive carrier supplier is used.

**Conclusion.** If all four mixed projections \((u,j),(v,j),(x,k),(y,k)\) are dominant of degree 3, then, outside the previously priced ordinary-gap-zero pole branch, the whole \(S\) lies on
\[
          M=bN+c_0+c_1j+c_2k+c_3jk,\qquad b\in\mathbb Q^\times,\quad c_i\in\mathbb Q.      \tag{1}
\]
Thus its actual raw degree is at most 6. A genuine degree-six surface of this type cannot have all four mixed projections of degree 3 also after the true recut, unless that recut is in its own already priced pole branch. More generally, outside the already priced nondominant, degree \(\le2\) and pole cases, every supplied surface of raw degree at least 6 has at least one actual mixed projection of degree \(\ge4\) among these two recuts. A true hyperplane is not excluded by this statement.

We suppress the finitely many levels where the projective \(V_C\) is singular or the prior mixed degree-one argument has its exceptional level. The original exact weight of each such level is already \(L n^4\), \(L=M_{\mathrm{ambient}}^{o(1)}\), by the nonzero binary divisor bound (separately separating zero chord scores). The coefficient-height hypothesis is only needed to apply the [integrality prices for degree two and ordinary-zero poles](https://github.com/Su-long-ai/math/blob/89dfb39076ebc40f0f6f206da983e50764063c21/notes/support-mixed-head-gap-no-section-and-double-price.md); the rigidity below is a rational function field statement.

## 1. Use one and the same Cartier section at the two opposite heads

On the smooth cubic threefold the whole \(S\) is an effective prime Cartier divisor. Its class is \(dH\) by [SGA 2, Exposé XII, Corollary 3.7](https://grothendiecksga.com/read/sga2/en/XII-3.html); the section lifts to a rational homogeneous degree-\(d\) polynomial \(Q\) by the hypersurface exact sequence. The zero divisor on \(V_C\) is **exactly** \(S\), with multiplicity one. Dehomogenize \(Q\) and use \(K=\mathbb Q(j)\). The affine ring is the free rank-two \(K[u,v]\)-module
\[
 K[u,v][M]/\left(M^2-\frac{4(C+f(u)-f(v))-j^3-4\kappa j}{3j}\right).
\]
Write the unique reduced representative \(A_0(u,v)+M B_0(u,v)\) with both coefficients polynomials in \(u,v\) over \(K\).

Over \(K(u)\), the ambient \((v,M)\) curve is a smooth elliptic cubic with one omitted point \(O\) at infinity; \(v,M\) have pole orders 2 and 3. The exact affine divisor of \(Q\) consists of three simple points after separable splitting because it is the generic localization of the prime Cartier divisor and the physical projection has degree 3 in characteristic zero. In particular there are not other invisible affine components or repeated zeros. Since \(Q\) has no affine poles, its total pole order at \(O\) is 3, and \(Q\) belongs to the span of \(1,v,M\) over \(K(u)\). The same \(Q\), viewed over \(K(v)\), belongs to the span of \(1,u,M\). Uniqueness in the free module yields
\[
 A_0=a_0(j)uv+b_0(j)u+c_0(j)v+d_0(j),\qquad B_0=e(j).
\]
Here \(e\ne0\): otherwise a nontrivial equation linear in \(v\) would put \(v\) in \(K(u)\), allowing at most a quadratic lift for \(M\), contrary to degree three. It follows that on \(S\)
\[
 M=a(j)uv+b_1(j)u+c_1(j)v+d_1(j).                                      \tag{2}
\]
The reciprocal pair of degree-three projections similarly gives \(N=\widetilde a(k)xy+\widetilde b_1(k)x+\widetilde c_1(k)y+\widetilde d_1(k)\). Notice that applying an independent degree-three line over each head without the same Cartier section would not justify choosing a bivariate polynomial before comparing the heads.

The previously priced pole branch applied to \((u,j)\) shows that we may assume that (2) is regular as a rational function of \(j\) at \(j=0\): a pole of any of its four coefficients is a pole of at least one of the two linear-in-\(u\) coefficients of \(v,1\). The analogous statement holds at \(k=0\). These exclusions use the true score identities and the opposite-head/level adaptive gap price, not the size of a formal coefficient roster.

## 2. A quartic generic extension cannot support both quadratic rules

Equations (2) and its reciprocal have the form
\[
 M=A(j)N^2+B(j)N+D(j,k),\qquad
 N=\widetilde A(k)M^2+\widetilde B(k)M+\widetilde D(k,j),                 \tag{3}
\]
where \(A=a/4,\ B=(b_1+c_1)/2,\ D=d_1+(b_1-c_1)k/2-a k^2/4\), and similarly in the other rule. The actual raw equality also gives
\[
            jM^2-kN^2=H(j,k)
              =\bigl[4C-j(j^2+4\kappa)+k(k^2+4\kappa)\bigr]/3.         \tag{4}
\]

To check the field degrees in (3), substitute (2) into (4), using \(k=u-v,\ N=u+v\). Over \(\mathbb Q(j)\) this equation is cubic in \(v\) with constant nonzero leading coefficient, since the square of (2) is only quadratic in \(v\). It is irreducible over \(\mathbb Q(j,u)\): \(M\) is a polynomial in \(v\) there and the original projection degree is 3. Primitivity makes the entire polynomial irreducible over \(\mathbb Q(j)[u,v]\). The invertible linear change \((u,v)\mapsto(k,N)\) preserves irreducibility, so \(j,k\) are independent (the transformed polynomial involves \(N\)), and
\[
 [\mathbb Q(S):\mathbb Q(j,k)]=
 \begin{cases}
 4,&A\ne0,\\
 2,&A=0.
 \end{cases}
\]
In the second case the quadratic leading coefficient is a nonzero multiple of \(jB(j)^2-k\). The reciprocal computation gives the same dichotomy for \(\widetilde A\). Thus one nonzero \(A\) forces both nonzero.

If both are nonzero, use (3) to replace \(M^2,N^2\) in (4). Multiplication by \(A\widetilde A\) gives an affine-linear relation in \(M,N\) over \(\mathbb Q(j,k)\) with respective coefficients
\[
                  -jA\widetilde B-k\widetilde A,\qquad
                   jA+k\widetilde A B.
\]
If this relation has a nonzero \(M\) coefficient, expressing \(M\) linearly in \(N\) and using the first of (3) gives degree at most 2 (its coefficient \(A\) is nonzero). If only the \(N\) coefficient is nonzero, \(N\) and then \(M\) already lie in the base field. A nonzero constant relation alone is impossible. Thus the relation must be the zero polynomial. The first coefficient then forces \(\widetilde B\ne0\) and \(jA(j)=-k\widetilde A(k)/\widetilde B(k)\) to be a nonzero constant. This is exactly the excluded simple pole at \(j=0\).

Therefore \(A=\widetilde A=0\). Eliminate \(N\) from the two linear rules. The degree-two computation forces \(B(j)\widetilde B(k)=1\) and \(D(j,k)+B(j)\widetilde D(k,j)=0\). Independence makes \(B=b\ne0\) constant. The second equality gives a polynomial affine separately in \(j,k\): it is affine in \(k\) from the first rule and affine in \(j\) from the other, so its two coefficients in \(k\) are affine in \(j\) by evaluating at two distinct ordinary \(k\) values away from the poles. This proves (1).

## 3. Two actual recuts and original weights

The homogenization of (1) cuts a nonzero divisor of class at most \(2H\) on the original \(V_C\). If \(d=2\), \(c_3\) must be nonzero and the quadratic cuts just \(S\): both divisor classes are \(2H\), so the effective difference is zero by intersecting with a power of \(H\). Its degree-two top part is a nonzero multiple of \(jk\). If the same argument applies after \(y\leftrightarrow u\), the other quadratic also defines precisely \(S\) and must be proportional as a raw homogeneous polynomial. Its degree-two top would be a nonzero multiple of \(j'k'\); these two products are visibly not proportional. There is no freedom to add the cubic equation in degree two.

The recut is a bijection on the same four physical entries, preserving the exact signed \(C\) and the original opposite-layer weights; the conclusion is **not** about transferring a previously attached prime to the other recut. For a bounded supplied menu per exact \(C\), each surface to which an actual low-degree or pole decoder applies gives a bounded union of raw head-dependent gap menus, up to the already priced finite exceptions. The branch can be summed with the [original weighted opposite-head gap inequality](https://github.com/Su-long-ai/math/blob/53e3345d4511c3e158e54ee54c432178e96e7e57/notes/support-positive-raw-gap-and-opposite-head-menus.md), separately over the finitely many actual orientations. What survives is a high mixed projection or a hyperplane, not an assertion that the surviving carrier is supplied, or that a high mixed degree alone yields the target upper bound.

## 4. Genuine degree-six fixture

For \(\kappa=1,\ C=176\), the surface \(M=N+jk\) contains the true distinct positive roots \((x,y,u,v)=(9,7,6,2)\). All four original mixed projections are genuinely degree 3; their monic generic cubics specialize at gap and opposite head both 1 to irreducible rational cubics. The degree-two \((j,k)\) extension, the two different genuine quadratic tops, and the actual recut degree-six expansion are checked by the [companion regression](https://github.com/Su-long-ai/math/blob/2fadc34a55c98b9f000c541e65243c218d9fb47a/experiments/check_support_bilateral_mixed_cubic.py). In that recut, for fixed \(J=x-u,\ U=y\), old \(v\) is
\[
 v=\frac{u(u+J-U)-J-U}{u+J-U-1}.
\]
The cleared score equality is monic of degree 6 in \(u\) and has no common factor with the denominator in the generic field. At \(J=U=1\), the sextic is \(u^6+3u^5-11u^4-178u^3+545u^2-527u+166\), irreducible over \(\mathbb Q\). Monic specialization makes this a lower bound on the genuine generic recut degree, not a finite-field census or an example that only mimics the original identities. In fact the original surface is geometrically integral: its very \((j,k)\)-quadratic is primitive; at \(j=0\) its polynomial discriminant specializes to \(-12k[4C+k(k^2+4)]\), of odd order at \(k=0\). A polynomial which is a rational square over algebraically closed constants is a polynomial square, and its nonzero specialization would remain a square. Thus the quadratic remains irreducible over geometric constants.
