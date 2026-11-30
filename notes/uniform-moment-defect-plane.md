# Uniform affine lines in the moment-defect plane

This is a uniform auxiliary bound for the polynomial family in the [affine extremal reduction](extremal-affine-long-primitive-reduction.md), not a proof of its primitive long complement.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), and let \(P(x)=a x^3+b x^2+c x\), \(a\ne0\), be primitive with coefficients of uniformly polynomial height in \(M\). Put
\[
 h_j=\sum_{i=1}^4 x_i^j-\sum_{i=1}^4 y_i^j,\qquad
 \mathbf h=(h_1,h_2,h_3).
\]
Every scalar equality has \(c h_1+b h_2+a h_3=0\). The number of actual equalities on any prescribed **affine line** in this defect plane is \(O_\eta(M^\eta n^5)\), uniformly in the fixed exponent governing coefficient height and independent of the chosen line. Any one prescribed **point** costs \(O_\eta(M^\eta n^4)\).

## 1. A coefficient-uniform weighted sixth moment for two independent phases

Suppose \(P,Q\) are integral polynomials of bounded degrees, of polynomial coefficient height in \(M\), with nonzero Wronskian \(W(x)=P'(x)Q''(x)-P''(x)Q'(x)\). Then the indicator-weighted sixth moment of the two phases is
\[
 \int_{\mathbb T^2}\left|\sum_{x\in A}e(\alpha P(x)+\beta Q(x))\right|^6
 \ll_\eta M^\eta n^3. \tag{1}
\]
For uniformity here one must not merely quote the fixed-coefficient statement of [Wooley, Theorem 1.1](https://arxiv.org/pdf/1708.01220), whose introductory convention permits coefficient dependence. Its proof in §12 gives a direct uniform application of the congruence bound in Theorem 11.1:
 
* Remove the bounded number of actual zeros of \(W\) by Minkowski. The product of the six Wronskians at any remaining exact solution is a nonzero integer of uniformly polynomial height in \(M\).
* Choose the primes in \([(\log M)^2,3(\log M)^2]\). Their total product exceeds every fixed power of \(M\) for all sufficiently large \(M\). Each exact tuple is nonsingular modulo at least one such prime. This is precisely the prime covering in (12.2)–(12.4), now with a uniform polynomial height bound on the product.
* For each such \(p\), bound the exact tuples by the congruence tuples modulo \(p^B\) with \(B=\lceil 2\log M/\log p\rceil\), retaining only roots where \(W(x)\not\equiv0\bmod p\). Theorem 11.1 with \(k=2,s=3\) gives \(O_\eta(p^{B\eta}(1+M/p^{B/2})^3 n^3)\), using the actual indicator mass. In its proof, the Taylor matrix at each occupied class is invertible modulo \(p^B\), and integer row operations replace the polynomials by a \(p^j\)-spaced system before applying the uniform Corollary 3.2. In particular this step uses only invertibility, not an Archimedean coefficient bound. The conditions on \(B\) are only in terms of the fixed exponents and the dimension; here \(B\to\infty\), and \(M\le p^{B/2}\le pM\). Reassign the \(\eta\) and sum over the polylogarithmic prime family.

The same argument is sufficient here for nonnegative indicator coefficients, so upper bounding exact tuples by their congruence enlargement incurs no issue about signs. Multiplying (1) by the square of the trivial supremum \(n\) gives the joint eighth-moment bound \(O(M^\eta n^5)\). In particular every prescribed affine auxiliary defect \(u h_1+v h_2=d\) in the scalar equality costs that amount when \((u,v)\ne(0,0)\) has polynomial height: take \(Q(t)=u t+v t^2\). A Fourier coefficient of the nonnegative eighth integrand at the auxiliary defect \(d\) is bounded by its zero coefficient; no bound on \(d\) is necessary.

Any affine line containing at least two actual defect lattice points has a direction given by their integer difference \(\mathbf w\); its projection \((w_1,w_2)\) is nonzero because \(a\ne0\). The line is a level of \(w_2 h_1-w_1 h_2\) within the scalar defect plane, with polynomial coefficient heights. This proves the line bound. If it contains fewer than two points, the point bound suffices. The latter is the \((h_1,h_2,h_3)\)-Fourier coefficient of the full three-monomial eighth moment, bounded by its zero coefficient and the weighted Vinogradov mean estimate in dimension three and exponent \(s=4\), e.g. [Bourgain–Demeter–Guth, Theorem 4.1](https://annals.math.princeton.edu/wp-content/uploads/annals-v184-n2-p07-p.pdf).

## 2. The anisotropic dual coefficient height and second minimum

Scale the defect axes by \(S=\operatorname{diag}(M^{-1},M^{-2},M^{-3})\). Let \(\Lambda=S\{\mathbf u\in\mathbb Z^3:c u_1+b u_2+a u_3=0\}\), a rank-two lattice in its real plane. Its covolume is
\[
                       \det\Lambda\asymp \mathcal H/M^6,\qquad
 \mathcal H=\max(|c|M,|b|M^2,|a|M^3). \tag{2}
\]
Indeed the original plane's lattice covolume is \(\|(c,b,a)\|_2\) by primitivity. The planar area multiplier of \(S\) in that plane is \(|\det S|\,\|S^{-T}(c,b,a)\|_2/\|(c,b,a)\|_2\), yielding (2).

All scaled defects lie in the intersection \(K\) of that plane with a fixed cube, of planar area bounded above and below by absolute constants. Let \(\lambda_1,\lambda_2\) be the successive minima of \(K\) for \(\Lambda\). If two independent lattice vectors occur in \(K\), then \(\lambda_2\le1\) and the standard dimension-two lattice point estimate and Minkowski's second theorem give
\[
 \#(\Lambda\cap K)\ll (1+\lambda_1^{-1})(1+\lambda_2^{-1})
                  \ll M^6/\mathcal H.
\]
Summing the point bound gives \(T(P,A)\ll M^\eta (M^6/\mathcal H)n^4\). Alternatively use parallel lines along a primitive shortest vector. The projected transverse pitch is \(\det\Lambda/\|\mathbf v\|\asymp\lambda_2\) by the same two-dimensional successive minima, so \(O(1+\lambda_2^{-1})\) affine lines meet \(K\). Their direction returns to original integer coefficients of polynomial height; apply the uniform line bound. If the lattice points in \(K\) are all collinear or just the origin, a single line bound suffices. Consequently the target-scale estimate holds when either \(\mathcal H\gtrsim M^6/n\) or \(\lambda_2\gtrsim1\), independent of actual signs or other labels.

In particular a growing record sequence from the affine family cannot use this very-large dual-height or rank-one regime. This is an additional restriction on polynomial representatives, not on all actual cubic values at the physical scale: a fixed pure cube has \(\mathcal H=M^3\), far below this cutoff. Nothing here forces the remaining defect lattice or its actual weights to concentrate in a few lines.
