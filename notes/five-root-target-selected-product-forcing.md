# Five-root target-selected product forcing: when post-target primes are still legal

**Branch:** `research/five-root-multiprime-raw-supplier`  
**Status:** proved a target-selected multi-divisor terminal and a pure-cubic local obstruction to selecting a useful row prime from the prefix alone. The unrestricted scalar eighth remains OPEN.

This note complements

- `five-root-independent-multiprime-suppliers.md`, where the useful moduli are already supplied by the five-root prefix; and
- `five-root-prime-selection-entropy.md`, which explains why one answer-selected prime per completion is not a list bound.

There is one important way around that selection-entropy barrier: several
answer-selected primes may all certify divisibility of the **same exact
integer selector**.  Then their product can force an exact characteristic-zero
equation without ever enumerating the primes at prefix time.

## 1. A general product-forcing terminal

Fix one literal five-root prefix: a complete source quartet and one specified
physical root of its target quartet.  Let (mathcal T) be the actual target
completions over this prefix.

Suppose (F(T)inmathbf Z) is an exact integer selector attached to each
completion, of polynomial height
[
             |F(T)|le C M^D                                        	ag{1}
]
for fixed (C,D).  For each target (T), allow an arbitrary
**target-dependent** set of distinct good primes (mathcal P(T)); no prime
menu is assumed at the prefix.  Assume
[
             pmid F(T)qquad(pinmathcal P(T)),                    	ag{2}
]
and put
[
             R(T)=prod_{pinmathcal P(T)}p .
]

### Proposition 1 — target-selected product forcing

Every target satisfying
[
             R(T)> C M^D                                             	ag{3}
]
lies on the exact integer locus
[
             F(T)=0.                                                 	ag{4}
]

Hence, if for every five-root prefix the exact-zero locus (4) has
(M^{o(1)}) actual completions, all targets satisfying (3) have global
count (M^{o(1)}n^5), even though every prime in (mathcal P(T)) was
chosen only after the target was completed.

The same statement holds for a prefix-defined menu
(F_1,ldots,F_J), (J=M^{o(1)}): if all selected primes divide one
member (F_j(T)), pay the menu factor and the corresponding exact-zero
loci.

### Proof

The primes are distinct, so (2) gives (R(T)mid F(T)).  If
(F(T)
e0), then (R(T)le |F(T)|le C M^D), contradicting (3).
No CRT reconstruction, density assumption, prime independence in
probability, or preselection of the prime labels is used.

The point is the quantifier reversal:
candidate-specific primes are harmless when they all divide one
low-height integer which is already meaningful over (mathbf Z).

## 2. Score-row specialization

Use the integral depressed cubic
[
          f(X)=X^3+kappa X,qquad |X|ll_P M.
]
The source quartet fixes its exact upper pair score (S) and exact
nonzero scalar (t).  Expose a target positive root (a), and write the
target as
[
          (a,d;b,c),qquad
          f(a)+f(d)-f(b)-f(c)=t.
]

Define the exact upper-score translation
[
          U=f(a)+f(d)-S .                                            	ag{5}
]
It has height
[
          |U|ll_P M^3.                                              	ag{6}
]

Suppose the completed target carries any collection of distinct row primes
(p) for which its target upper score lies in the source upper row:
[
          f(a)+f(d)equiv Spmod p.
]
Then every such prime divides the **same** integer (U).

### Corollary 2 — enough target-selected row primes force exact equality

If the product (R) of these distinct row primes satisfies
[
          R>C_P M^3,                                                 	ag{7}
]
then
[
          f(a)+f(d)=S                                                 	ag{8}
]
as an exact integer identity.

For a fixed five-root prefix, (8) leaves at most three choices of (d).
After (d) is fixed, the target lower score is exactly
[
          f(b)+f(c)=S-t.                                             	ag{9}
]
When the right side is nonzero, the standard pair-sum factorization gives
(M^{o(1)}) possibilities:
[
 f(b)+f(c)
  =(b+c)igl(b^2-bc+c^2+kappaigr).
]
The first factor is an integer divisor of the fixed nonzero score, and
a fixed sum then fixes the product (bc).  When (9) is zero, the reflected
component is handled by the existing signed-clean/global reflected-pair
cut, while the definite quadratic component has only divisor/constant
cost for the fixed cubic.

Thus all targets satisfying (7) lie in an (M^{o(1)}n^5) corpus.

This is a genuine **multi-divisor supplier theorem** even though the
individual row primes are answer-selected.

## 3. What the threshold means at critical height

At the critical height
[
             Masymp n^2,
]
a root-scale prime has size (pasymp n).  The selector (5) has cubic
height (M^3asymp n^6).  Therefore product forcing by row primes alone
requires, up to fixed slack,

[
             prod p_i gg n^6 .
]

A fixed collection of two root-scale primes is far too small for this
mechanism.  Six primes are only at the boundary and do not robustly beat
the unknown fixed height constant; seven comparable root-scale primes do.

Likewise, height-scale primes (pasymp M) require four comparable factors
to beat (M^3) with room.

This explains the sharp distinction between two independent mechanisms:

* **prefix-known same-slot CRT:** two (p_iasymp n) already suffice,
  because their product only needs to exceed the root height (M);
* **answer-selected product forcing:** no prime menu is needed, but the
  product must exceed the height of the exact common selector, here
  (M^3).

The latter is weaker numerically but much easier to certify honestly.

## 4. Lower-height selectors would be much more valuable

The same proposition becomes critical immediately if the physical
supplier yields prime divisors of a lower-height raw selector.

For example, with ordinary and quadratic target defects
[
 h=a+d-b-c,qquad v=a^2+d^2-b^2-c^2,
]
one has
[
       |h|ll M,qquad |v|ll M^2.
]
Therefore:

* distinct answer-selected primes with product (>C M), all dividing the
  same exact nonzero ordinary selector, force that selector to vanish;
* product (>C M^2) does the same for a quadratic selector.

At (Masymp n^2), two root-scale primes are already at the ordinary
threshold, while five give generous room for a quadratic selector.

This is the most valuable form of a future multi-divisor supplier:
do not merely manufacture many primes; make them divide the **same low
degree raw quantity**.

The current eight-divisor private-prime theorem does not yet do this.
Its private primes divide different transformed pair sums
(sigma_i), and the note explicitly does not promote them to
unpredictable congruences in the original raw labels.  Multiplicative
independence of those divisor coordinates is therefore not a raw-moment
supplier by itself.

## 5. Pure-cubic local obstruction: row solvability cannot select the prime

There is also a clean obstruction to obtaining a short prefix prime menu
merely from the existence of a target row congruence.

Take
[
             f(X)=X^3
]
and a prime
[
             pequiv2pmod3.
]
The cube map is a bijection on (mathbf F_p), because
(gcd(3,p-1)=1).

Fix an arbitrary five-root prefix, hence an arbitrary source upper score
(S) and target anchor (a).  The row equation for the unread mate is
[
             d^3equiv S-a^3pmod p.                                	ag{10}
]
For **every** such prime (p), equation (10) has exactly one residue
solution (dmod p).

Thus mere modular row solvability eliminates no prime at all.

Even the elementary privacy exclusions remove only a divisor-sized set
of primes.  If one wishes to forbid the solution in (10) from equalling
one of finitely many already exposed residues (e), such equality implies
[
             pmid e^3-(S-a^3),
]
a fixed nonzero polynomial-height integer unless the equality already
holds exactly.  Hence only (M^{o(1)}) bank primes are excluded by all
such nonidentity tests.

So on the pure-cubic critical model a five-root prefix is compatible with
essentially an entire root-scale bank of row primes.  A short prime menu
cannot follow from

1. row solvability;
2. the good-prime condition; or
3. finitely many local privacy inequalities.

A successful prefix selector must use additional **global physical
provenance**—for example p-activity through a source-readable divisor—or
a frequent-bank theorem on the same retained family.

This is a finite-field/local obstruction, not an integer counterexample to
the scalar estimate.

## 6. Consequences for the current search

There are now three honest supplier interfaces, ordered by strength.

### I. Prefix-known same-slot CRT

Best threshold.  Supply coprime measurements of the same unread root before
the target completion is read.  At critical height two root-scale primes
can suffice.

### II. Frequent fixed bank

The existing adaptive larger-sieve terminal applies when the same five-root
prefix predicts short menus at enough primes of a bank.  Individual targets
may agree on different subsets, but the bank and primewise menus are fixed
at the prefix.

### III. Target-selected common-selector product

No prefix prime list is required.  Instead all answer-selected factors must
divide one exact low-height selector; a product larger than its height
forces an exact thin locus.

The current p-active strip realizes I with one large independent row prime.
The generic p-score-unit strip realizes none of I--III from its currently
proved source-local data.

## 7. Updated P0

The highest-value successor is now precise:

> Find, on the generic p-score-unit residual, a physical quantity of degree
> at most one or two in the raw roots whose **same exact integer value**
> acquires many distinct genuine divisor primes from the existing strip,
> recut, or private-divisor supply.

If such a selector has height (O(M)), two independent root-scale factors
are already potentially decisive at (Masymp n^2).  If no such common
selector can be extracted, the next obstruction should show that the
existing private divisor primes genuinely spread among different
(sigma_i)'s / hidden translations rather than concentrating on one
low-height raw moment.

Do not count several primes merely because they occur somewhere in the
same eight-divisor block: product forcing only works when they divide the
same exact selector.
