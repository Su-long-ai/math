# A08 checkpoint: generic first-prime secants do not close the local off-diagonal

**Status: PROVED local obstruction.  Main eighth-moment theorem remains OPEN.**

The parametric collision from the previous A08 checkpoint can be upgraded to
carry the current main-branch generic first-prime mark.

Let
[
T(m)=3367+35929m^3
]
and retain
[
B_1=(15,2,2m,33m),qquad B_2=(16,9,15m,34m).
]
For every sufficiently large prime (pequiv2pmod3) outside one explicit
finite set, the cube map is bijective modulo (p), so there is a unique
(u_p) with (T(u_p)=0pmod p).  CRT simultaneously imposes
[
mequiv1pmod{241842532656270},qquad mequiv u_ppmod p.
]

The first congruence preserves the previous conclusions:
- full eight-root public predicate;
- large ordinary/square defects;
- (|R_1-R_2|gg m^3);
- (gcd(|R_1|,|R_2|)=m);
- reduced resultant ratio (gg m^2);
- no cross-gap divides the partner resultant.

The second congruence gives an actual first-prime mark on (B_1).  After
excluding only primes dividing nine explicit nonzero polynomial resultants,
the four root residues and all six cubic-score residues are distinct,
[
p
mid hqRDelta,
]
the two chords lie on the same nonzero smooth pure-cube chord cubic
[
d^3+3ds^2=4r,
]
and their secant direction avoids (1+3mu^2=0).

Thus the cleaned separated-resultant local obstruction survives even on the
current **smooth generic first-prime secant locus**.  Pointwise algebra is not
enough: a successful successor must use first-prime scale/abundance,
cross-prime dispersion, common-level energy, or signed incidence.

Proof:
[notes/a08-generic-first-prime-obstruction.md](../notes/a08-generic-first-prime-obstruction.md)

Regression:
[experiments/a08_generic_first_prime_obstruction.py](../experiments/a08_generic_first_prime_obstruction.py)

**NEXT:** attack genuinely global first-prime statements: many records on one
exact level, or a cross-prime incidence/dispersion forcing claim.
