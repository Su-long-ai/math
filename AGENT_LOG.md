# A08 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/9

Branch: `research/a08-counterexample-lab`

Workstream: Counterexample / obstruction laboratory

## CLAIM

Three exact obstruction layers are now proved.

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

### A08.3 — common-level taxicab amplification survives all local cuts

A six-way two-cube identity gives 30 four-root records on one exact nonzero
scalar level.  For every sufficiently large prime (pequiv2pmod3), all 30
records simultaneously carry the same current generic first-prime mark.

Among them, 315 unordered record pairs satisfy the full public eight-root
predicate.  For every such pair:
- the two resultant polynomials are coprime in (mathbf Q[p]);
- integer resultant gcd is bounded independently of (p);
- both resultants and their difference are (asymp p^4);
- the reduced resultant ratio is (gg p^4);
- every directed cross-gap divisibility into the partner resultant eventually
  fails.

Thus common-level multiplicity, broad (h,q,R), generic prime geometry and
all current elementary resultant cleanups are simultaneously compatible.

## IMPACT

The residual can no longer be closed by any bounded-complexity local forcing
statement assembled from the ingredients already paid on main.

The surviving mechanism must be quantitative.  It has to use the relation
between:
- record multiplicity on one level;
- input size (n);
- ambient size (M);
- first-prime scale;
- and cross-record / cross-prime incidence or signed cancellation.

A finite or fixed-complexity algebraic configuration is now known to survive
every local cut tested by A08.

## PROOF / MECHANISM

### Parametric separated-resultant family

Use
[
15^3-2^3=16^3-9^3=3367,
]
[
33^3-2^3=34^3-15^3=35929,
]
to form
[
B_1=(15,2,2m,33m),qquad B_2=(16,9,15m,34m)
]
at common score
[
T(m)=3367+35929m^3.
]
The arithmetic progression
[
mequiv1pmod{
2cdot3cdot5cdot7cdot13cdot19cdot31cdot41cdot83cdot193cdot229
}
]
gives the exact gcd and cross-gap separation.

The first-prime upgrade forces (T(m)equiv0pmod p) with
(pequiv2pmod3), using cube-map bijectivity and CRT.  Nine explicit
nonzero polynomial resultants remove every local generic-secant failure.

### Common-level taxicab amplifier

Use the exact six-way identity
[
T=24153319581254312065344=u_i^3+v_i^3
]
for the six pairs
[
egin{aligned}
&(582162,28906206), (3064173,28894803),\
&(8519281,28657487), (16218068,27093208),\
&(17492496,26590452), (18289922,26224366).
end{aligned}
]

For (B=31), (A=p+31), define
[
C_{ij}=(Au_i,;Bu_j,;Bv_j,;Av_i)qquad(i
e j).
]
All 30 blocks have
[
t=((p+31)^3-31^3)T.
]

Modulo (p), (Aequiv Bequiv31), so for large
(pequiv2pmod3) every block has four distinct root residues, six distinct
cube residues, nonzero (h,q,R,Delta), a smooth nonzero score cubic and a
generic secant direction.

The complete public predicate for the 315 compatible pairs follows from scale
separation (A/B	oinfty) plus the auxiliary modulus (31):
[
Tequiv12pmod{31},
]
and (12) is a non-cubic residue, so the chosen positive triple cannot be one
integer cube.

Each raw resultant splits as
[
R_{ij}(p)=
prod_{substack{ain S_i\bin S_j}}
igl(ap+31(a-b)igr).
]
For every compatible pair the four rational factor ratios (b/a) are
disjoint.  Hence the resultant polynomials are coprime, giving bounded
integer gcd and eventual nondividing cross-gaps.

## EXPONENT LEDGER

A08.1:
- (|h|asymp m);
- (|q|asymp m^2);
- (|R|asymp m^3);
- (|R-R'|asymp m^3);
- reduced resultant ratio (asymp m^2).

A08.3, for every one of the 315 compatible taxicab pairs:
- (|R_{ij}(p)|asymp p^4);
- (|R_{ij}(p)-R_{kell}(p)|asymp p^4);
- (gcd(R_{ij}(p),R_{kell}(p))=O(1));
- reduced resultant ratio (gg p^4);
- there are 30 distinct (h), 30 distinct (q), and 30 distinct (R)
  values on one exact scalar level.

The remaining weakness is quantitative: 30 records is fixed while the ambient
scale grows.

## OBSTRUCTIONS / FAILED CANDIDATES

REFUTED:
1. public predicate + large defect + separated resultants + large reduced ratio
   + nondividing cross-gaps forces emptiness;
2. adding one smooth generic first-prime secant mark makes the pointwise
   off-diagonal impossible;
3. adding a nontrivial common exact scalar level and broad (h,q,R) support
   closes the local obstruction.

FAILED CONSTRUCTION:
- the first Pell/conic fixed-level model had infinitely many records but fixed
  chord gaps.  Pairing two records forces a public pair-sum collision, so this
  route is unusable without varying both ordinary chord gaps.

Still open:
- quantitative common-level abundance matching a power of (n) after the
  (M^eta) allowance;
- a construction matching the heavy inverse's first-prime **scale and mass**;
- obstruction to a genuinely global signed/incidence estimate.

## DURABLE FILES

A08.1:
- `notes/a08-parametric-separated-resultant-obstruction.md`
- `experiments/a08_parametric_separated_resultant_obstruction.py`
- `checkpoints/a08-parametric-separated-resultant-obstruction.md`

A08.2:
- `notes/a08-generic-first-prime-obstruction.md`
- `experiments/a08_generic_first_prime_obstruction.py`
- `checkpoints/a08-generic-first-prime-obstruction.md`

A08.3:
- `notes/a08-taxicab-common-level-obstruction.md`
- `experiments/a08_taxicab_common_level_obstruction.py`
- `checkpoints/a08-taxicab-common-level-obstruction.md`

The A08.3 regression gives a complete finite certificate at
(p=10^9+7): 30 generic records, 315 full public collisions and all directed
cross-gap tests.

## NEXT

Quantify taxicab amplification.

For a (k)-way two-cube identity (T=u_i^3+v_i^3), the same construction
produces (k(k-1)) common-level blocks from only (4k) scaled input roots
before accidental overlaps.  This is quadratic in the nominal input size, but
the known base roots may grow extremely rapidly with (k); the theorem allows
an (M^eta) loss.

Highest-yield next steps:
1. collect exact (k)-way identities and compute
   [
   alpha_k=rac{log(k(k-1)/(4k))}{log M_k}
   ]
   or a more relevant normalized excess exponent;
2. determine whether any known or constructible family keeps ambient growth
   polynomial enough to threaten (M^eta n);
3. if taxicab growth is necessarily too expensive, record the resulting
   quantitative barrier as the strongest correct replacement and move to
   true incidence/energy obstructions.

Do not edit global `STATUS.md` or `HANDOFF.md` from this branch.
