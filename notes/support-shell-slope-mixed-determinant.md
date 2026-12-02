# A shell-plus-slope determinant eliminates the degree-three Kummer carriers

This refines the [pure common-Kummer inverse](support-pure-kummer-positive-genus-carrier.md).
The genuine local supplier, actual \(p,t,q\), and its four pads
are unchanged. This is an exact characteristic-zero carrier
bound applied only after the original-prime roster, not a
count on a replacement-prime fibre.

## Mixed shell and rational parameter

Let \(C\) be an irreducible bounded-degree polynomial-height
exact curve of genuine labels \((a,\alpha)\), \(\alpha=m/h\),
at fixed \(t\ne0\). Write \(d=\deg_a F\) for the degree
of \(\alpha\) on the normalization. The actual shell
coordinates
\[
                  (a,U,V)=(a,a\alpha,(a-t)/\alpha)
\]
are integral, of size \(O(M^L)\) with \(L=3\) for the true
cubic, and their projective curve image lies in the split
quadric \(UV=a(a-t)\) (homogeneously \(UV=a(a-tW)\)).
Let \(D\) be its projective degree. Keep also the independent
literal height bound \(H(\alpha)\ll M^{C_0}\), with \(C_0=1\)
for the true gap ratio. We claim, for fixed degrees and
positive \(L,C_0\),
\[
 \#\{\text{such actual labels on }C\}
  \ll_\varepsilon M^{\tau+\varepsilon},\qquad
 \tau=\inf_{0\le z\le1}
     \left(\frac{L z^2}{D}+\frac{2C_0(1-z)}{d}\right).
\]
Assume the shell is the birational image given by these
formulas and that \(a,\alpha\) are nonconstant; constant
coordinates were paid in the previous inverse. A
geometrically reducible \(\mathbb Q\)-irreducible curve
has only boundedly many rational points at component
intersections, so work with the geometrically integral
normalization.

Let \(H\) be the pole divisor of the shell embedding.
At every point of the normalization its order is the
maximum of the pole orders of \(a,U,V\); it has degree
\(D\). Choose a rational number \(c\) of bounded height
avoiding the \(\alpha\)-images of the finite support of
\(H\). Set \(\lambda=1/(\alpha-c)\). Then the pole divisor
\(J\) of \(\lambda\) is disjoint from \(H\), regardless
of how many old pole orders actually cancelled at the
virtual corners. Omit the boundedly many finite points
at this exact \(\alpha=c\). The rational height of
\(\lambda\) is still \(O(M^{C_0})\).

Write \(W_i\) for the restrictions to the curve of
polynomials in the three shell coordinates of total
degree at most \(i\). Its Hilbert function is
\(\dim W_i=Di+O_D(1)\); for the split quadric one may
compute this directly from the ruling degrees and the
\((i,i)\)-sections, subtracting the sections divisible
by the curve's defining ruling-bidegree section. Choose a filtered
basis of \(W_K\) from the shell monomials. Summation
by parts shows that the sum of its degrees is
\(DK^2/2+O_D(K)\). Its functions have poles at most \(KH\).

Next take
\[
       Z_B=\operatorname{span}_{\mathbb Q}
       \{a^j\lambda^i:0\le j<d,\ 0\le i\le B\}.
\]
Because \(a\) generates the degree-\(d\) function field
over \(\mathbb Q(\lambda)=\mathbb Q(\alpha)\), its
dimension is \(d(B+1)\). Its poles are at most
\((d-1)H+BJ\). The disjoint support of \(J,H\) gives
\[
       W_K\cap Z_B\ \subseteq\mathcal L((d-1)H),
\]
a bounded-dimensional space, independently of \(K,B\).
Consequently there are \(r=DK+dB+O(1)\) independent
functions: the full filtered shell basis, plus selected
extra monomials from \(Z_B\).

## Exact determinant bookkeeping

For \(r\) actual labels clear each row of their
evaluation determinant by the denominator of
\(\lambda\) to power \(B\). This is now integral.
The archimedean exponent in \(M\) is at most
\[
     L DK^2/2+C_0 B r+O_{D,d,L,C_0}(K+B)
\]
up to constants depending on fixed \(K,B\).
The first term comes from the filtered shell basis;
each extra \(a^j\lambda^i\) costs
\(M^{C_0B+Lj}\) with \(j<d\).
There is no multiplication of the shell degrees into
the rational row denominator.

At an auxiliary prime \(\ell\), exclude divisibility
of the numerators/denominators needed for \(\alpha\)
and \(\lambda\), and use a smooth affine residue class
of the exact curve expressed in \((a,\lambda)\).
On this class \(a,U,V,\lambda\) are all integral
analytic functions of one parameter: the inverse
Möbius map and the reciprocal defining \(V\) have
unit denominators there. Thus the determinant has
valuation at least \(\binom r2\), as in the
[earlier mixed determinant](support-mixed-integral-rational-branch-carrier-bound.md).
Row multipliers are \(\ell\)-units. Every exact smooth
point fails at only boundedly many auxiliary primes
of polynomial size, since each nonzero derivative
numerator and all excluded point denominators have
polynomial height. A fixed finite prime set of the
desired size therefore covers all smooth points;
exact singular points are bounded by Bézout.

For \(z\sim DK/(DK+dB)\), the ratio of the archimedean
exponent to \(\binom r2\) is
\(Lz^2/D+2C_0(1-z)/d+o_{K,B}(1)\).
Choose large fixed \(K,B\) in optimal proportions
and primes at slightly larger exponent. Each residue
class then forces one nonzero combination of the
independent functions to vanish. After substituting
\(U,V,\lambda\) it is a bounded-degree rational
function on the plane carrier, not identically zero.
Clearing bounded-degree denominators and using Bézout
bounds the class by \(O(1)\) points. The number of
residue classes of the primitive curve is \(O(\ell)\).
This proves the displayed exponent with arbitrary
fixed slack. None of these auxiliary primes enters
the original list of actual q incidences.

## Consequence on the exact Kummer carrier

Take \(L=3,C_0=1\), \(M=n^{2+o(1)}\).
The earlier inverse had already paid genus zero, all
\(d\ge4\), and all shell degrees \(D\ge6\).
A surviving positive-genus curve with \(d=3\) must
have \(D=5\): the other ruling's degree \(D-d\)
must be at least two. For \(D=5,d=3\) the new
exponent at \(z=5/9\) is exactly \(13/27<1/2\).
For example \(K:B=3:4\) realizes that limit.
Therefore **every** \(d=3\) survivor costs
\(n^{26/27+o(1)}\), below even the linear scale.

The remaining rich case can now only have \(d=2\).
It is a genuine degree-two primitive-gap ratio on an
integral shell quartic of ruling degrees \((2,2)\),
or an integral shell quintic of ruling degrees
\((2,3)\) in the convention that the first map is
\(\alpha\). The normalization has genus one or two.
The proof here gives respectively the shell exponent
\(2/3\) or \(7/12\), not \(1/2\), and does not pay
those cases. The verified genus-one true two-mark
fixture in the previous note stays within this
remaining range. No unrestricted overlap or scalar
eighth bound is claimed.

For a conditional short primitive-gap variant the
same exponent changes by substituting \(C_0<1\).
At \(D=4,d=2,L=3\) this reaches \(1/2\) when
\(C_0\le(3-\sqrt3)/2\), and at \(D=5,d=2,L=3\)
when \(C_0\le(6-\sqrt6)/5\). This is an actual
primitive-gap height hypothesis, not a restriction
on the individual fixed cubic root height.

[Exact finite Hilbert counts and optimized exponent arithmetic](../experiments/check_support_shell_slope_mixed_determinant.js).
