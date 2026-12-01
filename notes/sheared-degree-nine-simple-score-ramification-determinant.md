# Fixed native square cells at simple score ramification

Consider the genuine degree-nine large-centroid complete
intersection on the pure triple-score surface
\[
          4z^3+s(3t^2+s^2)=4L ,
\]
as in the
[fixed-prime score-unit proof](sheared-degree-nine-native-fixed-prime-determinant.md).
The actual physical coordinates have size \(O(M)\).
Fix a native prime \(p\gg M^{1/4}\) and an actual source
\((s_0,z_0,t_0)\) in the chart. Suppose \(v_p(L)=1\),
and \(s_0,t_0\) and all three actual signed roots
\((s_0+t_0)/2,(s_0-t_0)/2,z_0\) are \(p\)-units.
Then the true coordinatewise \(p^2\) cell has \(O(1)\) actual
points on this curve, uniformly in the chart and without a
coefficient-height condition.

The new point is the possible multiplicity-five or higher
section at the cone reduction. A small fractional rescaling
of the transverse coordinate changes it to an integral
Weierstrass problem of order at most four, while retaining
enough of the actual \(p^2\) contact.

## 1. Structure of a section with high cone multiplicity

Scale the rational section coefficients to be integral and
primitive over \(\mathbb Z_p\). Use ratios
\[
        S=s/s_0=1+u,\quad a=z/s=a_0+v,\quad b=t/s,
        \quad \lambda=4L/s_0^3 .
\]
In these local variables the actual score and section are
\[
 4a^3+3b^2+1=\lambda S^{-3},\qquad
 \Phi=A_3 S^3+S^2 Q(1,a,b)+S L_1(1,a,b)+d.             \tag{1}
\]
Here \(Q,L_1\) are homogeneous of degrees two and one in
their three displayed entries before setting the first to
1. The powers of \(s_0\) are incorporated in their coefficients,
so primitivity modulo \(p\) is preserved. The unit value of
\(b\) makes it an integral power series in \(u,v\), taking
the unique source branch.

Modulo \(p\) the score is the cubic cone, so the series for
\(b\) is independent of \(u\). Denote the reduced series of
\(Q(1,a,b)\) and \(L_1(1,a,b)\) on this curve by
\(\sum Q_jv^j\) and \(\sum \ell_jv^j\). Suppose the restriction
of \(\Phi\) has vanishing terms of total order less than 5.
The \(v^0\) row is a polynomial in \(S\) of degree at most
3; it must vanish completely, giving \(A_3,d,Q_0,\ell_0=0\)
in the residue field. For \(j=1,2\), the polynomial
\(S^2Q_j+S\ell_j\) has a zero at \(u=0\) of order greater
than 2, so \(Q_j=\ell_j=0\). For \(j=3\) its constant and
linear coefficients in \(u\) vanish, which again forces
\(Q_3=\ell_3=0\). Thus the plane line \(L_1=0\) would
have order at least 4 on the smooth Fermat cubic unless
\(L_1\) is the zero polynomial modulo \(p\). Bézout gives
the latter. For \(j=4\) the remaining constant term enforces
\(Q_4=0\). Hence the reduced section is \(S^2Q(1,a,b)\)
and this nonzero conic has contact at least five in \(v\).

This conic is smooth at the source direction. Indeed the
Fermat cubic direction has all three homogeneous coordinates
nonzero. Its tangent line has intersection order two, not
three: for the corresponding diagonal cubic in signed
coordinates, the quadratic form with diagonal the three
coordinate values is nondegenerate. On the tangent
subspace its radical is the source direction, so the
induced one-dimensional form is nonzero. A singular
nonzero conic over the algebraic closure is a product of
lines; no such product can have contact greater than four
at this nonflex point. The smooth conic gradient is thus
a nonzero multiple of the Fermat curve gradient at the
contact. Since \(6b\) is a unit, \(\partial_b Q\) is a unit
there as well.

This argument also rules out a section identically zero
on the surface chart modulo \(p\), by Bézout for the
nonzero conic, and shows that every term of transverse
degree less than 5 in its reduction is zero, for all
radial degrees.

## 2. The radial quartic at the first valuation layer

Let \(b_0(a)\) be the integral formal solution to the cone
equation on the same residue branch, centered at the true
rational \(a_0\). It exists by the unit derivative, first
at \(v=0\) and then over \(\mathbb Z_p[[v]]\). Since
\(v_p(\lambda)=1\), (1) gives coefficientwise
\[
               b=b_0(a)+\frac{\lambda S^{-3}}{6b_0(a)}
                                          \pmod{p^2}.
\]
In the high-contact case just analysed, \(L_1\) is divisible
by \(p\). At \(v=0\) the section modulo \(p^2\) is therefore
\[
       \text{a polynomial of degree at most 3 in \(S\)}
           +\lambda S^{-1}\frac{\partial_b Q(1,a_0,b_0(a_0))}
                                     {6b_0(a_0)}.
\]
In \(u=S-1\) the coefficient of \(u^4\) has valuation
exactly 1: the first polynomial has no such term, and
\([u^4](1+u)^{-1}=1\). All coefficients of transverse
degree less than 5 already have valuation at least 1
by the preceding cone calculation.

Adjoin a root \(\pi\) of \(\pi^{24}=p\), and write
\(v=\pi^5 V\). Keep \(u\) unscaled. The field valuation is
normalized by \(v_p(p)=1\), also on this extension. Terms
of transverse degree \(1\) through \(4\) now have valuation
strictly greater than 1, and terms of transverse degree at
least 5 have valuation at least \(25/24>1\). Thus
\[
                            p^{-1}\Phi(u,\pi^5 V)
\]
is an integral formal series whose reduction depends only
on \(u\) and has a nonzero \(u^4\) coefficient. Its order
is some \(1\le r\le4\), since the actual source makes the
constant coefficient exactly zero. The coefficient of
\(u^4\) alone suffices; a lower unit coefficient only helps.
This rescaling is entirely in the proof of valuation, not
a change of the observed physical congruence.

## 3. Determinant comparison and attached-prime cost

At any actual matching point, \(v_p(u)\ge2\) and
\(v_p(V)\ge 2-5/24=43/24\): both statements follow directly
from the physical coordinatewise \(p^2\) match and \(s_0\)
being a unit. Apply formal Weierstrass division in the
radial variable \(u\) over the complete local ring
\(\mathcal O_{\mathbb Q_p(\pi)}[[V]]\). Restrictions of the
ambient integer monomials to the actual cell admit remainders
in \(u^i V^j\), \(0\le i<r\), \(j\ge0\), with integral
coefficients. There are at most \(r\) distinct such monomials
in each total degree, and their valuation at each physical
point is at least \(43/24\) times that degree. Cauchy–Binet
as in the fixed-prime proof gives valuation at least
\[
               \frac{43}{24}\frac{h^2}{2r}-O(h)
\]
to any \(h\)-row evaluation determinant. The determinant
itself is an ordinary integer, so fractional intermediate
exponents in the extension cause no integrality issue.

Use the same filtered ambient monomial basis of
\(h=9m-9\) and sum of degrees \(h^2/18+O(h)\).
At the critical native prime the divisibility exponent in
\(M\) is at least \(43h^2/768-O(h)\), which exceeds the
archimedean exponent by \(h^2/2304-O(h)\).
Fix sufficiently large \(m\). All such determinants vanish,
and a nontrivial degree-\(m\) equation cuts the entire
cell to at most \(9m\) points by Bézout.

If the original reduction had order \(\mu\le4\), the
same argument without fractional rescaling (ordinary local
Weierstrass division in a nonzero transverse direction)
already bounds its \(p^2\) cell, as in the linked fixed-prime
proof. This covers every simple-score-ramification cell
with the stated unit conditions.

After choosing the genuine shared chart from its bounded
list through a first triple, these primes attach to the
nonzero actual score \(L\), and the cutoff gives an absolute
\(O_\eta(M^\eta n^3)\) marked shared-curve contribution.
The usual incidence-exceptional first triples can be paid
by their \(O(n^2)\) source budget and the fixed-score
\(O_\eta(M^\eta n)\) partner bound before attaching primes
by nonzero actual gaps. The cases \(v_p(L)=2,3\) at the
critical band are not claimed by this argument.
