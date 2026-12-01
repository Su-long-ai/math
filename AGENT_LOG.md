# A08 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/9

Branch: `research/a08-counterexample-lab`

Workstream: Counterexample / obstruction laboratory

## CLAIM

Two exact obstruction statements are now proved.

### A08.1 — separated-resultant pointwise forcing is false

For infinitely many (m) in one explicit arithmetic progression there is an
eight-distinct pure-cube public-predicate collision whose two (+--+) blocks
simultaneously have large ordinary defects, unequal resultants separated by
(gg m^3), reduced resultant ratio (gg m^2), and no cross-gap dividing
the partner resultant.

### A08.2 — the same obstruction survives a generic first-prime mark

For infinitely many primes (pequiv2pmod3), after a CRT choice of the same
parameter (m), the first block also satisfies the current main-branch local
first-prime secant interface:
[
pmid t,qquad p
mid hqRDelta,
]
all six cubic-score contrasts are nonzero modulo (p), the two chords lie on
one nonzero smooth score cubic, and their secant avoids
(1+3mu^2=0).

Thus even the strengthened smooth generic first-prime locus is compatible with
the cleaned separated-resultant off-diagonal.

## IMPACT

The local route has been narrowed substantially.

The residual cannot be closed pointwise from:
- the full public exclusions;
- large ordinary defects;
- unequal and widely separated resultants;
- large reduced resultant ratio;
- no cross-gap divisibility;
- one generic smooth first-prime secant mark.

Any successful successor must exploit genuinely global information: the
required prime scale and heavy-mass abundance, simultaneous distribution across
many primes, common-level popularity, or signed/incidence cancellation across
many records.

## PROOF / MECHANISM

Use the two exact equal-difference identities
[
15^3-2^3=16^3-9^3=3367,
]
[
33^3-2^3=34^3-15^3=35929.
]
They give the two blocks
[
B_1=(15,2,2m,33m),qquad B_2=(16,9,15m,34m)
]
at common score
[
T(m)=3367+35929m^3.
]

Choose
[
mequiv1pmod Q,qquad
Q=2cdot3cdot5cdot7cdot13cdot19cdot31cdot41cdot83cdot193cdot229.
]
The four determinants between the variable cross-gap factors are
(193,492,498,229).  The modulus (Q) eliminates every possible
cross-factor common prime and gives
[
gcd(|R_1|,|R_2|)=m.
]

For the first-prime upgrade, take (pequiv2pmod3).  The cube map is
bijective on (mathbf F_p), so outside finitely many primes there is a unique
(u_p) with
[
T(u_p)equiv0pmod p.
]
CRT imposes
[
mequiv1pmod Q,qquad mequiv u_ppmod p.
]
All local first-prime failures are zeros of a fixed product
[
m(m-1)(15-2m)(15-33m)(2-33m)
(13+31m)(221+1085m^2)(35m-17)E(m),
]
where
[
E(m)=(13+31m)^2+3(17-35m)^2.
]
Each factor is coprime over (mathbf Q[m]) to (T); their nine explicit
nonzero resultants are recorded in the proof note.  Deleting their finitely
many prime divisors therefore forces the generic secant conditions.

## EXPONENT LEDGER

For the separated-resultant parameter (m):
- (|h_i|asymp m);
- (|q_i|asymp m^2);
- (|R_i|asymp m^3);
- (|R_1-R_2|asymp m^3);
- (gcd(|R_1|,|R_2|)=m);
- reduced resultant ratio (asymp m^2).

The first-prime upgrade is exponent-neutral locally: it adds a prime divisor
(pmid T(m)) while keeping
[
p
mid hqRDelta
]
and the same integer separation estimates.

The construction does **not** yet realize the heavy inverse's required
prime-scale abundance, nor polynomially many records on one exact scalar level.

## OBSTRUCTIONS / FAILED CANDIDATES

REFUTED:
1. public predicate + large defect + separated resultants + large reduced ratio
   + nondividing cross-gaps forces emptiness;
2. adding one smooth generic first-prime secant mark makes the pointwise
   off-diagonal impossible.

Still open:
- a same-input many-record family at one exact nonzero scalar level;
- a construction matching first-prime **scale and abundance**;
- obstruction to a genuine cross-prime signed/incidence estimate.

## DURABLE FILES

First obstruction:
- `notes/a08-parametric-separated-resultant-obstruction.md`
- `experiments/a08_parametric_separated_resultant_obstruction.py`
- `checkpoints/a08-parametric-separated-resultant-obstruction.md`

First-prime upgrade:
- `notes/a08-generic-first-prime-obstruction.md`
- `experiments/a08_generic_first_prime_obstruction.py`
- `checkpoints/a08-generic-first-prime-obstruction.md`

## NEXT

Highest-yield successor: search for many genuine four-root records on one
**common nonzero scalar level** while keeping variable lower invariants.
A Pell/conic fixed-level model is the first candidate, but any model sharing a
fixed ordinary chord gap is immediately suspect because the public pair-sum
exclusion can kill pairs of records.  The search must therefore vary the
ordinary gaps as well as the roots.

In parallel, test proposed cross-prime forcing statements against a single
input carrying many independently marked records.

Do not edit global `STATUS.md` or `HANDOFF.md` from this branch.
