# A03 — near-bijection between triple first-prime colors and two achieved resultant differences

Status: PROVED cross-workstream interface.

Combine:

1. A01's rich-triple theorem: on a generic rich outer triple
   U=(U_0,U_1,U_2), the common-neighbor set has size n^(2-o(1)); after
   deleting n^(1+o(1)) repeated-color neighbors, the ordered first-prime
   triple
   P(V)=(p_0(V),p_1(V),p_2(V))
   has fibre M^o(1).

2. A03 checkpoint 15: outside O(n^5) outer triples, the exact achieved
   resultant-difference pair
   D(V)=(D_01(V),D_02(V))
   has absolute physical fibre at most 6.

Since A04 supplies n^(6-o(1)) rich outer triples, both properties hold
simultaneously on n^(6-o(1)) of them.

The consequence is stronger than separate support statements: on every such
fan, prime-triple space and two-resultant space are joined by a bipartite
relation of subpower operator norm.

## 1. The good common-neighbor set

Fix one rich outer triple satisfying the checkpoint-15 generic conditions.

Let N(U) be its common marked-neighbor set. Delete:

- repeated-prime neighbors from A01;
- the fixed finite exceptional first-prime branches used by the prime-triple
  theorem.

A set

V_good subset N(U)

of size

|V_good|=n^(2-o(1))                                 (1)

remains.

For every V in V_good define

D(V)=(D_01(V),D_02(V)),

Pi(V)=(p_0(V),p_1(V),p_2(V)).

## 2. Degrees on the two sides

Checkpoint 15 gives

boxed:
# {V in V_good : D(V)=d} <= 6                    (2)

for every exact achieved pair d.

A01 gives, after epsilon reassignment,

boxed:
# {V in V_good : Pi(V)=pi} <= M^eta              (3)

for every ordered prime triple pi.

Therefore both supports are maximal:

|D(V_good)|=n^(2-o(1)),
|Pi(V_good)|=n^(2-o(1)).                           (4)

## 3. Bipartite incidence matrix has subpower operator norm

Let B be the multiplicity matrix indexed by exact resultant pairs d and
ordered prime triples pi:

B(d,pi)
=
# {V in V_good : D(V)=d, Pi(V)=pi}.

Its total mass is |V_good|.

By (2),

sup_d sum_pi B(d,pi) <= 6.                         (5)

By (3),

sup_pi sum_d B(d,pi) <= M^eta.                     (6)

Schur's test therefore gives

boxed:
||B||_{l2(Pi)->l2(D)}
<= sqrt(6) M^(eta/2).                              (7)

Thus changing between the two coordinate systems costs only a subpower
factor, not a physical factor n.

## 4. Pushforward inequalities for arbitrary complex weights

Let c_V be arbitrary complex coefficients on V_good.

Push them to resultant space:

C_D(d)=sum_{V:D(V)=d} c_V.

By Cauchy inside the fibres (2),

boxed:
sum_d |C_D(d)|^2
<= 6 sum_V |c_V|^2.                               (8)

Push them to prime-triple space:

C_Pi(pi)=sum_{V:Pi(V)=pi} c_V.

By (3),

boxed:
sum_pi |C_Pi(pi)|^2
<= M^eta sum_V |c_V|^2.                           (9)

The joint code is even sharper:

C_joint(d,pi)
=
sum_{V:D(V)=d,Pi(V)=pi} c_V,

and every joint fibre is at most six, so

boxed:
sum_{d,pi}|C_joint(d,pi)|^2
<= 6 sum_V |c_V|^2.                               (10)

These estimates retain complex signs; they are not positive-incidence
statements only.

## 5. Incidence energy

Let deg_D(d) and deg_Pi(pi) be the two degree sequences of the relation.
Then

sum_d deg_D(d)^2 <= 6 |V_good|,                   (11)

sum_pi deg_Pi(pi)^2 <= M^eta |V_good|.            (12)

Thus the relation has near-diagonal energy on BOTH sides.

This is an almost-matching at exponent scale.

## 6. Impact

The recent A01 triple-prime / second-eliminant route proved that both
coordinates are broad. The present result strengthens the interface:

> any Hilbert-space large-sieve or character estimate proved in the
> prime-triple coordinate can be transferred to the achieved
> two-resultant coordinate, and conversely, with only M^o(1) loss.

There is no remaining n-sized physical lifting penalty between these two
descriptions on a generic rich fan.

This is useful for the signed problem because:

- the three genuine prime colors are the natural denominator variables;
- the achieved resultant pair is the natural A03 arithmetic variable;
- the incidence matrix between them is already an l2 contraction up to
  subpowers.

What remains is an ANALYTIC estimate on one side of this near-bijection,
not another fibre theorem.

## 7. Saturation clarification

Checkpoint 9 showed that A04's raw second eliminant contains the original
scalar score squared after pullback. That prevents interpreting p|K as an
independent second modulus.

It does NOT invalidate A01's support count at a fixed achieved pair:
a nonzero integer K(d_1,d_2) still has only subpower many first-range prime
divisors.

The direct six-fibre theorem simply makes the support and l2 interface
stronger and independent of that eliminant.

## 8. Next

Search for a Hilbert-valued three-prime large sieve that can act on
C_Pi(pi), or derive one from repeated CRT orthogonality.

Because (7)-(10) remove all physical lifting losses, any remaining power
deficit can now be stated entirely as a prime-triple analytic inequality.
