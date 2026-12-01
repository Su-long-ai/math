# A03 — one-power improvement for same-level centered resultant energy

This note upgrades the same-level centered mixed-resultant fibre from the
fourth scale to the third scale away from two globally negligible
degeneracies.

The input that makes the improvement possible already exists on main:
notes/ordinary-square-curve-cuts-at-fixed-cubic-level.md proves that at a
fixed nonzero cubic score, imposing any supplied fixed linear combination of
the ordinary and square defects leaves only M^o(1) n four-distinct actual
blocks.

## 1. Pair moment notation

For an ordered same-sign root pair U=(x,w), put

T(U)=P(x)+P(w),

Phi(U)=phi(x)+phi(w),

phi(u)=3a u^2+2b u,

where P(u)=a u^3+b u^2+c u+d and a!=0.

For integers tau,xi define

A(tau,xi)
=
# {(U_0,U_1):
     T(U_1)-T(U_0)=tau,
     Phi(U_1)-Phi(U_0)=xi }.

All pairs considered below come from actual roots in A.  Allowing repeated
roots only enlarges the upper bounds.

## 2. Fixed nonzero pair shift costs only M^o(1) n

Assume tau!=0 and xi is fixed.

The four roots in (U_1,U_0), with sign pattern ++--, form a four-root block
of exact scalar score tau.  After the usual finite permutation this is the
same +--+ sign pattern used throughout the repository.

The second condition

Phi(U_1)-Phi(U_0)=xi

is exactly a fixed mixed additive label

G=A_0 H+B_0 Q

in the ordinary/square defect plane.  Here B_0 is nonzero because Phi has
quadratic leading coefficient 3a.

Section 2 of
notes/ordinary-square-curve-cuts-at-fixed-cubic-level.md,
applied to the line G=xi, gives

# {four-distinct solutions contributing to A(tau,xi)}
<< M^eta n.                                                   (1)

The theorem is uniform for every fixed integral cubic after integral
depression, exactly the present setting.

It remains to allow coincidences between U_0 and U_1.  Each U_i itself has
two distinct endpoints on the four-distinct record branch.  If the two
unordered pairs coincide then tau=xi=0, excluded here.  Otherwise a repeated
cross endpoint leaves one common actual root, chosen in at most n ways.
The other changed endpoint pair has prescribed nonzero quadratic-potential
difference xi.  Since

phi(r')-phi(r)
=
(r'-r)(3a(r'+r)+2b),

it has only M^eta actual lifts.  There are only finitely many repetition
patterns.  Hence

boxed:
A(tau,xi) << M^eta n
for tau!=0 and xi!=0.                                        (2)

In fact (1) covers arbitrary xi on the four-distinct piece; the nonzero xi
is what makes the repeated-root cleanup immediate and is exactly what is
needed for nonzero centered W.

## 3. The zero cubic-shift sector is globally fourth scale

For tau=0, do not seek a pointwise bound.

Let

r_P(S)=# {(x,w) in A^2: P(x)+P(w)=S}.

Then

sum_S r_P(S)^2
=
integral |F(alpha)|^4 d alpha
<< M^eta n^2,                                                (3)

by the standard binary fourth-moment bound.

Therefore the number of ordered pairs of four-root records for which the
outer pair cubic shift is zero and the inner pair cubic shift is also zero is
at most

boxed:
M^eta n^4.                                                    (4)

For two records on the same exact scalar level, outer and inner cubic pair
shifts are equal.  Hence tau=0 is precisely a subfamily of (4), and may be
discarded at fourth scale before any centered-W analysis.

## 4. Fixed quadratic pair increment has total mass M^o(1) n^2

For every xi,

D_Phi(xi)
=
sum_tau A(tau,xi)

counts pair-pairs with prescribed quadratic-potential difference.

Checkpoint 4 proved, by the divisor-Sidon property of phi(A),

boxed:
D_Phi(xi) << M^eta n^2.                                      (5)

This estimate includes all cubic shifts.

## 5. Fixed nonzero centered W now has only third-scale mass

Take two four-root records r_0=(U_0,V_0), r_1=(U_1,V_1) on the same exact
scalar level.

Put

tau=T(U_1)-T(U_0)=T(V_1)-T(V_0),

xi =Phi(U_1)-Phi(U_0),

zeta=Phi(V_1)-Phi(V_0).

Checkpoint 6 gives the exact centered label

W_square=-xi zeta.                                           (6)

Fix W!=0.  Then xi,zeta are both nonzero.  Remove the tau=0 sector using
(4).  For one signed factorization

xi zeta=-W,

the remaining number of same-level record pairs is bounded by

sum_{tau!=0} A(tau,xi) A(tau,zeta)

<= (max_{tau!=0} A(tau,xi)) sum_tau A(tau,zeta)

<< M^eta n * M^eta n^2
<< M^eta n^3.                                                (7)

The nonzero integer W has only divisor-many signed factorizations at
polynomial height.  After epsilon reassignment,

boxed:
N_same^*(W) << M^eta n^3,
W!=0, tau!=0.                                                (8)

This improves checkpoint 4 by one full power of n.

## 6. Both excluded degeneracies are only fourth scale

Checkpoint 4 already proved that the entire same-level W=0 branch is

O(M^eta n^4).                                                 (9)

Equation (4) gives the same bound for tau=0.

Thus the union of the two exceptional sectors

W=0 or tau=0

has total mass

boxed:
O(M^eta n^4).                                                (10)

At any hypothetical scalar eighth excess above n^5 this is negligible by a
full power.

## 7. Improved exact support and energy

Let T_same be any same-level ordered record-pair mass after arbitrary positive
marking.  Remove the exceptional mass (10), and write T_nd for the
nondegenerate remainder.

From (8),

boxed:
# {nonzero exact W_square attained}
>> M^(-eta) T_nd/n^3.                                       (11)

Also

boxed:
sum_{W!=0} N_same^*(W)^2
<< M^eta n^3 T_nd.                                          (12)

Including the exceptional sectors adds only O(M^eta n^8) to the square
energy.  Therefore whenever T_same>=n^(5+epsilon_0),

sum_W N_same(W)^2
<< M^eta n^3 T_same.                                        (13)

For the full scalar collision family T>=n^(5+delta),

boxed:
# supp(W_square) >= n^(2+delta-o(1)).                        (14)

For the retained marked heavy family, whose same-level pair mass is at least
n^(5+delta/2-o(1)), one already gets

boxed:
# supp_marked(W_square) >= n^(2+delta/2-o(1)).               (15)

The latter is particularly relevant because the real first-prime scale is
p=n^(2-o(1)): the exact centered support now exceeds one full first-prime
residue space by a fixed power.

## 8. Interaction with first-prime saturation

Checkpoint 7 says that on an actual upper dyadic band almost every genuine
first-prime layer is heavy-rich, with baseline-size marked edge mass.

The new third-scale fixed-W theorem says that, after pooling same-level
collisions across those colors, the centered exact label has support strictly
larger than p by a fixed power.

This still does not imply p divides W or force a contradiction inside one
prime color.  However the exponent barrier has moved:

- old same-level fixed-W fibre: n^(4+o(1));
- new nondegenerate fixed-W fibre: n^(3+o(1));
- old heavy marked W support: n^(1+delta/2-o(1));
- new heavy marked W support: n^(2+delta/2-o(1)).

Thus any surviving cross-prime theorem may now lose nearly one full power of
n more than before and still close at the first-prime scale.

## 9. Next

Use the improved exact energy together with the nearly saturated first-prime
layers.

The immediate quantitative test is the residue collision sum

sum_p sum_{r mod p} N_{p,r}^2

for the genuine same-level p-colored family.  Exact-equal W collisions now
cost n^(3+o(1)) per total record-pair mass rather than n^(4+o(1)).
The remaining unequal-W contribution should be audited against the bounded
number of first-range prime divisors of W-W'.

If that aggregate upper beats the lower supplied by checkpoint 7, the A03
line closes into a cross-prime contradiction; otherwise the resulting
exponent deficit is the precise final A03 blocker.
