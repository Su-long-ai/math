# Simple lifting in the adapted nonsplit score-unit reduction

This is a structural unit-derivative refinement of the fixed-prime
count, not a separate proof of the general sixth or eighth bound.
In a mixed pure cubic degree-nine chart let \(p>3\) be a regular
native prime, \(v_p(L)=0\), and \(L\) a noncube modulo \(p\).
Use the canonical formulas
\[
 s=\sigma R(u),\quad z=(u+l)s+\chi(u),\qquad
 t^2=-4\sigma^2P(u)/3,\qquad P=V^2W
\]
with monic \(R,V,W\) of degree three, \(R=u^3-3ku-h\).
Let \(\theta^3=L\) and write the roots of \(R\) as the conjugates
of \(A_0\theta+B_0\theta^2\). Put
\[
 \mu=\min(v_p(A_0),v_p(B_0)),\quad
 A=p^{-\mu}A_0,\quad B=p^{-\mu}B_0.
\]
Suppose \(\mu>0\) and the source is saturated:
\(u=p^\mu X\), \(X\in\mathbb Z_p\), \(\tau=\sigma p^{3\mu}\)
a unit. Except for the fixed primes \(41,53,67\), the two physical
polynomials \(s,z\) in \(X\) cannot both have zero first derivative
at an actual regular residue. This gives bona fide simple lifting
even at these prime-scale changes, separately from the
degree-nine spacing estimate.

## 1. Raw and adapted reductions

The norm and field inversion formulas are exact:
\[
 \begin{split}
 R_0(X)&=p^{-3\mu}R(p^\mu X)=X^3-3k_0X-h_0,\quad k_0=ABL,\\
 h_0&=A^3L+B^3L^2,\qquad
 T_0(X)=\chi(p^\mu X)=\frac{A^2X-B(X^2-2k_0)}{A^3-B^3L}.
 \end{split}
\]
The denominator in \(T_0\) is a unit by the noncube hypothesis
and the fact that \(A,B\) are not both nonunits. The reduction
of \(R_0\) is the irreducible cubic of the nonconstant residue
\(A\theta+B\theta^2\), so \(R_0(X)\) is a unit for every integral
rational \(X\). From \(z/s=p^\mu X+l+T_0(X)/s\) at an actual
point, \(l\) is integral. In the **raw** coordinate all \(a,b,h,k\)
have positive depth, where \(a u^2+b u-2ak=\chi(u)/\sigma\):
the coefficients of the first two terms have respective depths
at least \(\mu,2\mu\); \(h=p^{3\mu}h_0\), \(k=p^{2\mu}k_0\).
Hence the monic raw polynomials reduce to
\[
 \bar P=u^6((u+l)^3+1/4),\quad
 \bar V=u^3,\quad \bar W=(u+l)^3+1/4.
\]
Indeed the nonzero roots of the last cubic are simple and
cannot come from \(\bar V^2\), including when zero itself
is a root of that cubic.

In the adapted coordinate divide \(P(p^\mu X)\) by \(p^{6\mu}\)
and \(z\) by \(\tau\). These adapted \(P_0,Z_0\) are integral by
the monic exact relation
\[
 R_0 P_0=Z_0^3+R_0^3/4-C_0,\qquad C_0=L/\tau^3.
\]
Modulo \(p\), \(Z_0=lR_0+T_0/\tau\).
The exact adapted factorization is
\[
 P_0=(p^{-3\mu}V(p^\mu X))^2 W(p^\mu X).
\]

## 2. Unit constant term of the raw \(W\)

If \(l^3+1/4\ne0\) modulo \(p\), the adapted \(W\) reduces to that
nonzero constant. The adapted \(P_0\) reduces to a constant times
a square cubic: its monic adapted \(V\) is integral by Gauss
valuation. Take a square root of the required constant in at
most a quadratic residue extension. The three normalized
signed root coordinates become polynomials \(F_i\) of degree
at most three with \(\sum_iF_i^3=C_0\). The score is still a
noncube because this field extension has degree prime to three.
The square-root sign can match the true reduction of \(t\).

If both \(s',z'\) vanish at an actual regular residue, then
\(t'\) also vanishes by the differentiated score identity
(\(s,t\) are units). Translate that residue to zero and
write \(F_i=c_i+d_iY^2+e_iY^3\). The three \(c_i\) are units.
The coefficients of \(Y^2,Y^3,Y^4,Y^5\) give
\[
 d,e\in H:=\{w:\textstyle\sum_i c_i^2 w_i=0\},\qquad
 B(d,d)=B(d,e)=0,\quad B(v,w)=\textstyle\sum_i c_i v_i w_i.
\]
The plane \(H\) is nondegenerate: its orthogonal complement
is spanned by \(c\), and \(B(c,c)=C_0\ne0\).
Thus \(d,e\) cannot be independent, and the nonconstant
image lies on a line.

A line \(c+bT\) in the Fermat surface at nonzero level must
make that level a cube in its field of definition.
Compare the coefficients of \(T,T^2,T^3\): with all \(b_i\ne0\)
the Vandermonde equations for the ratios \(c_i/b_i\), with
weights \(b_i^3\), force a singleton weight to vanish unless
all ratios are equal. The latter gives \(\sum_i c_i^3=0\).
With exactly two nonzero entries the two ratios must agree
and their cube contributions cancel; the third, fixed
coordinate cubes to \(C_0\). Exactly one nonzero direction
is impossible. This contradicts the noncube condition.

## 3. Zero constant term of the raw \(W\)

Suppress all reduction bars and let \(l^3+1/4=0\).
Then \(4\) is a cube. A simultaneous derivative zero requires
\(X^2=k_0\) and \(2BX=A^2\). If \(B=0\), this is impossible;
otherwise squaring gives \(A(A^3-4B^3L)=0\), hence \(A=0\)
by the noncube hypothesis. Then \(R_0=X^3-h_0\) and
\(T_0/\tau=a_0X^2\) for nonzero \(a_0\), with \(C_0=a_0^3h_0^2\).
Exact division in the reduced identity gives
\[
 P_0=3l^2a_0X^2(X^3-h_0)+3la_0^2X^4+a_0^3(X^3+h_0).
\]
Putting \(Y=lX/a_0\) and \(H_0=l^3h_0/a_0^3\ne0\) makes
this a nonzero multiple of the quintic
\[
 F_{H_0}(Y)=3Y^5+3Y^4+Y^3-3H_0Y^2+H_0.
\]
Only one root of the raw \(W\) reduces to zero, because zero
is simple there. Thus the Gauss-normalized reduction of the
adapted \(W\) has degree at most one. The adapted factorization
forces the quintic to have a squared factor of degree two.

But its discriminant is \(-81H_0^2 D(H_0)\), where
\[
 D(H)=2916H^4-7884H^3-2224H^2+16H-1,\qquad
 \operatorname{Res}(D,D')=-2^{10}3^{15}41^3 53^2 67^2 .
\]
If a quintic has a gcd of degree at least two with its derivative,
the Sylvester determinant has corank at least two; both
the determinant and its first parameter derivative then vanish.
This contradicts the simple nonzero discriminant roots outside
the displayed fixed primes. The formulas are checked in the
[exact regression](../experiments/even_degree_nine_nonsplit_native_checks.py).
This proves the simple-lifting refinement. It makes no claim
at split primes, and does not remove cross-profile sums when
a good native prime is not attached to the score or chart.
