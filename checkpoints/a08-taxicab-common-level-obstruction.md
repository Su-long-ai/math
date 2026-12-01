# A08 checkpoint: common-level taxicab amplifier survives all local cuts

**Status: PROVED infinite obstruction.  Main fifth-scale theorem remains OPEN.**

A six-way two-cube identity gives 30 genuine (+--+) records on one exact
nonzero scalar level.  For every sufficiently large prime
[
pequiv2pmod3,
]
set (A=p+31), (B=31), and form
[
C_{ij}=(Au_i,;Bu_j,;Bv_j,;Av_i)
qquad(i
e j)
]
from the six representations (u_i^3+v_i^3=T).

Then:

- all 30 records have
  [
  t=((p+31)^3-31^3)T;
  ]
- all 30 simultaneously carry the current smooth generic first-prime mark
  (pmid t), (p
mid hqRDelta);
- their (h,q,R) values are all distinct for large (p);
- 315 unordered record pairs have different first and second representation
  indices and satisfy the complete public eight-root predicate;
- for every one of those 315 pairs, the two resultant polynomials are coprime
  in (mathbf Q[p]);
- hence their integer resultant gcd is bounded independently of (p), while
  each resultant and their difference are (asymp p^4);
- every directed cross-gap divisibility into the partner resultant fails for
  all sufficiently large (p).

Thus local separated-resultant geometry, generic first-prime secants, broad
lower invariants and a nontrivial common-level population are mutually
compatible.

The surviving target must be **quantitative**: exploit the actual heavy
record multiplicity relative to (n,M) and the first-prime scale.

Proof:
[notes/a08-taxicab-common-level-obstruction.md](../notes/a08-taxicab-common-level-obstruction.md)

Exact finite certificate at (p=10^9+7):
[experiments/a08_taxicab_common_level_obstruction.py](../experiments/a08_taxicab_common_level_obstruction.py)

At that prime the regression checks all 30 records and all 315 public pairs,
including every cross-gap divisibility test.

**NEXT:** quantify taxicab amplification versus ambient size.  Replace the
six-way identity by larger (k)-way identities and measure the best possible
growth of common-level record multiplicity relative to the actual input size
and ambient (M).  This directly tests whether the obstruction can approach
the heavy threshold or is necessarily absorbed by (M^eta).
