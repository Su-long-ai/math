# Same positive even top, source-dependent affine gradient

This is another **truth-preserving conditional receiver**, not a source of the extra reading. It complements the [varying-top graph](support-astra63-higher-source-diagonal-sections.md).

Let \(k=2m\), fix \(h_i>0\) and put \(H_k(Y)=\sum_{i=1}^4 h_i Y_i^k\). At every true source \(P\) of exact positive-tail score \(z=\sum g(P_i)\), choose one affine equation on true targets \(Q\) of the same score,
\[
                          H_k(Q)+\ell_P\cdot Q+c_P=0 .
\]
Assume for every \(z\) and gradient \(\ell\) there are at most \(O(n)\) true sources assigned that gradient (or, more generally, \(O(nr_z)\) ordered same-gradient source pairs for that level). Then the passing count is \(\ll_{f,k,\epsilon} M^\epsilon n^{5/2}\sqrt{T_8}\). A basic instance is any per-source nonzero multiple \(\ell_P=t_P P\); in a fixed positive orientation a proportional source at the same score must be equal to \(P\). Thus a genuine Euclidean distance-squared reading \(\sum_i(Q_i-P_i)^2=d_P\), with \(d_P\) arbitrary after the four source roots, is affordable. This is **exact** distance, not a short interval of width comparable to the distance scale, and does not assume the reading occurs on a large stock.

## Infinity lemma

For every nonzero real linear form \(L\), the restrictions of \(H_k\) and \(F_\infty(Y)=\sum_iY_i^3\) to the real projective plane \(L=0\) have no common geometric curve. Indeed \(H_k>0\) at every real projective point, hence a common linear factor is impossible: a complex line in a real projective plane has a real projective point (real and imaginary equations leave a nonzero common real vector). The Fermat restriction is not identically zero, since the cubic surface \(\sum_iY_i^3=0\) is smooth and has no plane component. If a common curve exists, conjugation and degree at most 3 leave only a real conic, with no real point. A real cubic factor of odd degree has a real zero, and an irreducible non-real geometric component of degree at least 2 would bring along its distinct conjugate of degree at least 2. The real residual line lies in the Fermat cubic surface.

Every real projective line on that surface is one of the three pair cancellations. In fact parametrize a line by four real binary linear forms \(\ell_i\); distinct proportionality classes have independent cubes, since the degree-three Vandermonde of at most four distinct directions is injective. Thus each nonzero class has at least two forms, and rank two forces two classes of two each. Each real pair must be \(\ell,-\ell\). After a permutation, parametrize the plane containing this line by
\[
Y_1=x+a s/2,\quad Y_2=-x+a s/2,\quad
Y_3=y+b s/2,\quad Y_4=-y+b s/2 .
\]
The divisor \(s=0\) is the residual line, and the other Fermat factor is
\[
    3a x^2+3b y^2+(a^3+b^3)s^2/4 .
\]
It has no real projective point only if, after changing the sign of \(s\), \(a,b>0\). At infinity \(s=0\) within this plane the conic contains \(x=1,\ y=i\sqrt{a/b}\). If \(m\) is even, \(H_k(1,y,0)>0\), a contradiction. If \(m\) is odd, vanishing forces
\[
                     A=h_1+h_2=(h_3+h_4)(a/b)^m>0 .
\]
The local conic points with \(x=1\) have \(y'(0)=0\). Differentiating \(H_k\) at that point gives a real multiple of \(h_1-h_2\) plus a purely imaginary nonzero multiple of \(h_3-h_4\); both must vanish. Hence \(h_1=h_2,\ h_3=h_4\). In \(U=x^2,\ V=y^2,\ S=s^2\), write the restricted \(H_k\) as
\[
 (h_1+h_2)\sum_{j=0}^m {2m\choose2j}(a^2/4)^j S^jU^{m-j}
 +(h_3+h_4)\sum_{j=0}^m {2m\choose2j}(b^2/4)^j S^jV^{m-j}.
\]
The conic sets \(V=-(a/b)U-(a^3+b^3)S/(12b)\). In the substituted polynomial the coefficient of \(U^{m-1}S\) is
\[
                   A\,\frac{a^3+b^3}{a}\left(\frac{{2m\choose2}}4-\frac m{12}\right)>0 .
\]
It cannot vanish identically on the conic. For justification, substitution gives a polynomial in \(U,S\); every complex \(U,S\) has square roots \(x,s\), and the conic then furnishes a square root \(y\) of the specified \(V\).

## Target graph

Two different gradients have common targets only on the extra affine hyperplane \((\ell_P-\ell_{P'})\cdot Q+(c_P-c_{P'})=0\). A two-dimensional common affine component would meet infinity in a common geometric curve of the three homogeneous forms \(F_\infty,H_k,(\ell_P-\ell_{P'})\cdot Y\), impossible. The intersection is bounded-degree and at most one-dimensional. Count \(O_k(n)\) true common targets by one nonconstant coordinate on each curve, and use the trivial bound \(r_z\) for equal-gradient pairs. The same true-level Cauchy graph argument as in the varying-top receiver gives \(W_z^2\ll_k r_z(W_z+nr_z^2)\) and the displayed global estimate.

For a finite menu of independently permitted gradient choices satisfying the same small-multiplicity property uniformly across sources, select the largest passing single test per source, at cost the menu size. For composite moduli or a bank, the [fixed-top certificate transfer](support-astra63-higher-source-diagonal-sections.md#3-bank-transfer-for-any-fixed-top-and-arbitrary-lower-modular-terms) **cannot** be used without preserving the gradient condition after lifting; a lift to an arbitrary affine row could make gradients identical at many sources. The exact theorem above is the claim here.
