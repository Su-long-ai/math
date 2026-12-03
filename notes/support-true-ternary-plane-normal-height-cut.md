# A coefficient-sensitive height barrier for true ternary plane stars

This is a further exact fixed-plane cut for the [positive noncube ternary hub](support-true-ternary-noncube-plane-cuts.md), complementing the [Picard/rational carrier cut](support-true-ternary-noncube-picard-and-rational-carriers.md). It applies to smooth as well as singular plane cubics and leaves each actual original native prime untouched.

Let \(L>0\) be a noncube integer and consider true triples \(1\le x,y,z\le M\) with \(x^3+y^3+z^3=L\) in an actual affine plane \(a x+b y+c z=e\). If there is at least one integer point, \(\gcd(a,b,c)\mid e\); choose the primitive equation with \(\gcd(a,b,c)=1\). After permuting coordinates (only for this upper bound), let \(H=\max(|a|,|b|,|c|)=|c|>0\). Eliminate \(z\) exactly:
\[
F(x,y)=c^3(x^3+y^3)+(e-a x-b y)^3-c^3L .
\]
The mapping into the \(x,y\) box is injective. The original pure noncube surface has no rational line and hence none of its plane sections splits over \(\mathbf Q\); therefore \(F\) is irreducible over \(\mathbf Q\), of degree exactly three. In the geometrically split case the bounded-point argument in the plane note already suffices, so it poses no dependence issue.

The four top-degree coefficients of \(F\) are
\[
c^3-a^3,\quad c^3-b^3,\quad -3a^2b,\quad -3ab^2 .
\]
Their gcd is at most three. Indeed for \(p\ne3\), a prime dividing the two mixed coefficients must divide \(a\) or \(b\), and then the two pure congruences force all three normal coefficients to be \(p\)-divisible. At \(p=3\), if one of \(a,b\) is zero mod 3 the same contradiction follows from the pure coefficients; otherwise a mixed coefficient has valuation exactly one. The maximum absolute top coefficient is \(\gg H^3\): either \(a/c\) or \(b/c\) is at most \(1/2\) (one pure coefficient is large), or both ratios are \(>1/2\) (a mixed one is large). Thus after replacing \(F\) by its primitive integer form, its leading homogeneous part still has height \(\gg H^3\). This controls primary height, not height of the whole equation or a displayed nonprimitive plane equation.

Apply [Castryck, Cluckers, Dittmann and Nguyen, Corollary 4.2.4](https://msp.org/ant/2020/14-8/ant-v14-n8-p09-s.pdf#page=16) to this primitive polynomial in the original \(M\)-box. Taking the first entry in its minimum, for \(d=3\) the bound is
\[
 O\!\left(M^{1/3}\frac{\log\|F_3\|+\log(2M)}{\|F_3\|^{1/9}}+\log(2M)\right).
\]
Whenever there are four or more actual points, some three are noncollinear (the surface contains no rational line, and any other line meets it in at most three points), and so recovering the primitive plane by minors gives \(H\ll M^2\). Otherwise the answer is bounded directly. Hence uniformly over all heights the true plane count is
\[
 \boxed{\ \ll \left[1+(M/H)^{1/3}\right]\log(2M)\ }.
\]
The same proof works for the normalized depressed polynomial \(P(t)=t^3+\ell t\) with fixed integral \(\ell\), provided the projected plane cubic is irreducible, since \(c^3\ell(x+y)+c^2\ell(e-a x-b y)\) only changes lower terms. A reducible nonpure plane is not covered by this statement.

Consequently a fixed carrier with \(n^\delta\) true triples forces \(H\ll M n^{-3\delta}(\log(2M))^3\), assuming \(n^\delta\gg\log(2M)\). At critical height \(M=n^{2+o(1)}\), normal height at least \(M n^{-o(1)}\) is paid already. This is stronger than the naive lattice projection threshold \(H\ll M^2 n^{-2\delta}\). It does not show the existence of a plane with a heavy star nor rule out smooth low-normal-height sections. For the latter, the independent exact diophantine cuts for zero intercept, repeated normal and geometrically rational sections must still be used only within their respective hypotheses.
