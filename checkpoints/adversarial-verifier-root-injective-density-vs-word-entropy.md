# Adversarial verifier — root-injective density retention follows from the quadratic supplier, but fixed-prime full-label breadth has a second entropy gate

**Status:** two-part audit of main's 2026-12-04 root-injective private-necklace compatibility frontier.

1. **Positive result:** the newly isolated retained-edge threshold
   [
   e(G_{p,t})ge n^{-delta/32+o(1)}m_t
   ]
   is forced on a power-dense portion of the existing bank-equalized raw same-(t) corpus. Thus the local mask/private-necklace compatibility gate can be crossed.
2. **Remaining obstruction:** the later top-dyad full-label route needs one fixed cubic word with support (gg n). If the B09/root-injective prime (p) is fixed at the same time, the extra prime color increases the number of bins from (n^5) to (n^6). Aggregate root-injective density alone does not recover the old (Kgg n) support threshold.

So density localization and prime-word concentration are distinct gates.

---

# Part I. Quadratic source forces high linear edge retention

## 1. Raw four-root records versus value edges

At one exact nonzero hard scalar (t), let
[
a_t
]
be the number of eligible physical four-root records in the original working source.

Up to the existing finite role conventions,
[
a_t=R_t.
]

Let
[
m_t
]
be the number of corresponding value edges in the private-necklace working graph.

One value edge fixes its anchor roots and its represented nonzero cubic difference. The witness multiplicity of that difference is at most
[
L=M^{o(1)}.
]

Therefore
[
oxed{
m_tle a_tle Lm_t.
}
	ag{1}
]

For a genuine root-scale prime (p) and its globally root-injective mask (A_p), define similarly

- (a_{p,t}): retained physical four-root records with all roots in (A_p);
- (m_{p,t}=e(G_{p,t})): retained value edges carrying at least one such witness.

Again
[
oxed{
m_{p,t}le a_{p,t}le Lm_{p,t}.
}
	ag{2}
]

All full-original holes are tested outside this counting and are unaffected by the mask.

---

## 2. Low edge retention implies low record retention

Suppose
[
m_{p,t}<eta m_t.
	ag{3}
]

Using (1)--(2),
[
a_{p,t}
le
Lm_{p,t}
<
Leta m_t
le
Leta a_t.
]

Hence
[
oxed{
a_{p,t}^2
le
L^2eta^2a_t^2.
}
	ag{4}
]

---

## 3. One exact scalar has only boundedly many root-scale divisor marks

The first native prime satisfies
[
pmid t,qquad pasymp n.
]

On the fixed polynomial-height regime
[
|t|le M^{O(1)},
qquad
Mle n^{O(1)}.
]

Therefore a nonzero (t) has only
[
oxed{O(1)}
	ag{5}
]
prime divisors in one fixed-comparable root-scale bank.

This is the same bounded attachment used in the global bank theorem.

---

## 4. Total low-retention quadratic mass

Let
[
mathcal L_eta
=
{(p,t):m_{p,t}<eta m_t}.
]

By (4)--(5),
[
egin{aligned}
sum_{(p,t)inmathcal L_eta}a_{p,t}^2
&le
L^2eta^2
sum_t
#{pinmathcal P:pmid t}
,a_t^2\
&le
oxed{
M^{o(1)}eta^2
sum_ta_t^2.
}
end{aligned}
	ag{6}
]

The right side is
[
M^{o(1)}eta^2 E_8
]
on the retained one-sign/nonzero source.

---

## 5. Compare with the bank-equalized raw lower

The globally root-injective bank theorem explicitly allows a raw-count proof:

> average the true eight-root tuples through the masks before the nonnegative one-prime subgroup projector.

Its frozen output retains
[
oxed{
sum_{p,t}a_{p,t}^2
ge
M^{-o(1)}
sum_ta_t^2
}
	ag{7}
]
at the exponent scale of the original fixed-power excess.

Equivalently, under
[
E_8=n^{5+Delta+o(1)}
]
for the actual excess exponent (Delta>0), the marked corpus has
[
n^{5+Delta-o(1)}
]
mass.

Take
[
eta=n^{-Delta/32}.
	ag{8}
]

Then (6) is
[
n^{-Delta/16+o(1)}E_8,
]
which is power-smaller than (7).

Therefore the complement
[
mathcal H_eta
=
{(p,t):m_{p,t}geeta m_t}
]
carries
[
oxed{
M^{-o(1)}E_8
}
	ag{9}
]
of the marked quadratic mass.

So main's local threshold is not merely plausible:

[
oxed{
	ext{the existing quadratic root-injective supplier forces enough high-retention }(p,t)	ext{ cells.}
}
	ag{10}
]

After the usual (O(log n)) hard-dyad selection, one may choose an excess-carrying dyad supported on such cells and run the conditional marked private-necklace theorem there.

This closes the **density-retention localization** gate at the raw-count level.

---

# Part II. A second entropy gate appears at the fixed-word stage

## 6. The unmarked top-word count uses only (n^5) cubic words

For one top-dyad four-edge startup,
[
mathbf D=(-H_0,G_1,-H_1)
]
is determined by five actual shore roots
[
(a_0,a_1,a_2,b_0,b_1).
]

Thus
[
oxed{
#{mathbf D}le n^5.
}
	ag{11}
]

This is why an unmarked startup excess
[
mathfrak S_{m top}ge n^{6+Delta-o(1)}
]
forces some excess-carrying words with
[
K(mathbf D)ge n^{1+Delta/2-o(1)}
]
after the standard low-support pruning.

---

## 7. Fixing the root-injective B09 prime adds a new color

On the marked carrier every chain also has a genuine first-prime provenance
[
pinmathcal P,
qquad
|mathcal P|=J=n^{1-o(1)}.
]

Define
[
K_p(mathbf D)
]
to be the exact full-label support of word (mathbf D) inside the same (p)-root-injective carrier.

The number of possible bins is now only bounded by
[
oxed{
J,n^5
=
n^{6-o(1)}.
}
	ag{12}
]

An aggregate startup excess
[
n^{6+Delta-o(1)}
]
therefore forces only
[
oxed{
max_{p,mathbf D}K_p(mathbf D)
ge
n^{Delta-o(1)}
}
	ag{13}
]
by bare pigeonhole.

For the relevant fixed-power regime
[
0<Delta<1,
]
this can be far below the
[
Kgg nM^{o(1)}
]
threshold used by the current parallel-chain root-disjoint/KST route.

---

## 8. Sharp distribution model

Take
[
Jasymp n
]
prime colors and (n^5) cubic words.

Put exactly
[
n^Delta
]
canonical chains in every ((p,mathbf D)) bin.

Then the aggregate number of marked startups is
[
Jcdot n^5cdot n^Delta
=
n^{6+Delta+o(1)},
]
yet
[
oxed{
K_p(mathbf D)=n^Deltall n
}
	ag{14}
]
for every fixed prime and word when (Delta<1).

This model respects all outer counting information used in the top-word pigeonhole. It shows that the fixed-(p) breadth cannot be recovered from total marked startup count alone.

---

## 9. What the density theorem does and does not solve

Part I proves that enough hard scalar graphs retain polynomial edge density on a common root-injective prime, so the **private long-necklace extraction** itself can be rerun legally.

It does not say that the later long-necklace/full-label output is concentrated on a single prime strongly enough to recover the old word-support threshold.

The two statements live at different aggregation levels:

[
oxed{
	ext{high edge density per }(p,t)
}
]
versus
[
oxed{
	ext{high exact full-label support per }(p,mathbf D).
}
]

A family can satisfy the first on many cells and still distribute its full-label words uniformly across the (J) prime colors as in (14).

---

## 10. Exact sufficient successors

The remaining prime-word gate would be crossed by any of:

### A. Prime concentration within a broad word

Prove that an excess-carrying cubic word has
[
K_p(mathbf D)
ge
K(mathbf D)n^{-o(1)}
]
for one root-injective (p).

### B. Prime-marked parallel theorem below (Ksim n)

Exploit the extra root-injective structure to pair chains or bound the B09 operator without requiring
[
K_p(mathbf D)gg n.
]

### C. Direct sum over primes

Keep (p) as an orthogonal Hilbert coordinate through the entire parallel-ladder / B09 contraction and sum the fixed-(p) upper bounds only after the operator estimate.

This must be matched to a lower already quadratic in the same prime layers; otherwise the (J^{-1}) entropy from the preceding verifier checkpoint reappears.

### D. Common-chain multi-prime synchronization

Show that a power-large family of the **same actual chains** survives several root-injective prime masks. Then one may use cross-prime exactification instead of fixing one prime.

The current bank theorem does not give this for free because a physical scalar has only boundedly many native divisor primes.

---

## 11. Verifier verdict

**NEWLY PROVED**

The global bank-equalized raw quadratic supplier already forces main's
[
n^{-Delta/32}
]
linear edge-retention threshold on a power-dense portion of the marked mass.

So the local mask/private-necklace compatibility theorem can be activated.

**STILL OPEN**

The later fixed-prime full-label breadth:
[
oxed{
	ext{marked top startup excess}
Longrightarrow
exists(p,mathbf D):
K_p(mathbf D)gg n.
}
]

Bare counting only gives (K_p(mathbf D)ge n^{Delta-o(1)}).

The root-injective density gate and the root-injective parallel-word gate must not be conflated.


---

## 12. Audit after main's bank-first hard-dyad theorem

Main commit
`e67930cb5ea87d0edd22a9f03630255a2e8ceff9`
correctly improves Part I of this checkpoint.

By freezing the bank masks first and then dyadizing the marked square source in
[
(p,t,R_t,R^{m inj}_{p,t},R^{m inj}_{p,t}/R_t),
]
one can retain an excess-carrying marked cell with
[
R^{m inj}_{p,t}=M^{-o(1)}R_t
]
through the standard diagonal-exponent normalization.

Therefore the **per-preselected-(t) density-retention localization problem is closed**.

The conditional private-necklace extraction can indeed be run in the marked working graph while testing holes in the full original ambient graph.

This agrees with Part I above.

### What the bank-first theorem does not prove

The marked hard-dyad cell is still a union over many first primes (p).

Later, after choosing a cubic increment word (mathbf D), let
[
K_p(mathbf D)
]
denote the selected exact full-label support carrying that same prime.

The bank-first theorem supplies root injectivity **objectwise**:
every chain remembers one legal (p).

It does not prove a concentration statement
[
exists p:quad
K_p(mathbf D)ge n^{1+o(1)}
]
for an excess-carrying word.

The modular B09 KST theorem is fixed-prime: two ladder states must live in the same (mathbf F_p) and the same root-injective (A_p).

Thus the later assertion
[
	ext{“parallel-chain pairing preserves the same first-prime provenance”}
]
is a typing statement only if the pairing is restricted within each (p)-fiber.

Once it is so restricted, the quantitative usefulness of KST still depends on the sizes (K_p(mathbf D)).

If
[
K_p(mathbf D)ll n,
]
the generic KST upper
[
K_p(mathbf D)^{3/2}n^{1/2}+K_p(mathbf D)
]
is not smaller than the trivial (K_p(mathbf D)^2) scale.

So the fixed-prime word-support entropy isolated in Sections 6--10 remains a downstream gate.

### Correct updated split

[
oxed{
	ext{bank-first marked hard dyad localization: CLOSED}
}
]

but

[
oxed{
	ext{fixed-}p	ext{ broad full-label word for useful KST: OPEN}.
}
]

This does not affect the verifier's fixed-(D) absolute row-normalized upper, which needs neither root injectivity nor KST.
