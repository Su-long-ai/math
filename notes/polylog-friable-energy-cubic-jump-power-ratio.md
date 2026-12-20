# Perfect-power ratios of two literal cubic jumps

20 December 2026 UTC. **An absolute upper bound for an endogenous
arithmetic branch, not a bound for the general S01 receiver.**
There is no prescribed menu of ratios, norms, or square classes.

Freeze \(y\le C_0(\log V)^{3/2}\), and use a fixed macro height
range \(V^c\le H\le V\), \(c>0\). Write the two actual positive
same-gap books as \((x,x+h),(z,z+h)\), with \(h>0\), \(x\ne z\),
and all four roots at most \(H\). Define
\[
 T_x=\frac{(x+h)^3-x^3}{h}=3x^2+3xh+h^2,\qquad
 T_z=3z^2+3zh+h^2.
\]
The branch is that \(T_x/T_z\) is an \(a\)-th power of a positive
rational for **some integer \(a\ge2\)**. The exponent need not
be fixed in advance. The number of such ordered genuinely
\(y\)-smooth words is
\[
                         H^{2/3+o(1)}.                         \tag{1}
\]
The full tuple is counted, not merely projected norm labels.
Additional genuine cross-coprime or missing-prime gates only
restrict the bound.

### Exponent two

Fix the actual first book, hence \(h,x,T_x\). If \(T_x/T_z\)
is a square, write \(T_z=Dw^2\), where the positive squarefree
\(D\) is the squarefree kernel of \(T_x\). With \(W=2z+h\),
\[
                    (3W)^2-12Dw^2=-3h^2 .                     \tag{2}
\]
The right side is a nonzero integer. If the coefficient is
a square, use ordinary divisors; otherwise remove its square
part and use the ideals dividing the fixed nonzero norm in
the real quadratic ring. The ideal count is \(H^{o(1)}\)
uniformly: above each rational prime there are at most two
prime ideals and ramification index at most two. Eligible
generators have polynomial-height embeddings, and nonzero
norm bounds their absolute sizes below by an inverse
polynomial. For one ideal, the real units are uniformly
separated in \(\log |u|\) away from zero, by their integral
trace and norm, leaving \(O(\log(2H))\) associates. This gives
\(H^{o(1)}\) possible \(z\) per genuine first book.

### Exponents three through eleven

Fix \(a,h,x\) and enumerate the actual \(g=\gcd(z,h)\mid h\).
Put \(z'=z/g\), \(h'=h/g\) and let
\(\zeta^2+\zeta+1=0\). In the Euclidean Eisenstein ring write
\[
 \alpha=z'-(z'+h')\zeta,\qquad N(\alpha)=T_z/g^2 .
\]
The two integer coefficients are coprime. A prime ideal
outside the ramified prime above \(3\) cannot divide both
\(\alpha,\overline\alpha\): subtracting gives divisibility
of \(z'+h'\) and then \(z'\), since \(\omega-\overline\zeta\)
is a unit at that prime ideal. Thus inert rational primes
are absent from the norm and a split prime uses at most one
conjugate prime ideal. At \(3\), the norm has valuation \(0\)
if \(3\nmid h'\), and valuation \(1\) otherwise, by
\(T_z/g^2=3z'^2+3z'h'+h'^2\) and primitivity.

The \(a\)-power-free kernel \(D\) of \(N(\alpha)\) has
valuations \(v_p(T_x/g^2)\bmod a\), with representatives in
\(\{0,\dots,a-1\}\): the actual ratio condition gives this
even if \(T_x/g^2\) is not integral. If the resulting kernel
is impossible for a primitive Eisenstein norm there is no
solution. Otherwise the preceding facts and principality give
\[
                  \alpha=\delta\gamma^a,\qquad
                  \gamma\in\mathbb Z[\zeta],
\]
with at most \(6\cdot2^{\omega(D)}=H^{o(1)}\) choices of
\(\delta\) and \(N(\delta)=D\le 3H^2\). At each split prime
of \(D\) choose its one actual lane; the exponent at the
ramified prime is fixed. The six choices account for units.
There is no need to enumerate the numerical value of
\(T_x/T_z\).

Write \(\gamma=U+V_1\zeta\), and let
\(\mathscr L(s+t\zeta)=s+t\). The actual affine address is
\(\mathscr L(\alpha)=-h'\), so
\[
                  F(U,V_1):=\mathscr L(\delta(U+V_1\zeta)^a)
                      =-h'.                                  \tag{3}
\]
The degree-\(a\) integer binary form \(F\) has \(a\) distinct
projective roots: over the complex numbers it is the sum of
nonzero multiples of the \(a\)-th powers of the two independent
conjugate linear forms. The ratio of those forms is a Möbius
coordinate, in which the roots come from a fixed nonzero
constant with \(a\) distinct \(a\)-th roots. Its coefficient
height is polynomial in \(H\). Make a bounded unimodular
change if necessary so that the leading coefficient \(A\)
is nonzero. Over a splitting field of degree at most \(a!\)
put \(\Lambda_i=A U-(A\theta_i)V_1\), with \(\theta_i\) its
distinct roots in that chart. These factors are integral at
the actual integer arguments because \(A\theta_i\) is
algebraic integral, and their product is
\(A^{a-1}(-h')\). Thus each \(\Lambda_i\) is a unit outside
the archimedean places and those over primes dividing \(Ah'\).
The number of these places is \(O_a(1+\omega(|Ah'|))=o(\log H)\).

Three distinct factors give a fixed linear relation with
both coefficients nonzero after division by the third factor.
The [Beukers–Schlickewei bound, Theorem 1.1](https://webspace.science.uu.nl/~beuke106/s-units.pdf)
applies to the two ratios, after adjoining the coefficient
pair to the product of the two \(S\)-unit groups. The rank
is \(O_a(1+|S|)\). There are therefore \(H^{o(1)}\) possible
ratios. A ratio of two distinct linear forms fixes the
projective point, and (3), with nonzero right side, fixes
the scale up to at most \(a\) choices. As \(g\mid h\), there
are only \(H^{o(1)}\) possible \(z\) per actual first book
also in this range of exponents. The \(a\)'s here form a
fixed finite set, so all bounds can be taken uniformly.

### All larger exponents

Write the nontrivial reduced ratio as \(A/B=m^a/n^a\).
Both \(A,B\le3H^2\); since the ratio is not \(1\), at least one
of \(m,n\) is at least \(2\), and \(a=O(\log H)\).
For \(a\ge12\), the menu of all such rational ratios has size
\(H^{4/12+o(1)}=H^{1/3+o(1)}\). This is an upper bound
deduced from the power condition, not an auxiliary menu
assumed for the actual ratios.

For each ratio and just one actual root \(x\), direct expansion
gives
\[
 ((4B-A)h+6Bx)^2-3A(4B-A)(2z+h)^2
                   =12B(A-B)x^2.                            \tag{4}
\]
Here \(A=B\) is impossible since \(T_x\) is strictly increasing
in \(x\) at a fixed positive \(h\), and \(4B=A\) would give
the rational number \(4\), not an \(a\)-th power for \(a\ge12\).
The right side is nonzero. If the coefficient is a positive
square, factor it as an ordinary difference of squares;
otherwise the real or imaginary quadratic norm argument
applies with polynomial heights and uniformly divisor-many
ideal choices. The imaginary unit group is bounded by six.
Thus there are \(H^{o(1)}\) possibilities. The first coordinate
determines the **actual** \(h\) because \(4B-A\ne0\); the
second then determines \(z\). Counting \(x\) costs
\(H^{1/3+o(1)}\) by the frozen smooth-stock bound, yielding (1).
For exponents through eleven, the count of actual first
books instead costs \(H^{2/3+o(1)}\).

### Exact application and limits

This includes the literal distinct-label receiver (9) of the
[strict singleton band feedback](polylog-friable-energy-strict-singleton-band-feedback.md#7-a-grouped-power-shape-payment-at-the-two-exact-old-heights).
In that application the books are in \(pA_B(H/p)\) and
\(qA_B(H/q)\), \(p\ne q\), with the same true \(h=pqj>0\).
For each reconstructed word the labels are among the
divisor-many choices \(p,q\mid h\); enforce their actual
absence and both original cofactor cutoffs. A negative gap
costs at most a factor two by reversing both books.
The bound remains (1). Thus at \(\lambda=.748\) the finite
integral in (9), on the **actual macro range only**, is
small after division by the original \(X_B\ge1\), also with
the polylogarithmic hazard budget (10). No short-height
claim or new probability law is used.

For a concrete strict cross-coprime check take \(V=e^{34}\), \(y=193\)
and \((4819,7729),(14089,16999)\), with \(h=2910\).
The roots respectively factor as
\(61\cdot79,\ 59\cdot131,\ 73\cdot193,\ 89\cdot191\).
Their ratio of norms is \((73/133)^3\), not a square.
For a literal two-label nonemptiness check one can take
\(p=19,q=31\), frozen \(V=e^{10},y=31\), and books
\((38,627),(465,1054)\), with \(h=589=pq\).
The true old quotients are \(2,33,15,34\), all squarefree
and without either mark. Their ratio is \((19/31)^3\).
The latter example has \(j=1\) and is already within a
known paid sector. Both examples check the arithmetic only.

This is a condition on the ratio of the **two individual**
cubic jumps, not the small square class of their sum in
the previous [cubic-jump bound](polylog-friable-energy-strict-singleton-band-feedback.md#the-square-class-of-a-cubic-jump-not-of-the-quadratic-radius),
and not the [shared cube class of the three normalized
physical-score readings](polylog-friable-energy-shared-cube-class.md). No argument here forces the real
main remainder to have a perfect-power ratio; S01 is unproved.
