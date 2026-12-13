# Polynomial phase kernels at composite moduli and a reduced-value probe

**Operator estimate, not a statement about the scalar eighth moment.** All norms below are counting \(\ell^2\to\ell^2\) norms on the complete residue sets, so all implied bilinear estimates allow arbitrary complex row and column weights. Restriction to rows and columns cannot increase the norm. Bounded numbers of repeated representatives only multiply the norm by the square roots of their two multiplicity caps.

Let \(P(X,Y)\in\mathbb Z[X,Y]\) have degree at most \(D\), with \(D\ge2\) fixed. Write \(c_{\rm mix}\) for the gcd of its coefficients of \(X^iY^j\) with \(i,j\ge1\) (zero if it has no mixed terms). Set
\[
  G=\frac{m}{\gcd(m,c_{\rm mix})},\qquad \sigma=\frac1{9D},\qquad
  K_{m,k}(x,y)=e_m(kP(x,y)).
\]
Then for every integer \(m\ge2\) and \(k\),
\[
 \boxed{\quad \|K_{m,k}\|\ \ll_D^{\,\omega(m)}
       m\,G^{-\sigma}\gcd(k,G)^\sigma .\quad}                   \tag{1}
\]
Here \(\ll_D^{\,\omega(m)}\) means multiplication by \(C_D^{\omega(m)}\) for one fixed constant \(C_D\); \(k=0\) is included with \(\gcd(0,G)=G\).
For prime \(m>D\), the better \(\|K_{m,k}\|\ll_D m^{3/4}\) holds whenever \(k\) is a unit and the mixed part is not zero modulo \(m\).

Let \([a]_m\in[0,m-1]\) denote the least representative. If \(d>1\), \(\gcd(d,m)=1\), and \(\xi\) is a unit modulo \(d\), the reduced-value kernel satisfies
\[
 \boxed{\quad
 \big\|e_d(\xi[P(x,y)]_m)\big\|
      \ll C_D^{\omega(m)}\tau(G)\,
                     m\,G^{-\sigma}\big(d^\sigma+\log(2m)\big).
       \quad}                                                  \tag{2}
\]
For a nonunit \(\xi\), use its primitive additive denominator first; if it is 1 then the probe is trivial and the norm is \(m\). In particular, for primitive mixed coefficients \(G=m\), (2) has a fixed power saving over \(m\) whenever \(d\le m^{1-\epsilon}\). This does not require \(m\) prime or squarefree.

## 1. The primitive prime-power kernel

Separable terms multiply a matrix on the left and right by diagonal unitaries and do not matter for (1). First let the modulus be \(p^r\), take \(k\) a unit, and assume a mixed coefficient of \(P\) is a unit modulo \(p\).

For \(r=1,p>D\), choose one nonconstant coefficient of \(Y^j\) for \(j\ge1\) as a polynomial in \(X\). Given \(X=x\), at most \(D\) rows \(x'\) can agree in all nonconstant \(Y\)-coefficients. The other row correlations are one-variable additive character sums of a nonconstant polynomial of degree less than \(p\), hence \(O_D(\sqrt p)\) by Weil (a nonzero linear phase has sum zero). The exceptional rows contribute \(O_D(p)\) per row. Applying Schur to the Gram matrix gives \(O_D(p^{3/4})\) for the original kernel. For \(r=1,p\le D\) the bound \(p\) is sufficient after enlarging the fixed constant.

We use the following elementary \(p\)-adic sublevel estimate. If \(A\in\mathbb Z_p[X]\) has degree at most \(D\) and coefficient content \(w=\min v_p(\text{coefficients})\), the locus \(v_p(A(x))\ge s>w\) is contained in at most \(D\) residue classes modulo \(p^{\lceil(s-w)/D\rceil}\), with the evident stronger or empty conclusion for a constant polynomial. To see this, divide by \(p^w\), split the resulting polynomial over an algebraic closure, and use multiplicativity of the Gauss norm: on the unit ball its absolute value is the product of distances to the roots in that ball (roots outside the ball contribute their constant norms, already accounted for). If that product is at most \(p^{-(s-w)}\), some distance is at most \(p^{-(s-w)/D}\). The integral points in any such ball, when nonempty, are all in one of those residue classes, by the ultrametric inequality. This proof does not require the primitive polynomial to have a unit leading coefficient or its roots to be unramified.

For \(r\ge2\) put \(t=\lfloor r/2\rfloor\), and write the arguments
\[
 x=x_0+p^{r-t}u,\qquad y=y_0+p^{r-t}w
\]
with \(x_0,y_0\bmod p^{r-t}\) and \(u,w\bmod p^t\). Binomial expansion gives an exact congruence modulo \(p^r\):
\[
 P(x,y)\equiv P(x_0,y_0)+p^{r-t}
          \big(u P_X(x_0,y_0)+w P_Y(x_0,y_0)\big).
\]
Unitary Fourier transforms on the high-digit variables convert the matrix into a scalar phase of absolute value \(p^t\) on each entry obeying
\[
       a\equiv k P_X(x_0,y_0),\qquad
       b\equiv -k P_Y(x_0,y_0)\pmod {p^t},
\]
and zero otherwise. The sign on the second index depends on the harmless transform convention.

Take \(s_0=\lceil 2t/3\rceil\). Select one coefficient of \(Y^j,\ j\ge1\), in \(P_X(X,Y)\) containing the derivative of a mixed unit monomial, and select one coefficient of \(X^i,\ i\ge1\), in \(P_Y(X,Y)\) similarly. The contents of these two univariate coefficient polynomials are \(\le\lfloor\log_p D\rfloor\): differentiating the selected mixed monomial only costs the valuation of one exponent, with no cancellation against a different coefficient. Declare \(x_0\) exceptional if its first chosen coefficient has valuation \(\ge s_0\), and likewise for \(y_0\). The sublevel estimate bounds either exceptional fraction by
\(O_D(p^{-(s_0-\lfloor\log_p D\rfloor)_+/D})\).
Their original whole rows or columns have Frobenius norm at most
\(O_D(p^{r-t/(3D)})\); in particular the possible factor \(p^{\lfloor\log_p D\rfloor/(2D)}\) is bounded in terms of \(D\), even at small primes.

For a nonexceptional \(x_0\) and a fixed row Fourier label \(a\), the nonconstant polynomial \(kP_X(x_0,Y)-a\) has content \(w<s_0\). The number of \(y_0\bmod p^{r-t}\) satisfying the required congruence is at most
\(D p^{r-t-\lceil(t-s_0+1)/D\rceil}\)
by the sublevel estimate; for each, the other Fourier label \(b\) is specified. The same holds for a column. Multiplying by the entry size \(p^t\), Schur bounds the nonexceptional block by
\(O_D(p^{r-(t-s_0+1)/D})=O_D(p^{r-t/(3D)})\).
Together with the exceptional contribution, and \(t\ge r/3\), this proves the primitive prime-power exponent \(1-\sigma\).

For a nonunit exponent \(k\), or mixed content divisible by \(p\), drop the separable terms and factor both \(p\)-powers out of the phase. At \(p^r\), this reduces to the primitive modulus \(p^{\max(0,r-v_p(c_{\rm mix})-v_p(k))}\), with the corresponding duplicate-row/column fibre factor. The trivial effective modulus has an all-ones mixed kernel. The finite-field and high-digit bounds therefore give the factor \(p^r p^{-\sigma \max(0,r-v_p(c_{\rm mix})-v_p(k))}\). Chinese remaindering factors the complete matrix into a tensor product, up to independent permutations and unit factors in the additive characters, establishing (1). An arbitrary prime-power factor in the content is thus paid exactly in \(G\), not treated as a squarefree exceptional event.

## 2. The reduced-value Fourier expansion and the gcd alias sum

Expand the function \(u\mapsto e_d(\xi u)\) on the **least representatives** \(0\le u<m\) into the finite Fourier series
\[
 e_d(\xi u)=\sum_{k\bmod m}c_k e_m(ku),\qquad
 |c_k|\ll \min\{1,\operatorname{dist}(k-\xi m/d,m\mathbb Z)^{-1}\}.
\]
This is the geometric sum bound, with value 1 at zero distance by continuity. Fix \(u_0\mid m\) and sum over \(u_0\mid k\). The nearest such \(k\) is at distance at least \(u_0/d\) from \(\xi m/d\) on the circle of circumference \(m\): \(\xi(m/u_0)/d\) has exact denominator \(d>1\) by the coprimality assumptions. Its contribution is at most \(C\min(1,d/u_0)\). The others, spaced by \(u_0\), have inverse-distance sum \(O(\log(2m)/u_0)\) (a second nearest in a tie satisfies that same spacing bound). Thus for \(G\mid m\) and \(0\le a\le1\),
\[
\begin{split}
 \sum_{k\bmod m}|c_k|\,\gcd(k,G)^a
 &\le \sum_{u_0\mid G} u_0^a \sum_{\substack{k\bmod m\\u_0\mid k}}|c_k|\\
 &\ll \tau(G)\big(d^a+\log(2m)\big).
\end{split}
\]
Here \(u_0^a\min(1,d/u_0)\le d^a\) and \(u_0^{a-1}\le1\). Inserting (1) into the Fourier expansion with \(a=\sigma\) proves (2). The nearest-multiple step would be false at **trivial** denominator \(d=1\), or without the stated coprimality; neither is assumed here.

For \(P(x,y)=xy\), direct row orthogonality gives the exact complete-matrix norm \(\sqrt{m\,\gcd(k,m)}\). The same alias sum with \(a=1/2,G=m\) then gives the sharper reduced-product probe \(\ll\sqrt m\,\tau(m)(\sqrt d+\log(2m))\). For prime \(m>D\) and mixed \(P\bmod m\), the prime bound gives the alternative \(O_D(m^{3/4}\log(2m)+d)\) by separating \(k=0\); the \(d\) term is that zero Fourier coefficient times the norm \(m\) of the all-ones matrix. None of these stronger special exponents is asserted for every prime polynomial.
