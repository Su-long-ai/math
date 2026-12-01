# Two anisotropic uses of the finite determinant staircase
These are genuine nonperturbative but conditional regions, not a
classification of all unbalanced three-dimensional score boxes. Write
L_min=n^u,L_mid=n^b,L_long=n^v up to negligible powers, u+b+v=2,
0<u<=b<=v<=1, shell X=n^(2-o(1)). Near-linear occupancy permits the
prior total-gcd and scalar coset reductions; results with q_face=n^o
explicitly use that additional assumption. Number-theoretic heights
are controlled by full actual affine rank as in the main balanced note.

## A. Long coordinate has maximum physical span
Suppose Y=|d_long|L_long=max_j|d_j|L_j>=n^(6-o(1)), and v-u<2/3
(or <=2/3 within a fixed tiny-scale margin). Shear coefficients by
replacing each other stride d_j by d_j-round(d_j/d_long)d_long and
compensating in k_long. Its global length stays O(L_long) because
those j with nonzero rounded multiplier contribute O(Y/|d_long|).
Now every other stride has magnitude <=|d_long|/2. In an actual
U=n^(4/3-s) bin the exact real k_long' interval has length
 O(L_mid+X²U/|d_long|)=n^(max(b,v-2/3-s)+o(1)); in particular it
is <=n^(b+o(1)) at all scales used below. This uses the actual true
root bin; it does not replace the original long width in the finite
chart determinant. In the new integer coordinates the full coefficient
image degree is unchanged by the invertible linear shear. Thus the
unparameterized affine curve bound L_max^(1/6) really does become
n^(b/6+eta) for the FULL local box, with no generic elimination of
exceptional points at infinity. The f=3 line exception contributes
<=n^(b/6+eta) by the complete-AP bound of the large-stride note.

For spatial polynomial curves the primitive adjugate identity applies
coordinatewise: at the dominant physical coordinate i multiply by L_i.
Products in the other two coordinates contribute L_j L_k, so the
right side of the upper bound is X² prod L/Y=O(n^o), not L_max².
For a coefficient plane of primitive integer normal beta use the
Euclidean metric in coordinates k_j/L_j. Its scaled normal is
 (L_j beta_j), and the minimum nonzero lattice area for two divided
differences is a fixed-denominator multiple of |(L_j beta_j)|/prod L.
The earlier physical cubic estimate becomes
 m^5 << W prod L /(X |(L_j beta_j)|),  W<=U,
if quadratic and cubic coefficient vectors are independent; higher
polynomial degree E>=4 likewise gives m^(E+3)<<W² prod L/(X²
|(L_j beta_j)|). One may use either global anisotropic lengths or
the smaller real-local ranges. If beta is NOT the shortest coordinate
normal, |(L_j beta_j)|>=n^b; otherwise the curve lies in one fixed
shortest-coordinate slice. For that case the other two axes include
the physical dominant one with span Y. The fixed-modulus state argument
in `unbalanced-short-axis-two-dimensional-slices.md` gives effective
q_face=gcd(d_mid,d_long)<=n^(1+u+o(1)) on the alleged near-linear
branch, and the 2D primitive-volume inequality there gives m³<<
q_face X L_mid L_long/Y=o(1) for the independent planar cubic.
The gcd is invariant under the long-axis shear. The rank-one top-pair
exception k_i=lambda_i P(x)+mu_i x+nu_i need not use that inequality:
using separated integer AP gaps its m³<<W n^b/X (true local widths),
which is at most n^(b/2+o(1)) when v<=1. Thus the total curve-cost
exponent at fine scale s can be taken as
                  C(s)=max(b/6,(4/3-s-b)/5).
The scaled-plane degree >=4 term (2/3-2s-u)/(E+3) is harmless even
when <=0 is not automatic; at the three explicit shapes it is below
b/6 (and under every v<=1 feasible shape, b>=(2-u)/2 and b>=1/2).

For the scalar radial norm lower use a generic bounded integer
direction e after the shear. Its score d.e has size comparable to
|d_long| and detects the nonzero integer top form. The unscaled
radial T0 is X³/|d_long|=n^(v+o(1)) for Y~n^6, and the actual
coarse excursion T0 U0/X is <=n^u by v-u<=2/3. Thus the coarse
deficit is (2/3)(N-1)-max_i(2i+v m_i), rather than the worsened
short-axis lower exponent u. When Y is larger the same injection
k_elim^floor(d/3) in the finite volume cancels the drop n^-c m_i
in that lower. Full global volumes are exactly those of the balanced
staircase at Y~n^6: for coefficient total degree j, the three average
exponents agree and only prod L and Y remain. Thus with previous
rarity rho one can charge good bins whenever
      s < min(1/3-b/6+rho, 1/12+b/4+5rho/4).
The complete Fraction certificate `verify_dominant_long_anisotropic_staircase.py`
checks all weights up to its own complete-space cap at each of the three
quantitatively anisotropic examples (u,b,v)=(.3,.8,.9),(.4,.7,.9),
(.5,.6,.9), giving respective whole-space caps 22,21,18. Thus each
physical-long-dominant family excludes near-linear occupancy. All
thresholds in the scripts are separated by fixed margins. Small open
neighborhoods can also be obtained by the same monotone inequalities.

Independently of which physical axis is used for the determinants,
long-coordinate shear MAY be performed for subsidiary curve counting
alone, even if its global resulting coefficient length expands. On an
actual small bin its true range is still O(L_mid+X²U/|d_long|).
Therefore the full local b/6 generic-curve saving works whenever
|d_long|>=n^(16/3-s-b+o(1)). This observation alone does not increase
the coarse radial gain of the axis used for that determinant.

## B. Second determinant directly on each short-coordinate slice
An independent range includes ALL shapes 1/4<=u<=7/20, v<=1,
provided the other two axes have physical span Y2>=n^(6-o(1)) and
q_face=gcd(d1,d2)=n^o(1). This covers e.g. (.3,.8,.9) even if it
is the middle rather than long face coordinate that dominates. It does
not remove a polynomial-size pair gcd; face multiplication-lattice
saturation costs q_face^O_w(1), unlike whole-space dets.

In one slice let h0=(4+u)/3, refine in root bins U=n^(h0-s) on
its two-dimensional graph. The full canonical dimension and determinant
are R_w=sum_(a,m)(m+1), t_w=sum_(a,m)(m+1)[a h0-(a+3m/2)s],
a=0..2, a+3m<=w. The diagonal proof is exactly the two-axis one in
the previous slice note. The quotient determinant (now on a curve)
either gives a proper independent polynomial and O(1) distinct roots
by Bezout or small local norm at the finite threshold
 (t_w-t_(w-d))/R_(w-d); anomalously small norms enjoy the same
fixed-coarse, single-variable Remez bound. No growing-weight limit
is used in the numerical certificate. For coarse jets use anisotropic
radial directions e_j=L_j v_j in fixed bounded normalized variables.
A weighted-coefficient form has size >=c n^(b m_i) somewhere in a
fixed cone with |d.e|~Y2, by fixed-degree real polynomial norm
interpolation on an open subbox. This gives the worst coarse deficit
 ((2-u)/3)(N-1) - max_i(2i+b m_i).
For Y2 larger than n^6 the extra denominator improves the quotient
threshold by (K_w-K_(w-d))/R_(w-d) times log_n(Y2/n^6), and this
coefficient is >=floor(d/3) as before. The height loss on the coarse
radial lower is no larger. Subpower pair gcd is precisely enough
for the finite-weight saturation correction used here.

There are n^(u+2-h0+s+o(1)) such bins across ALL slices, so a level
with previous bad fraction n^-rho can afford good O(1) counts when
 s < (1-2u)/3+rho. For a native curve of weight d, the complete
coefficient projection norm has degree d counting its field degree f:
substitute k scaled by R and x roots of P(x)=O(R); top monomial weight
has leading norm of degree d with nonzero top (d.k)^i H_(i,m)^3.
Thus the irreducible coefficient curve degree e satisfies d=f e.
For generic bounded integral t in FULL FACE coordinates, (x,t)
generates the true function field and has degree in x exactly d;
the rectangular curve theorem gives O(n^(v/d+eta)) per bin without
specializing to rational x. Hence d>=11 costs strictly less than the
worst coarse budget 1/10 at v<=1; take the original coarse s0 tiny.
Weights 1,2 force x constant. For d=3..10 `verify_rank_two_slice_staircase.py`
checks every profile including coefficient-only; its worst constants are
h0<=1.45, (2-u)/3<=7/12, b>=.65, and local good allowance >=1/10.
It either terminates with a negative full determinant of smaller weight,
a direct v/d charge on the rare set, or at d=3 with rho>1+u, bounding
the remaining integer intervals by n^(2+u-rho+o(1)). The last s=1.373
is below min h0=17/12. The corresponding trace is
`rank-two-slice-staircase-verification.txt`.
