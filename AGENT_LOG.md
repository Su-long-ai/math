# A08 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/9

Branch: `research/a08-counterexample-lab`

Workstream: Counterexample / obstruction laboratory

## CLAIM

PROVED — the current local separated-resultant forcing shape is false.

For infinitely many (m) in one explicit arithmetic progression there is an
eight-distinct pure-cube public-predicate collision whose two (+--+) blocks
simultaneously have large ordinary defects, unequal resultants separated by
(gg m^3), reduced resultant ratio (gg m^2), and no cross-gap dividing the
partner resultant.

## IMPACT

This eliminates a major deterministic shortcut: the cleaned resultant
off-diagonal cannot be closed pointwise from the public exclusions plus
large-gap / large-ratio / nondivisibility conditions.

Any successor must exploit genuinely global information, such as multiplicity
at one scalar level, moving first-prime data, or incidence/energy across many
records.

## PROOF / MECHANISM

Use the two equal-difference identities
[
15^3-2^3=16^3-9^3=3367,
]
[
33^3-2^3=34^3-15^3=35929.
]
After scaling the second identity by (m^3), combine them into the two
four-root blocks
[
(15,2,2m,33m),qquad(16,9,15m,34m).
]
Their common score is (3367+35929m^3).

Choose
[
mequiv1pmod Q,qquad
Q=2cdot3cdot5cdot7cdot13cdot19cdot31cdot41cdot83cdot193cdot229.
]
The four determinants between the variable cross-gap factors are
(193,492,498,229).  The modulus (Q) kills every possible cross-factor
common prime, while also separating the constant factors and the shared
parameter factor.  This gives exactly
[
gcd(|R_1|,|R_2|)=m.
]
The public pair-sum and pair-square exclusions follow from disjoint coefficient
sets in (m) and (m^2).  The forbidden first positive triple is placed
strictly between ((15m)^3) and ((15m+1)^3).

## EXPONENT LEDGER

With parameter (m):
- (|h_i|asymp m);
- (|q_i|asymp m^2);
- (|R_i|asymp m^3);
- (|R_1-R_2|asymp m^3);
- (gcd(|R_1|,|R_2|)=m);
- reduced resultant ratio (asymp m^2).

For (m_j=1+jQ), the growing set
[
A_N={2,9,15,16}cupigcup_{jle N}{2m_j,15m_j,33m_j,34m_j}
]
has exactly (4+4N) elements and ambient maximum (34(1+NQ)).

## OBSTRUCTIONS / FAILED CANDIDATES

REFUTED: a pointwise closure theorem saying that the public predicate plus
large ordinary defects, (R
e R'), large (|R-R'|), large reduced
resultant ratio, and no cross-gap divisibility forces emptiness.

Not yet addressed: the true moving first-prime mark at the scale supplied by
the heavy-mass inverse, or polynomially many records at one common scalar
level.

## DURABLE FILES

- `notes/a08-parametric-separated-resultant-obstruction.md`
- `experiments/a08_parametric_separated_resultant_obstruction.py`
- `checkpoints/a08-parametric-separated-resultant-obstruction.md`

## NEXT

Highest-yield successor: search for an exact family carrying the genuine
moving-prime mark while retaining all the separated-resultant cuts.  In
parallel, test whether one can obtain many records on a *single* exact scalar
level; the present family varies its common level with (m).

Do not edit global `STATUS.md` or `HANDOFF.md` from this branch.
