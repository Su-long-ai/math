# A03 — uncolored cross-fan Gram is genuinely coherent; prime color must enter before Gram

Status: PROVED obstruction / route correction.

Checkpoint 19 proves that the genuine pre-localized signed sixth moment lives
on generic outer triples.  Its proposed next step was to bound the
off-diagonal Gram matrix of the generic fan vectors using the prime-triple
or two-resultant codes.

That uncolored Gram route is false in principle.

The actual conditional edge coefficient has an exact vertex-phase
factorization

c_{UV}(alpha)=a_{UV} B_U(alpha) conjugate(B_V(alpha)),          (1)

with a_{UV}>=0.

Consequently the inner-V phase disappears completely from every fan Gram
entry.  Off-diagonal fan coherence is therefore a positive common-neighbor
phenomenon, not an oscillatory one.  Near-injective labels on each individual
fan do not make this uncolored Gram small.

The prime color, centered character, or another signed modular label has to
be inserted BEFORE the fan Gram is formed.

## 1. Exact edge factorization

For a pair vertex U=(x,w), put

B_U(alpha)
=
u_x u_w exp(2 pi i alpha [P(x)+P(w)]).

For V=(y,z),

B_V(alpha)
=
u_y u_z exp(2 pi i alpha [P(y)+P(z)]).

The four-root Fourier coefficient is exactly

u_x conjugate(u_y) conjugate(u_z) u_w
exp(2 pi i alpha t(U,V))
=
B_U(alpha) conjugate(B_V(alpha)).                  (2)

Every first-prime conditional normalization and heavy deletion multiplies
this by a nonnegative real base atom.  Summing the bounded menu of genuine
first-prime labels on one edge still leaves

boxed:
c_{UV}=a_{UV} B_U conjugate(B_V),
a_{UV}>=0.                                         (3)

This is the same shared-weight factorization already exploited by A01 at the
two-edge level.

## 2. Fan vectors share one universal inner phase

For an ordered outer triple bold U=(U_0,U_1,U_2), the checkpoint-19 fan
vector is

b_boldU(V)
=
c_{U_0V}c_{U_1V}c_{U_2V}.

Using (3),

b_boldU(V)
=
A_boldU
conjugate(B_V)^3
w_boldU(V),                                        (4)

where

A_boldU
=
B_{U_0}B_{U_1}B_{U_2},

w_boldU(V)
=
a_{U_0V}a_{U_1V}a_{U_2V}
>=0.

Thus every fan vector carries the SAME inner phase
conjugate(B_V)^3.

## 3. The fan Gram has no inner oscillation

For two outer triples bold U,bold U',

< b_boldU,b_boldU' >
=
A_boldU conjugate(A_boldU')
sum_V
|B_V|^6
w_boldU(V)w_boldU'(V).                            (5)

Therefore

boxed:
|<b_boldU,b_boldU'>|
=
|A_boldU A_boldU'|
sum_V |B_V|^6 w_boldU(V)w_boldU'(V).              (6)

The V-sum is nonnegative.  There is no alpha oscillation left inside the
Gram entry.

Hence an estimate saying that generic off-diagonal fan Gram entries are
small merely because each fan has near-injective prime/resultant labels
cannot be valid without using those labels inside the operator.

## 4. Dense model shows maximal off-diagonal coherence

Take the abstract dense model

a_{UV}=1,
B_U=B_V=1

on N outer and N inner vertices.

Then every fan vector is the same constant vector

b_boldU(V)=1.

Hence

< b_boldU,b_boldU' >=N

for EVERY pair of fan triples, diagonal or off diagonal, and the fan Gram
matrix has rank one.

One may independently attach injective labels to the V coordinates inside
each fan.  This does not change the Gram at all.

So individual-fan code injectivity is logically insufficient to control the
uncolored cross-fan Gram.

## 5. What the codes CAN control

The A01 one-anchor inequality controls the COLORED quantity

sum_p
|
 sum_{V:p_i(V)=p}
 b(V)
|^2,                                               (7)

not the uncolored square

|
 sum_V b(V)
|^2.                                               (8)

Likewise the prime-triple near-isometry controls a Gram in which the same
ordered prime triple is matched on the two sides.

Those colored Grams retain arithmetic information that is absent from (5).

Thus the correct successor to checkpoint 19 is:

boxed:
amplify the SAME-PRIME / PRIME-TRIPLE collision energy itself,
not the uncolored pre-localized total sum.                         (9)

## 6. Exact colored fan object

Split every edge into its genuine prime components

c_{UV}
=
sum_p c_{p,UV},

with

c_{p,UV}
=
a_{p,UV}B_U conjugate(B_V).

For a fan and an ordered prime triple pi=(p_0,p_1,p_2), put

b_{boldU,pi}(V)
=
product_i c_{p_i,U_iV}.                           (10)

Then the prime-triple colored Gram is

G_col[(boldU,pi),(boldU',pi)]
=
sum_V
b_{boldU,pi}(V)
conjugate(b_{boldU',pi}(V)).                      (11)

The same inner phase still cancels, but now a nonzero summand forces SIX
actual edges to carry the SAME coordinatewise prime triple.  This creates
new divisibility conditions between the two outer triples.

That is genuine arithmetic input and is the correct Gram to analyze.

## 7. Next

Classify the support of (11).

If all three corresponding outer exact pair scores differ, then each p_i
must divide the fixed nonzero integer

T(U_i)-T(U_i').

This leaves only O(1) first-range choices for each coordinate prime.  For a
fixed pairwise-distinct prime triple, CRT then pins T(V) modulo a product of
size M^(3-o(1)), leaving only M^o(1) physical V.

The partial diagonals T(U_i)=T(U_i') must be separated and paid using the
M^o(1) exact pair-score fibre.

This colored-Gram classification is the next exact theorem.
