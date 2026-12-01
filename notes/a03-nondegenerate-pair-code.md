# A03 — A divisor-injective two-coordinate code for resultant differences

Continue with the notation from a03-resultant-energy-dispersion.md.  For a fixed
cubic
P(X)=aX^3+bX^2+cX+d, a != 0,
put for every marked four-distinct record at scalar level t

X = 3a q + 2b h,

C_t(h) = 3a^2 h^4 + (12ac-4b^2)h^2 - 12at h.

The previous checkpoint proved

36a^2 R = X^2 + C_t(h).                                      (1)

This note isolates the exact additive residual more sharply.

For an ordered pair of records r,r' at the same scalar level define

u = C_t(h)-C_t(h'),
v = X^2-X'^2.                                                 (2)

Then

36a^2(R-R') = u+v.                                            (3)

The two coordinate-zero branches are globally fifth scale.  Away from them,
the map from actual record pairs to (t,u,v) is divisor-injective.

## 1. The u=0 branch is fifth scale

Let m_{t,h} be the marked record multiplicity at scalar level t and ordinary
defect h.  For each fixed t,h, the equation

C_t(H)=C_t(h)                                                  (4)

is a degree-four polynomial equation in H with leading coefficient 3a^2 != 0.
Hence it has at most four integer roots H.

The relation C_t(h)=C_t(h') is symmetric, so its graph on the occupied h rows
has degree at most four in both directions.  By 2AB <= A^2+B^2,

sum_{t} sum_{h,h': C_t(h)=C_t(h')} m_{t,h}m_{t,h'}
<= 4 sum_{t,h} m_{t,h}^2.                                    (5)

The existing joint scalar/ordinary collision budget gives

sum_{t,h} m_{t,h}^2 << M^eta n^5.

Therefore

boxed:  u=0 contributes O(M^eta n^5).                         (6)

This includes h=h', t=0, the even symmetry h'=-h when it occurs, and every
other algebraic coincidence.  No case split is needed.

## 2. The v=0 branch is fifth scale

Write nu_{t,X} for the multiplicity of records with transformed square defect
X.  Then v=0 is exactly

X'^2=X^2, hence X'=X or X'=-X.                                (7)

As in the previous checkpoint, X is the four-point defect of the quadratic
Q(z)=3az^2+2bz.  The Wronskian of P and Q is nonzero, so the coefficient-
uniform two-phase sixth moment, multiplied by the trivial n^2 factor, gives

sum_{t,X} nu_{t,X}^2 << M^eta n^5.

Cauchy handles the opposite-sign pairing.  Hence

boxed:  v=0 contributes O(M^eta n^5).                         (8)

## 3. Nonzero u fixes the row pair up to divisors

Suppose u != 0.  Since

C_t(h)-C_t(h')=(h-h') D_t(h,h'),                              (9)

with D_t an integral cubic polynomial, the nonzero integer d=h-h' divides u.

For every signed divisor d of u put h'=h-d.  The equation

C_t(h)-C_t(h-d)=u                                             (10)

is a cubic polynomial equation in h.  Its leading coefficient is
12 a^2 d != 0.  Thus there are at most three integer h for each signed
divisor d.  Consequently

# {(h,h'): C_t(h)-C_t(h')=u} << tau(|u|) << M^eta.            (11)

The polynomial heights are bounded because |h| is O(M), t is of polynomial
height, and all coefficients of P are fixed or uniformly polynomial-height in
the ambient theorem.

## 4. Nonzero v fixes the transformed square pair up to divisors

If v != 0, then

v=(X-X')(X+X').                                               (12)

Every solution therefore comes from an ordered signed factorization of v.
There are O(tau(|v|)) such pairs (X,X').

For fixed h and X, the equation X=3aq+2bh determines q uniquely if an integer
solution exists.  A fixed (t,h,q)-cell has O(M^eta) actual records because it
fixes R through (1), and the fixed-(t,R) theorem is divisor-sized.

Combining (11)-(12), after epsilon reassignment,

boxed:
for u v != 0,
# {(r,r'): same t and code (u,v)} << M^eta.                   (13)

Thus the code

(r,r') -> (t,u,v)                                             (14)

is divisor-injective on the nondegenerate pair family.

## 5. Support consequence

Let P be any marked same-scalar ordered-pair family and delete the two
coordinate-zero branches.  If its remaining mass is W, then (13) gives

# {(t,u,v) attained on P: uv != 0} >> M^(-eta) W.             (15)

In particular, a genuine scalar eighth excess n^(5+delta) cannot collapse
onto a small menu of the two exact difference coordinates.  Almost every
surviving pair occupies a new integer lattice point (u,v), up to subpower
multiplicity.

At each heavy scalar level the same statement applies to whatever pair mass
survives the fifth-scale global deletion.

## 6. Exact form of the remaining additive obstruction

The raw resultant difference is now only the diagonal projection

36a^2 Delta = u+v.                                            (16)

Hence the unresolved additive-energy problem has been reduced to the
following precise question.

Can the almost-simple true pair-code set

P_t = {(u,v):
       u=C_t(h)-C_t(h'),
       v=X^2-X'^2,
       uv != 0}

place too many of its points on diagonals u+v=constant?

The easy degeneracies u=0 and v=0 are gone, and every individual lattice
point has only divisor-many actual lifts.  Therefore any remaining high
resultant-difference multiplicity must be a genuinely global concentration
of many distinct nonzero pair-code points on the same diagonal.

This is strictly narrower than generic additive energy of an arbitrary
integer set.  It is also compatible with A08's parametric obstruction:
one isolated separated-resultant pair creates only one code point and says
nothing about high diagonal occupancy at one scalar level.

## 7. Interfaces with the parallel workstreams

A02 has classified all real resultant-surface curves of projective degree at
most three and identified degree four as the first genuinely new section.
The row constant C_t(h) above is quartic, so the surviving diagonal
concentration is exactly at that threshold.

A04 has an exact rank-four root-pair kernel and a bilinear rectangle mixed
difference for R.  The current code reduction does not by itself guarantee
enough same-level root-pair rectangles, but it gives a clean target for that
interface: a rectangle or cycle argument only needs to rule out high diagonal
occupancy of the nonzero (u,v) code.

A09's dyadic sparse-moduli large-sieve adaptation can accept arbitrary
resultant modulus sets, but its current denominator mismatch remains.  The
new code suggests a more specific possible transfer target: a large-sieve or
incidence estimate for the diagonal projection u+v on this difference-of-
quartic / difference-of-squares pair set.

## 8. Next target

The next A03 step is to attack high occupancy of u+v=d with u,v nonzero.

The first discriminator is multiplicative: on one fixed diagonal d, the
product uv=u(d-u) is two-to-one as a function of u.  Therefore a fibre with L
distinct code points automatically produces at least L/2 distinct nonzero
products uv.  The question is whether the actual factorization

uv =
[C_t(h)-C_t(h')] [X^2-X'^2]
=
(h-h') D_t(h,h') (X-X')(X+X')                               (17)

can have that much product diversity while preserving same-scalar
root provenance and all already-paid resultant cuts.

If an existing divisor/incidence theorem controls (17), this closes the
additive fibre.  If not, the strongest exact obstruction will be recorded and
the workstream will move to the A04 bilinear-cycle interface.
