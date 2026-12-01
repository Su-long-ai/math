# A03 — first-prime layer saturation on a heavy dyadic band

This note sharpens checkpoint 5's weak lower bound on the number of genuine
first-prime colors. It uses the pointwise one-prime inverse itself, not just
the union heavy mass.

Let
E_lambda={alpha: lambda n <= |F(alpha)| < 2 lambda n}
be one actual dyadic band, and write
B_lambda = integral_{E_lambda} |F(alpha)|^8 d alpha.
Assume
B_lambda >= n^(5+delta)
and stay in the range of notes/one-prime-ell2-heavy-mass-inverse.md,
lambda >= n^(-sigma), sigma < 1/5.
For the clean power statement below one may use the repository's standard
upper-band choice
lambda >= n^(-delta/16).

The first-prime interval has

p ~ lambda^4 n^2 / D,

N_prime >> lambda^4 n^2 / (D log n),                         (1)

where D=M^o(1) is the binary exact-score divisor loss.

## 1. A quantitative contrapositive for light prime layers

For each retained first prime p, the one-prime construction produces a
positive conditioned four-root test with pointwise lower >> lambda^4 on a
common measurable subset E' subset E_lambda with |E'| >= |E_lambda|/2.

Fix

L = lambda^4 n^(1+delta/2).                                  (2)

Call a first prime p light-heavy if deleting all exact scalar levels with
full multiplicity c_t>L removes less than a sufficiently small constant
times lambda^4 of the conditioned positive base weight.

For every light-heavy prime the remaining real polynomial V_p still has:

- pointwise size |V_p| >> lambda^4 on E';
- spectrum in p Z minus {0};
- total positive weight at most one;
- individual exact scalar atom weight at most L/n^2.

Hence

||V_p||_2^2 <= L/n^2.                                       (3)

If K different first primes are light-heavy, average their V_p's. A nonzero
polynomial-height frequency belongs to only O(1) of the first-prime spectra.
Parseval and Cauchy therefore give

|| K^(-1) sum_p V_p ||_2^2 << L/(n^2 K).

The average is pointwise >> lambda^4 on E', so

lambda^8 |E'| << L/(n^2 K).                                 (4)

On the dyadic band,

B_lambda ~ lambda^8 n^8 |E_lambda|,

and |E'| >> |E_lambda|. Thus

K << L n^6 / B_lambda.                                      (5)

Under B_lambda >= n^(5+delta) and (2),

K << lambda^4 n^(2-delta/2).                                (6)

Comparing with (1),

K/N_prime << D (log n) n^(-delta/2)
          = n^(-delta/2+o(1)).                              (7)

Therefore all but a power-small fraction of the genuine first-prime interval
are heavy-rich.

## 2. Every heavy-rich prime carries baseline-size actual heavy mass

For a heavy-rich prime, the deleted heavy-level positive base weight is

>> lambda^4.                                                 (8)

Every actual conditioned four-root output has positive base atom weight at
most 1/n^2. Consequently that prime supports at least

H_p >> lambda^4 n^2                                         (9)

actual four-distinct heavy marked records.

These records retain the strengthened first-prime properties already proved
on main:

- p divides t;
- all six original pair-score contrasts are nonzero modulo p;
- h,q,R and the secant determinant are units modulo p;
- the common score cubic is smooth;
- any supplied bounded menu of bad secant slopes may be deleted.

Combining (1), (7), and (9), the good prime layers contribute at least

sum_{p heavy-rich} H_p
>> lambda^8 n^4 / (D log n).                                (10)

For fixed lambda, this is n^(4-o(1)) marked prime-record occurrences spread
across n^(2-o(1)) actual first primes.

If lambda >= n^(-delta/16), then explicitly

N_rich >= n^(2-delta/4-o(1)),
H_p    >= n^(2-delta/4-o(1)).                               (11)

## 3. Transfer to A03's near-injective two-potential code

Checkpoint 6 gives the physical code

A(r)=phi(x)+phi(w),
B(r)=phi(y)+phi(z),
phi(u)=3a u^2+2b u,

with

max_{alpha,beta} # {r: (A(r),B(r))=(alpha,beta)}
<= M^o(1).                                                   (12)

Therefore every heavy-rich first-prime layer occupies

|E_p^(AB)| >> M^(-o(1)) lambda^4 n^2                        (13)

distinct physical quadratic-potential edges.

Across the rich prime family,

sum_p |E_p^(AB)|
>> M^(-o(1)) lambda^8 n^4/(D log n).                        (14)

So the high band produces an almost-full collection of distinct prime-colored
edges in the A03 two-potential graph.

## 4. Why this does not yet create monochromatic rectangles

The potential vertex sets have size at most n^2 on each side. A single rich
prime has only lambda^4 n^2 edges up to subpowers. For fixed lambda this is
the ordinary linear edge-density baseline on an N by N bipartite graph with
N ~ n^2, far below the N^(3/2) ~ n^3 scale that forces many C4's by plain
extremal graph theory.

Thus the stronger saturation theorem does not contradict A04's single-prime
baseline barrier. It explains it sharply:

- almost every real first prime is populated;
- each populated color is only baseline-dense;
- the total excess lives in the coexistence of many colors.

A monochromatic-only argument necessarily throws away the available power.

## 5. Strategic consequence

Checkpoint 5's crude conclusion # {p} >= n^(delta/2-o(1)) is true but far
from the actual band structure. On a genuine upper heavy band the first-prime
inverse forces almost the entire first-prime interval to be active.

The surviving A03 problem is therefore a many-color incidence/cancellation
problem:

- colors: N_rich ~ lambda^4 n^2/(D log n);
- edges per color: >> lambda^4 n^2;
- physical edge code (A,B) has subpower multiplicity;
- rectangle centered label is -Delta A Delta B;
- no current theorem gives p divides W or another direct modulus transfer.

The next gain must sum across prime colors rather than search for one
exceptionally dense color.
