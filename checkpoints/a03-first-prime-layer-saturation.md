# A03 checkpoint 7 — almost every genuine first-prime layer is heavy-rich

## CLAIM

PROVED on any actual dyadic upper band with

B_lambda >= n^(5+delta)

inside the range of the one-prime ell^2 inverse.

Let the first primes satisfy

p ~ lambda^4 n^2/D,
N_prime >> lambda^4 n^2/(D log n).

Take

L=lambda^4 n^(1+delta/2).

If K first primes lose less than a small constant times lambda^4 of their
conditioned positive mass when the c_t>L levels are deleted, the surviving
tests have spectrum in p Z minus {0}, pointwise size >>lambda^4, and
L2 norm square <=L/n^2. Averaging those K prime tests and using bounded
overlap of nonzero frequencies gives

K << L n^6 / B_lambda
  << lambda^4 n^(2-delta/2).

Therefore

K/N_prime <= n^(-delta/2+o(1)).

All but a power-small fraction of the real first-prime interval are
heavy-rich.

Every heavy-rich p loses >>lambda^4 positive base weight, while one actual
conditioned four-root output has weight <=1/n^2. Hence

H_p >> lambda^4 n^2

actual heavy four-distinct p-marked records lie in that one prime layer.

Consequently

sum_{p heavy-rich} H_p
>> lambda^8 n^4/(D log n).

For the standard upper-band range lambda>=n^(-delta/16),

N_rich >= n^(2-delta/4-o(1)),
H_p    >= n^(2-delta/4-o(1)).

## TWO-POTENTIAL TRANSFER

A03 checkpoint 6 gives subpower multiplicity for the physical edge code

(A,B)
=
(phi(x)+phi(w), phi(y)+phi(z)),
phi(u)=3au^2+2bu.

Thus every heavy-rich prime occupies

>> M^(-o(1)) lambda^4 n^2

distinct quadratic-potential edges, and the rich prime family supplies

>> M^(-o(1)) lambda^8 n^4/(D log n)

prime-colored edge incidences.

## IMPACT

Checkpoint 5's lower of only n^(delta/2-o(1)) prime colors was far from
sharp on an actual upper band. The genuine one-prime inverse forces almost
the whole first-prime range to be populated.

At the same time one color has only baseline edge density: roughly n^2
edges in a bipartite graph with n^2 possible vertices per side. Therefore
plain monochromatic C4 extraction remains below threshold.

This pins the residual down to a true many-color problem. The available
power is in simultaneous occupancy across almost all first primes, not in
one unusually dense prime layer.

## FILE

Proof:
- notes/a03-first-prime-layer-saturation.md

## NEXT

Exploit cross-prime coherence of the cubic edge colors against the
near-injective quadratic vertex labels. In parallel, test whether a fixed
pair of cubic/quadratic pair-potential shifts has only n^(1+o(1)) actual
pair-pair lifts; if true this improves same-level fixed-W fibres from
n^(4+o(1)) to n^(3+o(1)).
