# Adversarial verifier — attached-prime banks cannot repeatedly probe one fixed exact-level carrier

**Status:** proved divisor-budget incompatibility between common-carrier synchronization and attached native-prime selection.

The cross-prime determinant route needs the **same actual physical chord set** to be seen at several primes.  The current synchronized-book constructions, however, are attached to exact nonzero scalar increments:

- a native vertical book has one exact level (h) with (qmid h);
- a first-prime fixed-level branch has one exact scalar (t) with (pmid t).

For one fixed book these exact integers are fixed before the prime is read.

Hence a large bank of attached primes cannot all act on that same book.

---

## 1. Elementary divisor ceiling

Let
[
0
e minmathbf Z,
qquad
|m|le n^C
]
for some fixed (C).

Suppose
[
q_1,ldots,q_r
]
are distinct primes satisfying
[
q_ige n^	heta
]
for one fixed (	heta>0), and every (q_imid m).

Then
[
n^{	heta r}
le
prod_{i=1}^r q_i
le
|m|
le
n^C.
]

Therefore
[
oxed{
rle C/	heta.
}
	ag{1}
]

So every fixed nonzero polynomial-height exact integer has only (O_{C,	heta}(1)) attached primes from any polynomial prime scale.

---

## 2. Apply to a fixed native synchronized book

A root-private synchronized vertical book fixes one exact nonzero level
[
h
]
for every leaf.

The physical root range is polynomial in (n), and for the cubic score one has
[
|h|le n^{O_P(1)}.
	ag{2}
]

Every native prime used to define that vertical book satisfies
[
qmid h.
	ag{3}
]

At the root-scale bank
[
qasymp n,
	ag{4}
]
(1) gives
[
oxed{
#{qasymp n:qmid h}=O_P(1).
}
	ag{5}
]

At the critical geometric scale
[
Masymp n^2
]
and a cubic score height (O(M^3)), the crude explicit ceiling is already
[
#{qge n:qmid h}le6+O_P(1/log n),
	ag{6}
]
up to fixed coefficient/scaling constants.

Thus the same exact-(h) book cannot be a native book for (n^c) different root-scale primes.

---

## 3. The same obstruction holds for first-prime attachment to one exact scalar

If one fixes one exact nonzero scalar level
[
t
]
and the first-prime mark is
[
pmid t,
]
then the identical argument gives only (O_P(1)) primes in any polynomially large prime scale.

Therefore a large first-prime bank in the global positive inverse is created by **different exact scalars using different divisors**.

It is not a large bank of independent probes of one fixed exact-(t) physical carrier.

This is the same quantifier distinction as in the five-root attached-prime entropy checkpoint.

---

## 4. Consequence for modular-curve exactification

The previous verifier theorem says:

> if one fixed physical chord set lies on degree-(D) modular curves for enough primes whose product beats the evaluation-minor height, then the set lies on one exact degree-(D) curve.

For an attached native prime
[
qmid h
]
on one fixed exact-(h) synchronized book, the number of available primes is bounded by (5).

That may be enough only when the determinant height can be beaten by this bounded product.  In the current root-scale/cubic-height regime it is generally **not** a free source of the fixed (r) independent probes required by the degree-(D) theorem, especially for (Dge2).

More importantly, one cannot invoke the global (n^{1-o(1)}) root-scale bank after fixing the book: almost all those primes divide other levels, not this (h).

Thus the two desirable operations
[
	ext{freeze one exact-level carrier}
]
and
[
	ext{retain a polynomial bank of attached native primes}
]
do not commute.

---

## 5. What kind of prime can still exactify one fixed book

A cross-prime determinant route on one fixed physical carrier needs probes whose availability is **not** limited by divisors of one already-fixed nonzero polynomial-height integer.

Legal possibilities include:

### A. Independent auxiliary probe primes

The physical chord set is reduced modulo primes chosen independently of (h) or (t), and the modular carrier theorem remains valid for those reductions.

Then a genuine large bank may act on the same integer points.

### B. Different attached selectors with a common point set

Several exact low-height integers attached to the same physical carrier provide genuinely independent prime supports, and the proof keeps which selector each prime divides.

The product budget must be paid honestly; one scalar divisor bank cannot be counted repeatedly.

### C. Direct one-prime modular payment

Avoid exactification and prove the weighted boundary-square estimate directly on the rich modular curve at the single attached prime.

This is especially natural when the modular curve came from the same (q)-native operator that created the book.

### D. Exactify through integer geometry, not prime repetition

Use the actual integer cubic equations / resultants / coupled curls on the fixed book to derive an exact carrier without requiring many reductions of that book.

---

## 6. Relation to the existing large-bank theorems

There is no contradiction with the repository statements that:

- a hypothetical scalar excess supplies (n^{1-o(1)}) typical root-scale primes;
- almost every typical prime pair contains a polynomial synchronized strip;
- one may build subpower mask libraries over all eligible prime pairs.

Those are global statements with quantifiers
[
orall	ext{ many primes}quad
exists	ext{ some heavy scalar/strip/book}.
]

The present statement concerns
[
exists	ext{ one fixed exact-level book}quad
#{	ext{attached primes supporting this same book}}=O(1).
]

Both are simultaneously true.

---

## 7. Verifier verdict

**FALSE SHORTCUT**

[
oxed{
	ext{freeze one exact-}h	ext{ synchronized book}
+
	ext{reuse the global native prime bank on that book}.
}
]

**SURVIVES**

- global abundance of attached primes across varying scalars;
- one-prime rich modular carrier extraction on a fixed book;
- coefficient-free determinant exactification if genuinely independent probes of the same point set are supplied.

**UPDATED MODULAR-CARRIER P0**

Either construct an **independent** prime-probe bank on one fixed physical carrier, or pay the rich attached-prime modular carrier directly at one prime.

No scalar-eighth closure is claimed.
