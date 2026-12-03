# B09/A02 — fixed-root row fibre connects the weighted companion obstruction to harmonic rows

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** PROVED on the current raw-injective old-first-prime clean chart. This is an interface theorem, not a scalar-eighth closure.

The weighted pair-state refinement produces the rooted load
[
L_a(t)
=
sum_{substack{R:,ain V(R)}}rac1{N_{g(R)}}
]
and its (3/2)-moment
[
R_{3/2}(t)=sum_aL_a(t)^{3/2}.
]

The existing harmonic inverse uses
[
H_p(t)
=
sum_{g:C_g(t)>0}rac1{N_g}.
]

This note proves the missing deterministic comparison
[
oxed{
L_a(t)ll M^{o(1)}H_p(t)
}
]
for every physical root (a) on the same clean exact-level branch.
Consequently
[
oxed{
R_{3/2}(t)^2
ll
M^{o(1)}A_t^2H_p(t).
}
]

No row weight is changed.

---

## 1. Fixed root + fixed row + fixed exact level has subpower record fibre

Work on the current historical critical old-prime chart, where:

- (pasymp Masymp n^2);
- the retained raw score dictionary is injective modulo (p);
- the four-root records are on one fixed exact nonzero level (t);
- zero-score/shared-root/denominator-degenerate lanes have already been
  separated.

For a directed chord
[
c=(x,y)
]
write
[
D(c):=P(x)-P(y),
qquad
D(c)equiv gpmod p.
]

A physical record at level (t) is an ordered pair of directed chords
[
R=(c,c')
]
with
[
D(c)-D(c')=t.
	ag{1}
]
Since (pmid t), both chords lie in the same original first-prime row (g).

Fix:

1. one physical root (ain A);
2. one original row (g);
3. one of the finitely many roles of (a) inside the first chord;
4. the exact level (t).

For definiteness take
[
x=a.
]

The row congruence gives
[
P(y)equiv P(a)-gpmod p.
	ag{2}
]
On the retained raw-injective dictionary, (2) determines (y) with only the
already-allowed (M^{o(1)}) lift multiplicity (in the critical
(pasymp M) regime this is in fact bounded).

Thus the exact integer score
[
D(c)=P(a)-P(y)
]
has only (M^{o(1)}) possibilities.

Equation (1) then fixes
[
D(c')=D(c)-t.
	ag{3}
]

On the retained nonzero binary-score chart, the standard cubic
difference/divisor theorem gives only
[
M^{o(1)}
]
ordered physical chords (c') with the prescribed exact score (3).
The separately paid zero-score lane may be restored at its existing cost.

Therefore, for one prescribed root role,
[
#{R:,g(R)=g, t(R)=t, a	ext{ in that role}}
le
M^{o(1)}.
	ag{4}
]

There are only (O(1)) root roles, so
[
oxed{
d_{a,g}(t)
:=
#{R:,g(R)=g, t(R)=t, ain V(R)}
le
M^{o(1)}.
}
	ag{5}
]

Every extra B09/A02 code, endpoint-disjointness, exact-lift or orientation
restriction only decreases this fibre.

---

## 2. Pointwise rooted load is bounded by the harmonic-row load

By definition,
[
L_a(t)
=
sum_grac{d_{a,g}(t)}{N_g}.
	ag{6}
]

Using (5),
[
L_a(t)
le
M^{o(1)}
sum_{g:C_g(t)>0}rac1{N_g}.
]
Hence
[
oxed{
L_a(t)
ll
M^{o(1)}H_p(t)
}
	ag{7}
]
uniformly in (a).

This is the exact rooted-to-harmonic bridge.

Notice what makes it legal:

- (g) is the original row appearing in the original (1/N_g) weight;
- (t) is the original exact level;
- the root (a) is an actual record root;
- no crossed B09 row is substituted for (g).

---

## 3. Consequence for the (3/2)-moment

Let
[
L_{max}(t):=max_aL_a(t).
]
Then
[
R_{3/2}(t)
=
sum_aL_a^{3/2}
le
L_{max}(t)^{1/2}
sum_aL_a.
	ag{8}
]

For four-distinct records, counting the four physical root roles gives
[
sum_aL_a(t)=4A_t.
	ag{9}
]
With a finite role refinement, the same identity holds up to an absolute
constant.

Using (7)--(9),
[
oxed{
R_{3/2}(t)
ll
M^{o(1)}A_tH_p(t)^{1/2}.
}
	ag{10}
]
Therefore
[
oxed{
R_{3/2}(t)^2
ll
M^{o(1)}A_t^2H_p(t).
}
	ag{11}
]

Insert this into the weighted pair-state theorem:
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
A_t^2H_p(t)J_t^2.
}
	ag{12}
]

This is a legal harmonic-row form of the companion-root upper.

---

## 4. Comparison with the existing four-word bounds

The current simultaneous bounds include
[
A_t^2J_t^3
	ag{13}
]
and
[
nJ_t^4.
	ag{14}
]

Since C03 already proves
[
J_tll M^{o(1)}H_p(t),
	ag{15}
]
the harmonic form (12) is not automatically stronger than (13):
replacing (J_t) by the larger quantity (H_p(t)) can lose.

Its value is instead the inverse implication.

If the weighted pair-state branch is near the old (nJ_t^4) scale, so that
[
R_{3/2}(t)^2
ge
n^{1-eta-o(1)}J_t^2,
	ag{16}
]
then (11) forces
[
oxed{
H_p(t)
ge
n^{1-eta-o(1)}
left(rac{J_t}{A_t}ight)^2.
}
	ag{17}
]

Equivalently, with the record-mass weighted mean reciprocal row size
[
q_t:=rac{J_t}{A_t},
	ag{18}
]
the surviving companion-root branch must satisfy
[
oxed{
H_p(t)ge n^{1-eta-o(1)}q_t^2.
}
	ag{19}
]

Thus the only way the free-root pair-state tensor can remain sharp is by
coexisting with a quantitatively large original harmonic-row load.

---

## 5. Combine with the stable rooted-load carrier

On the stable branch of
`b09-a02-root-load-stability-inverse.md`, a set of physical roots
[
mathcal R_*
]
carries a polynomial/subpower fraction of the rooted reciprocal mass and has
nearly constant load
[
L_a(t)asymp n^{o(1)}lambda_*,
qquad
ainmathcal R_*.
	ag{20}
]

Equation (7) gives immediately
[
oxed{
lambda_*
ll
M^{o(1)}H_p(t).
}
	ag{21}
]

Therefore the extracted root carrier lives entirely inside the same
harmonic-row scale already used by C03/C06/C08.

No additional projection is needed to pass from the weighted pair-state
inverse to the harmonic-row theta branch.

---

## 6. Exact role of this bridge in the current proof

The current moving-denominator line now has the following legal chain:

[
	ext{literal B09/A02 pair-state}
longrightarrow
R_{3/2}(t)
longrightarrow
	ext{single-scale rooted carrier}
longrightarrow
H_p(t).
	ag{22}
]

Every arrow preserves:

- exact (t);
- original (p)-row provenance;
- original (1/N_g) weights;
- actual physical roots;
- the existing one-character B09 holonomy.

This does **not** create a second independent character or a new
(p^{-1}) gain.

It merely routes the surviving weighted companion-root concentration to an
already-existing deterministic inverse quantity.

---

## 7. Scope / zero-score guardrail

The proof of (5) uses the standard fixed nonzero exact binary-score fibre for
the complementary chord.

If the complementary score in (3) is zero, use the repository's already
separated zero-score/shared-root ledger; do not fold that lane back into the
generic statement by claiming a uniform nonzero divisor theorem there.

Likewise, this note is for the current old-prime raw-injective chart.  It
does not assert the same pointwise fibre at a new non-injective root-scale
prime without restoring its physical lift multiplicity.

---

## 8. Successor

The remaining question is now genuinely downstream of harmonic-row
selection:

> on the same exact level (t), can the stable root set
> (mathcal R_*) from the (R_{3/2}) inverse be retained with polynomial
> mass inside the existing harmonic-row endpoint-disjoint graph / theta?

A positive answer feeds the literal B09 one-character data into the
already-built common-boundary theta without reopening denominator or
normalization issues.

A negative answer must identify the exact loss between the uniform rooted
mass and the distinct-row harmonic graph; that loss would be the next
weighted obstruction.

---

## 9. Verdict

**PROVED**
[
d_{a,g}(t)le M^{o(1)}
]
on the current clean raw-injective old-prime chart.

**PROVED**
[
L_a(t)ll M^{o(1)}H_p(t).
]

**PROVED**
[
R_{3/2}(t)^2
ll
M^{o(1)}A_t^2H_p(t).
]

**CURRENT RESIDUAL**
A pair-state branch which remains close to the old (n)-degree endpoint is
already a harmonic-row branch on the same physical records.
