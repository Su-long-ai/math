# A real tangential determinant on coefficient-native surfaces

This is a second actual-point cut at the balanced macro scale, including
the positive-definite sphere example that the mirror Newton estimate
alone does not handle. Keep the notation of the two preceding notes.
Assume the intrinsic component is cut out on the cubic graph by
a coefficient-only H(k1,k2,k3)=0 of ordinary degree m, irreducible
on the graph. Equivalently one may assume H is absolutely irreducible
and P(x)-B-d.k remains irreducible over the coefficient surface's
function field. This hypothesis checks that a second equation will
really cut down the component and not merely select it out of a
reducible cubic preimage. All irreducible coefficient quadrics satisfy
the cubic field condition: over Qbar(z), z=B+d.k, the generic fiber of
the quadric map to z is a plane curve of degree at most two. The degree
of its relative algebraic constant extension is at most two (distinct
conjugate geometric components each have degree >=1). A cubic root
would generate a degree-three algebraic subextension of Qbar(z).
The constant-z case is only an affine plane, already treated earlier.
The same argument works for any surface with geometrically irreducible
generic z-fiber. Heights are polynomial as before.

In the original full integer-coefficient lattice make, if desired,
any bounded unimodular coordinate change (constant costs only) and
translate the coefficients so their ranges are O(L). Let D=|d1|
remain comparable to n^(16/3), and require the ratios d2/d1,d3/d1
bounded. Put
     
 Aold=[k3^m]H,    s0=k1+(d2/d1)k2+(d3/d1)k3,
 Anew=[k3^m]H(s0-(d2/d1)k2-(d3/d1)k3,k2,k3).

In geometric terms Aold evaluates the top form on the old k3 direction
and Anew on the new k3 direction tangent to d. Assume both are
nonzero. If, for fixed slack tau>0,
     
  |Aold/Anew| [U^3 L / D]^m <= n^(-tau),                         (1)

all true points in the short root bin lie on bounded-degree curves.
This uses only integer columns and Archimedean changes of basis; no
prime power must be good for the earlier projected auxiliary surface.

**Proof.** Take integer evaluation columns
     
   x^a k1^i k2^j k3^e,    0<=a<=2, 0<=e<m, i+j+e<=W,

with W a sufficiently large fixed constant. They are linearly
independent on the intrinsic surface: 1,x,x^2 are independent over
its coefficient function field, and the remaining coefficient
monomials are standard mod H with leading k3-term of degree m.
The value of this coefficient is constant. More explicitly choose
graded lex order selecting pure k3^m as leading among top terms.

Replace k1 by s0 in each block of fixed a. The new columns are
also a basis for the same filtered coefficient ring. The absolute
ratio new/old of square evaluation determinants is exactly
    |Anew/Aold|^(3 binom(W-m+3,3)).
Indeed on all polynomials in three coefficient variables of degree
<=W the triangular shear has determinant 1. Append the ideal
multiples H times the complete monomial basis of degree <=W-m
to each collection of standard quotient monomials. In old coordinates
the determinant of this combined basis in full monomial coordinates
is, up to sign, Aold^binom(W-m+3,3), by polynomial leading terms;
in new coordinates it is Anew to the same power. The change on the
ideal-multiplier monomials also has determinant 1. Take the
quotient and then all three a-blocks. This sign of the ratio can
also be checked when m=W=1.

On genuine points s0=(P(x)-B)/d1 exactly. For each j,e the new
univariate columns x^a s0^i, with all 0<=a<=2 and consecutive i
from zero, are an entire basis of polynomials of degrees
0,1,...,3(W-j-e)+2. Replacing them by short-centered monomials
(x-x0)^(3i+a) gives the exact triangular determinant factor
(prod |lc P/d1|^i) for the new determinant relative to the integer
centered monomials. No large X^2 U enters: it is the full set
of the three consecutive powers that permits the cancellation.
Upper bound the latter columns by U^(3i+a) L^(j+e) (fixed constants
in widths and factorial determinants are harmless for fixed W).
Summing i and j over the triangle at fixed e<m and all three a,
their leading sums are both m W^3/2+O_m(W^2); the sum of e or a
is O_m(W^2). Thus in the log_n scale the upper bound on any original
integer determinant is
  (W^3/2)[m log_n(U^3 L/D)+log_n|Aold/Anew|]+O_m(W^2),
allowing the fixed polynomial height cap in the last O-term.
Condition (1) forces zero. Hence the independent monomials furnish
a second relation genuine on the intrinsic surface, for all selected
points simultaneously. Polynomial heights and the previously proved
true-root curve count finish the conditional claim.

At U=n^(4/3-s) the available angular-loss budget is
|Aold/Anew| < n^(m(2/3+3s)-tau). For each sphere
k1^2+k2^2+k3^2+linear+constant=0, both finite coefficients are
comparable to one, since Anew=1+(d3/d1)^2 and Aold=1. The same holds
for a positive-definite quadratic form whose eigenvalue ratio is
bounded or grows more slowly than this budget. A geometric fact
about the cubic over an irreducible quadratic is still required as
in the first paragraph; merely writing three monomial copies on a
component where x already has smaller degree would be invalid.
This method does not establish a uniform angular margin for a
general near-tangent indefinite or reducible top form.
