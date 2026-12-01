# A03 — exact colored amplification and the remaining n^3 outer-coordinate deficit

Status: PROVED normalization / deficit ledger.

Checkpoint 21 gives a global l2 operator bound for a fixed ordered
prime triple.  This note amplifies the actual one-prime signal into exactly
that colored shared-inner object and computes the remaining exponent.

At one common high-frequency point alpha, use the genuinely prime-split
scaled edge coefficients

c_{p,UV}(alpha)
=
n^2 times the retained p-marked Fourier atom.

Every atom has modulus at most one.

For the n^(2-o(1)) good first primes,

F_p(alpha)
=
sum_{U,V} c_{p,UV}(alpha)

satisfies

|F_p(alpha)| >= n^(2-o(1)).

The corresponding shared-inner prime-triple sixth moment has lower bound

n^(8-o(1)).

The global triple-prime colored fan operator from checkpoint 21 gives the
upper bound n^(11+o(1)) with current information.

Thus the exact remaining pointwise deficit is THREE powers of n.

Those three powers are exactly the three independent outer-pair choices
left after fixing (V,p_0,p_1,p_2).

No further inner/resultant fibre theorem can remove them.

## 1. The one-prime l2 signal

Let

F_p=sum_V f_p(V),

where

f_p(V)=sum_U c_{p,UV}.                            (1)

On the common high set supplied by the one-prime inverse,

#P_good=n^(2-o(1)),

and

|F_p|>=n^(2-o(1))                                 (2)

for every good p after the n^2 scaling.

Therefore

boxed:
Q
:=
sum_p |F_p|^2
>=
n^(6-o(1)).                                       (3)

## 2. First Cauchy: move the l2 mass to inner vertices

There are at most

N=n^2

inner pair vertices.

For each p,

|F_p|^2
<=
N sum_V |f_p(V)|^2.

Summing p gives

A
:=
sum_V sum_p |f_p(V)|^2
>=
Q/N.

Hence

boxed:
A>=n^(4-o(1)).                                    (4)

## 3. Power mean: the exact colored fan sixth moment

Put

a_V=sum_p |f_p(V)|^2.

Then

sum_V a_V=A.

By power mean,

sum_V a_V^3
>=
A^3/N^2.

Using (4),

boxed:
M_col
:=
sum_V
(
 sum_p |f_p(V)|^2
)^3
>=
n^(8-o(1)).                                       (5)

Expanding the cube,

M_col
=
sum_{p_0,p_1,p_2}
sum_V
|
 f_{p_0}(V)f_{p_1}(V)f_{p_2}(V)
|^2.                                              (6)

And expanding each f,

f_{p_0}(V)f_{p_1}(V)f_{p_2}(V)
=
sum_{U_0,U_1,U_2}
product_i c_{p_i,U_iV}.                           (7)

Thus (5) is EXACTLY the coordinatewise same-prime-triple colored fan Gram
object singled out in checkpoint 20.

No uncolored fan Gram or post-hoc color insertion is involved.

## 4. Use the global colored fan operator

For a fixed pairwise-distinct prime triple pi, checkpoint 21 gives

||T_pi||_op^2
<=
n^(3+o(1)).                                       (8)

The coefficient vector on the outer-triple side of (7) is the all-ones
vector restricted to active columns.

Let K_pi be the number of active outer triples for that pi.

Then

sum_V
|
 f_{p_0}(V)f_{p_1}(V)f_{p_2}(V)
|^2
<=
n^(3+o(1)) K_pi.                                  (9)

Now sum pi.

Every active pair (pi,bold U) has at least one physical V witnessing its
three p_i-marked edges.

For fixed V, the aggregate retained root-pair graph has at most n^(2+o(1))
outer pair edges; choosing three gives at most n^(6+o(1)) labeled outer
triples, because every edge has only O(1) first-range prime labels.

Summing over at most n^2 inner vertices,

boxed:
sum_pi K_pi
<=
n^(8+o(1)).                                       (10)

Therefore the pairwise-distinct-prime part of (6) satisfies

boxed:
M_col,distinct
<=
n^(11+o(1)).                                      (11)

Repeated-prime triples are a separate lower-dimensional color sector and
do not improve the generic exponent.

## 5. The exact deficit

Compare:

lower from the true high signal:
M_col >= n^(8-o(1));

current generic colored operator upper:
M_col <= n^(11+o(1)).

Thus the current fixed-alpha argument misses by

boxed:
n^(3+o(1)).                                       (12)

Where do the three powers come from?

Checkpoint 21's row degree is

n^(3+o(1)),

because after fixing

(V,p_0,p_1,p_2)

each congruence

T(U_i)=T(V) mod p_i

allows n^(1+o(1)) physical outer pairs U_i.

The three choices are independent at the support level.

Therefore the entire gap (12) is the product of THREE one-anchor losses:

n * n * n.                                        (13)

## 6. Consequence for route selection

The following cannot remove the remaining n^3:

- another exact inner-pair fibre theorem;
- a sharper two-resultant fibre theorem;
- another prime-triple CRT argument on V;
- Hilbert-valued reformulation;
- uncolored fan Gram control.

All of those act on the COLUMN side already reduced to M^o(1).

The saving has to act on the OUTER coordinates.

Natural candidates are now sharply limited to:

1. exact outer-pair score Fourier orthogonality, integrated in alpha;
2. three copies of the one-anchor prime-color/chirp large sieve;
3. an outer triple moment theorem exploiting the phases
   exp(alpha T(U_i)) before fixing alpha.

## 7. Integration in alpha is structurally aligned

The outer edge phase is

exp(2 pi i alpha T(U_i)).

Thus after expanding (6) and integrating alpha, one imposes

T(U_0)+T(U_1)+T(U_2)
=
T(U'_0)+T(U'_1)+T(U'_2).                          (14)

At the same time the coordinatewise color match forces

p_i | T(U_i)-T(U'_i).                             (15)

Equations (14)-(15) are exactly the arithmetic relations capable of
coupling the three currently-independent outer n-choices.

Therefore the next target is not pointwise in alpha.

## 8. Next

Integrate the colored moment (6) over the high-frequency set / full circle.

Audit the six-outer-pair system

Delta_0+Delta_1+Delta_2=0,
p_i | Delta_i,

with Delta_i=T(U_i)-T(U'_i),

using the exact pair-score fibre and the distinct large primes.

The target is to recover the missing n^3 in average alpha.
