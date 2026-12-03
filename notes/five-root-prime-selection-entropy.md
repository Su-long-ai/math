# Five-root prime-selection entropy: why genuine two-prime carriers still fail the prefix terminal

**Branch:** `research/five-root-multiprime-raw-supplier`  
**Status:** proved projection-order obstruction and a source-local no-go for the generic p-score-unit strip. This complements `five-root-independent-multiprime-suppliers.md`.

## 1. The missing datum is not another prime; it is a prefix certificate for the useful prime

The five-root terminal fixes

1. one complete source quartet, hence its literal exact scalar and all source pair scores; and
2. one specified physical root of the target quartet.

Call this the **prefix**.  A modular measurement is legal only if, at this
stage, the modulus can be drawn from a subpower menu and its prediction can
be computed from the prefix.  Equivalently, after fixing the prefix we may
sum over only (M^{o(1)}) possible measurement labels.

This is strictly stronger than saying that every completed target record
carries one or two genuine primes.

### Selection-entropy lemma

Suppose a prefix has (K) actual target completions (R_j).  For every
completion there is a prime (p_j) and, after reading (R_j), a congruence
at (p_j) which uniquely identifies (R_j) among all completions.
If the prefix alone leaves (J) possible prime labels and no one
prefix-measurable label is known to cover more than (D) completions, this
information gives only
[
        Kle JD.
]
In particular, (D=O(1)) is useless when (J) is a full root-scale or
height-scale bank.  “The prime pins the completion once the prime is known”
does not imply “the prefix pins the completion”.

This is just the order of quantifiers.  It is the same reason that a prime
dividing an unknown future jump cannot be unioned for free in the literal
five-root CRT theorem.

## 2. Audit of the existing two-root-scale affine score marks

The support-integration theorem
`notes/support-private-ordinary-projection-two-affine-root-scale-primes.md`
proves a genuine critical-height two-prime extraction.

For an actual collision write its four true binary scores as
[
 egin{matrix}v_1&v_2\v_3&v_4end{matrix},
 qquad
 t=v_1-v_2=v_3-v_4,qquad
 H=v_1-v_3=v_2-v_4.
]
There are global offsets (s,u) and independent primes
(p,qasymp n) such that
[
 pmid t-s,quad q
mid t-s,qquad
 qmid H-u,quad p
mid H-u.
 	ag{1}
]
The typed score rectangle
[
 egin{matrix}
 v_1&v_2+s\
 v_3+u&v_4+s+u
 end{matrix}
]
has exact zero curl and genuine transverse p/q row/column congruences.
The theorem also supplies actual p/q-clean masks; at a fixed prime pair
one can recover missing physical roots using score injectivity.

These are **real independent prime marks**.  Nevertheless (1) does not
supply the five-root terminal.

Take (v_1,v_2) as the source quartet and expose one physical root in the
target upper pair (v_3).

* The p-mark is prefix-measurable: (pmid t-s), and (t,s) are known.
  But it contains no new target information.  On the target row it says
  only (v_3-v_4=tequiv spmod p), which repeats the already-known exact
  scalar relation.
* The q-mark is useful: (qmid H-u) gives
  [
       v_3equiv v_1-upmod q,
  ]
  so on the q-score-injective retained support it recovers the other target
  upper root from the fifth root.
  But (H=v_1-v_3) contains that unread root.  Thus q is not selected by
  the prefix; it is attached only after the useful target score is known.

Therefore the two marks occupy opposite sides of the quantifier barrier:
the prefix-known mark is tautological for the unread slot, while the
nontrivial mark is target-selected.

This does not weaken the original affine two-prime theorem.  It explains
why its own note correctly states a rich fixed-prime-pair structure rather
than a global fifth-scale upper.

## 3. The same problem in the switched-prime rectangle supplier

`notes/support-native-switched-prime-rectangle.md` gives another genuine
independent mark on full excessive mass.  It keeps an old native
(pmid t) and extracts a new divisor
[
        qmid u=a_i-a_j=b_i-b_j,qquad (q,t)=1.
 	ag{2}
]
At a fixed ((p,q)), global score injectivity gives a strong alternating
four-coordinate decoder and a local degree at most (n).

Again the arithmetic is real.  But the new (q) in (2) divides the
cross-record transition (u).  For a five-root source/target prefix that
transition contains an unread target score.  The theorem itself therefore
leaves the total over ((p,q)) open.  This is exactly the selection-entropy
lemma with a powerful fixed-label decoder but no prefix certificate for the
new label.

The old native (pmid t) is prefix-measurable, but the critical-height
single-native-prime raw-moment obstruction shows that it cannot be turned
into the missing target measurement.

## 4. The same problem in the five-root field-flag books

`notes/support-native-five-root-field-flags.md` is particularly useful as
a diagnostic because it already fixes the literal five physical anchors.
For a leaf it has a native prime (p_i) satisfying
[
        f(z_i)equiv Spmod {p_i}.
 	ag{3}
]
On the globally p-clean support, **fixing (p_i) pins (z_i)**.
But the note explicitly observes that (p_i) was not exposed before
(z_i).  Different leaves carry distinct (p_i)'s.

Thus (3) is a family of perfect one-prime decoders selected by the answer
itself.  The book can have polynomially many leaves.  It is a direct
physical example of why “each candidate has a prime that uniquely
identifies it” is not a five-root list bound.

The field-flag rank/splitting alternative may still generate new arithmetic
information, but the native labels themselves are not a short prefix menu.

## 5. Source-local no-go in the generic p-score-unit C08 strip

The p-active strip closes because the first four roots certify the row
prime through
[
 pmidLambda(S)quad	ext{or}quad pmidLambda(S-h),
 qquad
 Lambda(T)=27a^2T-2delta.
 	ag{4}
]
A prime satisfying (4) is a divisor of one of two explicit nonzero
polynomial-height integers read from the source quartet.  Hence only
(M^{o(1)}) p-labels need be enumerated.

Now take the complementary p-score-unit branch
[
 p
mid h,Lambda(S)Lambda(S-h),27a^2.
 	ag{5}
]
For a fixed source quartet, (5) is not a restrictive prime predicate.
The displayed integer in (5) is nonzero and of polynomial height, so in
any polynomial-size good-prime bank only (O(log M)) prime factors are
removed (indeed (M^{o(1)}) is more than enough).  Every other bank prime
is compatible with the **source-local** two-row C08 conditions:
the upper and lower residues (Smod p) and (S-hmod p) are simply two
distinct p-rows, and neither is the unique p-active residue of
(Lambda).

Consequently, from the first four roots alone the generic p-score-unit
arithmetic leaves essentially the whole prime bank available.  Adding a
fifth target root but not its mate does not change this source-local fact.

This proves a useful no-go:

> **The C08 p/q support grid, restricted to its source-local congruences and
> divisor-support rule, cannot by itself turn a generic p-score-unit row
> prime into a subpower five-root prime menu.**

Any successful p-score-unit supplier must add a new prefix-visible
predicate.  It cannot be obtained merely by re-reading the existing
statement “all horizontal translations are divisible by p”, because those
translations involve unread record scores.

## 6. Minimal interfaces that would actually cross the barrier

A new result is enough if it proves any one of the following on a
power-dense retained original family.

### A. Prefix divisor certificate

There is a nonzero polynomial-height integer
[
        F=F(	ext{source quartet},	ext{target anchor})
]
such that the useful score-row prime (pmid F).
Then (p) has only (M^{o(1)}) possible values at the five-root stage.
If in addition the row congruence predicts the target upper score, the
same-slot theorem in `five-root-independent-multiprime-suppliers.md`
applies.

The p-active theorem is exactly this interface with
(F=Lambda(S)Lambda(S-h)), depending only on the first four roots.

### B. A fixed/frequent independent bank

Before reading the target completion, fix a bank of primes and a modular
menu at every prime.  If every surviving completion agrees on enough total
log-weight, the existing adaptive five-root larger-sieve theorem applies.
One answer-selected prime per completion does not meet this condition.

### C. Two prefix-known same-slot factors

Supply two coprime root-scale moduli (p_1,p_2asymp n), both selected from
the prefix and both measuring the same target upper score.  At
(Masymp n^2) their product recovers the unread positive root directly.

### D. Prefix compression of an auxiliary-root CRT

If a multi-prime identity has the form
[
        P(r)equiv A_j+P(s_j)pmod {q_j},
]
prove that all (P(s_j))'s lie in a common (M^{o(1)}) menu determined by
the five-root prefix.  Only then do the genuine B07 distinct-(q_j)
measurements become a legal terminal input.

## 7. Updated highest-value residual

The supplier search should now be narrower.

1. Do **not** search for another post-target prime attached to a hidden
   transition; both the affine two-prime and switched-prime constructions
   already show that this is plentiful but insufficient.
2. Search inside the generic p-score-unit strip for a prefix polynomial
   (F) whose prime support captures the useful row prime on a
   power-dense branch.
3. Failing that, try to prefix-compress the auxiliary endpoints in the B07
   common-root multi-prime CRT.
4. If both fail, the correct obstruction target is a critical-height
   physical family with a fixed five-root prefix, polynomially many
   completions, generic p-score-unit source data, and distinct
   answer-selected row primes.  Such a family would show that the
   selection-entropy barrier is not only formal.

The already-refuted short menu at one native divisor of the scalar should
not be revisited.
