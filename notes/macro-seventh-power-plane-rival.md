# Explicit macro rank-three coefficients with no compulsory useful short oblique pair

This is a rival to *forcing the preceding sufficient certificates by
reparameterizing a general balanced carrier*, NOT an example of many
cubic roots, and absolutely not a counterexample to the scalar moment.
It prevents replacing the missing generic argument with an unsupported
assertion that a promising small oblique CRT pair always exists.

Let s tend to infinity through positive integers and put

    t=s^16,   n=s^21,   M~n²,   L=s^14=n^{2/3},
    d=(t^7,(t+1)^7,(t+2)^7).

Use three independent coordinates in [0,L), all of the same length.
All physical steps are ~n^{16/3} and their pairwise gcds are at most
2^7. The full box has physical diameter ~n^6. It is proper, including
after dilation of each side by n^epsilon for any fixed
epsilon < 16/21-2/3=2/21: if v=(v0,v1,v2) is a nonzero coefficient
difference, let e be the first index for which sum_j v_j j^e !=0.
Vandermonde gives e<=2. The leading nonzero term of sum v_j(t+j)^7
has magnitude >= binom(7,e)t^{7-e}, while the remaining terms are
O(||v||_infty t^{6-e})=o(t^{7-e}). The expanded box is still
genuinely proper. In particular it cannot be inside a rank-two box
of volume n^{2+o(1)} (compare growth under permissible sumset dilations).

## 1. An all-normal modulus certificate

Let a=(a0,a1,a2) be a primitive nonzero integer normal, height A,
and let g_a be the greatest integer which divides all d·v for
v in ker_Z a. Equivalently g_a=gcd of the entries of d cross a:
indeed d is a scalar multiple of a mod g exactly when all the minors
vanish mod g, by a primitive Bezout combination for a.
For A=n^{o(1)} (more generally up to a sufficiently small fixed
power of n) we have

     g_a << A^{O(1)} (t+2)^2.                                      (1)

Choose b with a_b !=0, write f_j(T)=(T+j)^7, and take the two
integer polynomials a_b f_j-a_j f_b for j!=b. At a common finite
complex root w, w+b!=0. The two distinct ratios z=(w+j)/(w+b),
z'=(w+k)/(w+b) obey a real affine linear relation with all three
coefficients nonzero, because the numerators and denominator are
three linear forms T+j,T+k,T+b. And |z|=|a_j/a_b|^{1/7},
|z'|=|a_k/a_b|^{1/7}. The two circles in the z-plane have distinct
centers, so meet at most twice (zero-radius cases included). Each
common root is simple for at least one polynomial: at least one
ratio is nonzero, its seventh power has nonzero derivative since
the ratio is a nonconstant Mobius function with no pole at w.
Hence the rational polynomial gcd has degree e<=2.

For completeness an integral polynomial in the ideal of these two
minors of degree exactly e, nonzero leading coefficient, has all
coefficients O((1+A)^C) for an absolute C. The Euclidean algorithm
over Q gives a combination of degree <=7 multipliers equal to the
monic gcd. In the finite coefficient linear system set the degree-e
coefficient to one and all higher ones to zero; a rational basic
solution and Cramer's rule clear one determinant, with all resulting
coefficients bounded by a fixed power of A as the system has bounded
size and entries O(A). The resulting integer combination is a nonzero
constant multiple of the gcd. Its value at t is nonzero: otherwise
d(t) would be proportional to the small primitive a, impossible since
d is primitive and has height ~t^7>A. The integer g_a divides this
nonzero value; its size implies (1).

Two sharper facts:
* For normal parallel to (1,1,1), g_a=O(1). On dividing by (w+1)^7,
  the ratios on the two sides sum to 2 and both have absolute value
  one. Equality in the triangle inequality forces both to be 1, which
  is impossible for a finite w. Nor is w=-1 a common root.
* For ANY small normal in the plane a0-2a1+a2=0 other than the
  projective normal (-1,0,1), g_a<<A^{O(1)}. If a1!=0 the two
  normalized seventh powers are rational real numbers with sum 2.
  Put y=1/(w+1); (1-y)^7+(1+y)^7=2 gives
  y²(21+35y²+7y⁴)=0. The two roots for y² are (-5+-sqrt(13))/2,
  both negative. Thus y is purely imaginary and nonzero; the two
  seventh powers are conjugate and real, so both equal 1, whereas
  |1+y|>1. This is impossible. If a1=0 the plane condition gives
  exactly the exceptional normal (-1,0,1). Its only finite common
  root is -1, and it is simple for (T+2)^7+T^7, so
  g_a << 1+t there.

## 2. All short one-face tests are passed

For every fixed/subpower-height normal the original coefficient box
takes n^{2/3+o(1)} distinct face indices: lower bound by varying one
nonzero coordinate, upper by its coefficient height. If a is not
parallel to (1,1,1), some nonzero small integer tangent direction
v has nonzero sum of coordinates. For instance one of the pairwise
two-coordinate relations for a does, with height O(A).
A central face contains a segment of >>L/A integer steps in that
direction. Its physical span is >=n^{6-o(1)} by the expansion above.
The necessary single-face bounds gamma<=1+2/3 and
f>=5+gamma-2/3 hold: (1) gives gamma<=32/21+o(1)<5/3, and
5+32/21-2/3=41/7<6. For a parallel to (1,1,1), gamma=o(1)
and the face span is >=L |(t+1)^7-t^7|=n^{110/21-o(1)}
(the exponent is 2/3+96/21), above the required 13/3.
We used the *maximal* common face divisor; a smaller divisor cannot
improve these two tests.

## 3. The two-face curvature certificates do not automatically fire either

Take independent short primitive normals a,b of n^{o(1)} height and
any ordinary bounded/subpower-height rational linear coordinate change
implementing them, for instance use a remaining unit coordinate
independent of them. The inverse matrix has height n^{o(1)} as well.
Each index range I',J',H' in its enclosing rectangular box has size
n^{2/3+o(1)}. A central intersection of two fixed labeled faces
has a residual integer line of primitive direction v parallel to a cross b
with n^{o(1)} height; it contains >=L n^{-o(1)} true coefficient sites.
This is a statement about the entire candidate box, not about unknown
occupied roots. Its actual physical span is a lower bound for the
full third-coordinate tolerance Delta used in the CRT/pseudoline
certificate. The two active linear step coefficients are at most
n^{16/3+o(1)}. Test the macro tail X~n².

If v is NOT parallel to (1,-2,1), either sum v_j or sum j v_j is
nonzero, so |d·v|>=t^{6-o(1)} and Delta>=L t^{6-o(1)}.
The necessary coarsening factor C=max(1,Delta X³/|d1' d2'|)
is then >=n^{4/7-o(1)} (2/3+96/21+6-32/3=4/7).
Already the main pseudoline expression (I'J')^{2/3} C^{1/3}
cannot be o(n). This is so even if one ignores all wrap losses.
If the assumed inverse-tail small-width condition itself fails,
the cited certificate is inapplicable for that reason.

If v IS parallel to (1,-2,1), both normals are in the critical plane
of section 1 and cannot both be the sole exceptional direction.
Therefore any eligible q1|g_a, q2|g_b have Q=q1q2<=t n^{o(1)}.
Here |d·v|~t^5 and Delta>=L t^{5-o(1)}=n^{94/21-o(1)}.
Even with arbitrary continuous subdivision ab before residue coarsening,
the main term cubed, after removing (I'J')², has size at least

   max(1,K/Q) max(1,Delta X³/|d1' d2'|)
      >= Delta I' J'/(X² Q) >= n^{22/21-o(1)},

where K is the mixed residual bound |d1' d2'| I'J'/X^5.
More precisely the true mixed oscillation on a full macroscopic
inverse branch is comparable to this K, not merely bounded above,
by the same double-integral sign and a lower bound for |phi''|;
the rectangular full-block certificate uses this global scale.
The arithmetic identity on the exponents is
94/21+4/3-4-16/21=22/21. Only a power <1/3 would permit the
balanced incidence criterion to give n^{1-c} on this scale. Factors
C*=1+eps/Q and the linear terms only increase the displayed budget.
This is a limitation on the proven full-box sufficient test, not a
lower bound for any actual incidence count. A distinct more selective
subdivision using the true occupied set, or a method not using the
present mixed-curvature inequalities, is not excluded.

All comparisons have positive fixed margins and all height losses
above are fixed powers of A, so the same negative certification
continues to hold for A<=n^{c0} for some sufficiently small absolute
c0>0 (with correspondingly bounded third coordinate changes). It
does not cover arbitrary large changes of coordinates. There is no
claim that the box contains n^{1-o(1)} actual cubic values.
