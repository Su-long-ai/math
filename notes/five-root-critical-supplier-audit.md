# Critical-height audit of genuine five-root raw suppliers

**Branch:** `research/five-root-multiprime-raw-supplier`  
**Status:** exact interface audit.  It identifies one bona fide raw supplier with insufficient modulus depth and separates it from mechanisms having the right depth but no coverage.

The latest five-root work leaves three independent requirements for a
supplier on a hypothetical critical-height excess (Masymp n^2):

1. **projection legality:** after the source quartet and one target root are
   exposed, the modular test is fixed or its selection multiplicity is
   explicitly paid;
2. **same-target depth:** the effective coprime modulus product on the same
   target is (M^{1-o(1)}) for a measured ordinary raw coordinate, or meets
   the corresponding regular/singular root-list threshold;
3. **coverage:** a power-dense part of the excessive original mass actually
   carries those tests.

No currently proved supplier satisfies all three.  This note records the
closest positive objects and their exact failure modes.

## 1. Anchored CRT squares are a genuine raw-moment supplier

The theorem
`notes/anchored-crt-squares-at-fifth-threshold.md`
produces, from a hypothetical eighth-moment excess, true four-root CRT
squares
[
        Q=(x_1,x_2;y_1,y_2)
]
with ordinary, quadratic and cubic defects
[
 h=x_1+x_2-y_1-y_2,qquad
 D=x_1^2+x_2^2-y_1^2-y_2^2,qquad
 ell=x_1^3+x_2^3-y_1^3-y_2^3
e0
]
such that for two distinct primes (p,q)
[
             pqmid h,qquad pqmid D,qquad pqmidell.       	ag{1}
]
The remaining four actual roots of the original eight-root equality supply
the exact opposite subtotal, so after orienting them as the source quartet
the nonzero scalar (ell) is already known before any target completion
is read.

This means that (1) is **exactly** a legal instance of the literal five-root
raw terminal:

* (p,q) are divisors of the already-known scalar (ell), so the terminal
  may enumerate their divisor choices after the target without paying an
  arbitrary prime-bank entropy;
* at both primes the joint raw tag is the prefix-defined singleton
  [
                 (h,D)equiv(0,0);
  ]
* the same target square carries both factors.

Thus the anchored CRT square is not merely an analogy or a score-row
decoder.  It is a bona fide independent multi-divisor raw-moment supplier.

With (R=pq), the sharpened ordinary-coordinate part of the five-root
terminal gives, up to subpower factors,
[
                 1+rac{M}{R}                                      	ag{2}
]
target completions per five-root seed.

### The depth obstruction

Write
[
                  pasymp n^a,qquad qasymp n^b.
]
For the square extraction (k=2), the proved positive lower requires
[
                  2(a+b)<delta                                    	ag{3}
]
when the hypothetical excess is (T_8ge n^{5+delta}), with
(0<delta<1).  Hence
[
                  R=pq=n^{a+b}<n^{delta/2}<n^{1/2}.                	ag{4}
]
At critical height (Masymp n^2), (2) needs
[
                  Rge n^{2-o(1)}.                                 	ag{5}
]
So the currently proved positive extraction misses the required raw CRT
depth by at least (n^{3/2-o(1)}).  The universal prescribed-modulus
variant has (4(a+b)<delta) and is even shallower.

This is a useful negative conclusion: the anchored-square route already has
the **right raw labels and the right projection order**.  Its only missing
ingredient is a much deeper modulus extraction.  No new decoder is needed
on that route.

## 2. Moving modular defect selectors have enough depth but no coverage

`notes/moving-modular-defect-selectors.md` proves an unconditional average
upper for moving primitive modular lines in the true defect plane
[
                  (H_1,H_2)=(h,D).
]
For (r=2), products of two root-scale primes
[
                  Q=p_1p_2asymp n^2asymp M
]
already give the required number of homogeneous composite tests; products
of three handle arbitrary affine offsets.

So this theorem is at the **correct critical modulus depth**.  It even
allows the line normal to vary with the composite modulus, provided the
underlying defect map is fixed after the permitted true anchors are fixed.

What it does not prove is that the generic surviving original collisions
satisfy one of these tests with enough frequency.  Its own statement
explicitly leaves the coverage step open.

Therefore this result is a correct arithmetic terminal, not a supplier.
It is almost the exact complement of the anchored CRT square:

* anchored CRT square: coverage + provenance, insufficient depth;
* moving modular selector: depth + arithmetic upper, no coverage.

A useful successor can close the gap from either side.

## 3. Transverse p/q rectangles have coverage but the useful q is post-target

The positive transverse theorem supplies, at nearly every typical
root-scale pair (p,qasymp n), a large true family with
[
                  pmid t,qquad qmid h_{m score},
]
where (t) is the known scalar and (h_{m score}) is a cross-record
upper-score translation.

This has excellent coverage and genuinely independent primes.  But under a
five-root projection:

* (p) is prefix-known and merely repeats the exact scalar;
* (q) is the useful row measurement, but its defining
  (h_{m score}) contains an unread target score.

The integrated prime-selection-entropy obstruction therefore applies.
There is no legal multiplication (pq) inside the five-root terminal until
the (q)-selection is made prefix-visible or its full selection
multiplicity is paid.

The new same-slot theorem shows exactly what would be enough: two
prefix-measurable root-scale row moduli on the same unread positive root
would have product (n^2asymp M) and close immediately.

## 4. p-active strips have provenance and depth only on the active branch

The p-active score-strip theorem gives a real prefix certificate
[
          pmidLambda(S)Lambda(S-t)
]
from the first four roots and then a direct same-row prediction for the
unread positive mate.  At (pasymp M), one such prime already closes the
five-root seed.

This is the cleanest existing realization of the same-slot supplier
interface.  But the generic p-score-unit residual has
[
          p
midLambda(S)Lambda(S-t),
]
and the source-local grid does not force p-activity there.  The pure-cubic
score-unit saturation theorem on this branch further shows that the two
fixed p-score rows can have a positive-density image in the full raw
((h,D)) plane.  Thus the active predicate is genuine extra arithmetic,
not a removable technicality.

## 5. Raw cross-gap radicals are physical but presently too shallow and post-target

`notes/support-raw-gap-and-resultant-powerclass-pruning.md` gives an
unconditional power-excess prune in which every surviving true four-root
row has a large literal radical outside its exact scalar and ordinary
defect.  A subproduct (>n^{gamma/4}) lands on one of the four physical
cross gaps.

This is genuine raw geometry.  If a prime (r) divides one of the two
cross gaps involving the unread positive root (d), then modulo (r) the
other negative root satisfies
[
                  P(c)equiv P(a)-t
]
or the corresponding equation with (b).  Thus such a prime is compatible
with a prefix-defined bounded negative-root list: it is a real singular
root-list test, not a fabricated raw moment.

Two cautions prevent promotion to a critical supplier.

First, the currently guaranteed radical product is only a small fixed
power (n^{gamma/4}), far below (Masymp n^2).

Second, the particular cross gap carrying the prime and the prime itself
are read from the completed target.  The bounded residue list may be
defined for every prime in advance, but a target-dependent subset from an
arbitrary bank still has to pay its selection multiplicity.  Unlike the
anchored CRT square, these primes are not divisors of the already-known
source scalar.  Treating the factorization of an unknown future gap as free
information would reproduce the selection-entropy error.

So the raw-radical theorem is a plausible **physical source** for future
singular tests, but it is not yet a five-root supplier.

## 6. Why the three-level switch does not fill any missing side

The integrated prefix-Jacobian theorem gives
[
 detrac{partial(F,h,D)}{partial(d,b,c)}
          =6(b-d)(d-c)(b-c).
]
On the true distinct-root locus the five-root prefix therefore leaves the
raw ((h,D)) map generically two-dimensional.  Completing a formal
rectangle or reorienting the same twelve roots does not reduce this rank.
The switched scalar levels are also post-hoc and need not preserve the
native prime.

Hence the hollow three-level switch cannot be used to manufacture either
the missing coverage for moving raw lines or the missing depth for anchored
CRT squares by a formal elimination.  Any successful bridge must use an
actual arithmetic restriction of the high-proper-secant/hollow population.

## 7. Critical-height supplier matrix

| mechanism | five-root provenance | same-target depth at (Masymp n^2) | excess coverage | verdict |
|---|---|---:|---|---|
| anchored CRT square | yes; (p,qmidell) known from outer quartet | (pq<n^{1/2}) currently | yes | true raw supplier, too shallow |
| p-active score strip | yes | one (pasymp M) closes | conditional active branch | closes that branch |
| two prefix-known same-slot row primes | yes by hypothesis | (p_1p_2asymp n^2) | not supplied | sufficient theorem |
| moving modular raw lines | yes once tests are supplied | two root-scale primes suffice | not proved | terminal without supplier |
| transverse root-scale p/q | useful q is post-target | numerical product (n^2) | strong | selection entropy blocks transfer |
| B07 common-root CRT | auxiliary endpoints vary with prime | enough product exists | genuine local branch | needs prefix compression |
| raw cross-gap radical | target-selected gap factors | guaranteed product too small | power-excess prune | physical precursor only |
| single native (qmid t) | yes | (qasymp n) | yes | explicitly refuted as short raw menu |

## 8. Strongest replacement target

The search should no longer ask generically for “another prime”.  There are
two sharply defined ways to win.

### Route A — deepen the already-correct raw supplier

Strengthen the anchored-CRT-square extraction so that, on a power-dense
subfamily of the hypothetical excess, the **same target square** carries
known-scalar divisors whose product is
[
                    M^{1-o(1)}.
]
Because its raw predictions are already exactly ((0,0)), this would feed
the current terminal with no new algebra.

### Route B — add coverage to the already-deep raw-line terminal

Produce, on the generic p-score-unit / high-hollow residual, a
prefix-measurable homogeneous defect line
[
                    u_1 h+u_2Dequiv0pmod Q,
qquad              Qasymp M,
]
or a subpower menu of such lines, with (Q) built from two root-scale
primes.  The moving-selector theorem then already supplies the fifth-scale
upper.

A weaker but still decisive variant is one prefix-visible low-height exact
selector receiving two genuine root-scale factors; the target-selected
product-forcing theorem then converts them to an exact thin locus.

The current evidence favors these routes over further algebraic
reorientation of the same scalar rectangle.
