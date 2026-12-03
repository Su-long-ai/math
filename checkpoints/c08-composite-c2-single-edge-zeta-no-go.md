# C08 verifier — fixed composite c2 does not fix a single-edge zeta fibre

**Status: PROVED operator-scope correction for the new fixed-H return fan. Scalar eighth remains OPEN at genuine path-label collision.**

C04 checkpoint 45 proves a useful **single-edge rooted theorem**:

> fix one physical source chord (c) and one nonzero edge voltage
> [
> zeta(e)=t,rac r h;
> ]
> then the one existing B09 character gives an (L^{-1+o(1)})
> fourth-moment saving on a family of target chords with that same
> (zeta).

C08 now proves that a fixed-((H_*,e_*)) heavy return book has one common
**composite path coefficient**
[
c_2(mathcal P)=C_*,
]
and hence every first return order is (m>2).

These facts do **not** imply that checkpoint 45 applies directly to the
three-edge return arms.

For a composite all-unity path
[
mathcal P=e_1^{arepsilon_1}cdots e_k^{arepsilon_k},
]
[
oxed{
c_2(mathcal P)
=
sum_iarepsilon_i c_2(e_i)
=
9a^2sum_iarepsilon_izeta(e_i).
}
	ag{1}
]

Fixing the left side fixes only the signed **sum** of the physical edge
voltages.  It does not fix any individual (zeta(e_i)).

Therefore the inference

[
oxed{
c_2(mathcal P)	ext{ fixed}
Longrightarrow
	ext{one physical edge lies in a fixed-}zeta	ext{ CP45 fibre}
}
]

is false without an additional path-to-edge localization theorem.

---

## 1. Exact formal two-edge countermodel

For one all-unity edge, the leading Laurent recursion gives
[
c_2(e)=rac KB,
	ag{2}
]
where (K
e0) is the exact level parameter and (B) is the live edge
shape denominator.

Consider two-edge words with signs (+,-):
[
mathcal P_B
=
e(B,L_1,K)circ e(B,L_2,K)^{-1}.
]

Then
[
c_2(mathcal P_B)
=
rac KB-rac KB
=
0
	ag{3}
]
for every nonzero (B).

But the individual edge voltages are
[
c_2(e)=K/B.
]

Thus the two words
[
mathcal P_1,qquad
mathcal P_2
]
both have the same composite coefficient
[
c_2=0,
]
while their first-edge voltages are respectively
[
K,qquad K/2.
]

Taking (L_1
e L_2) prevents the two-edge word from being a trivial
edge/inverse cancellation: the higher Laurent coefficients differ even
though the order-2 sum vanishes.

So even in the exact physical all-unity formal group, fixed composite
(c_2) does not determine an edge-level (zeta).

---

## 2. The same issue for three-edge fixed-edge returns

The actual C01 high-load arm is a three-edge prefix obtained by cutting one
fixed closing edge from a four-edge word.

Write
[
mathcal P=e_1e_2e_3
]
with the physical traversal signs absorbed into the oriented edge germs.

Then
[
c_2(mathcal P)
=
c_2(e_1)+c_2(e_2)+c_2(e_3).
	ag{4}
]

The fixed total graph/chord voltage and fixed closing edge determine the
sum (4), but leave a two-dimensional redistribution of the three individual
edge voltages before the other physical labels are imposed.

No equation in the fixed-H extraction sets
[
c_2(e_i)=	ext{constant}
]
for one chosen (i).

Thus a family with first return order
[
m>2
]
has common **path** voltage, not automatically common **edge** voltage.

---

## 3. Why C04 checkpoint 45 is genuinely edge-level

Checkpoint 45 fixes one source chord (c), one target chord (d), and
[
zeta(c,d).
]

Its key input is the all-boundary fibre theorem
[
#{d:
c,zeta,
u(d)=q
	ext{ fixed}}
le32.
	ag{5}
]

The multiplicative character moment then groups actual **target chords**
by the one-edge phase
[

u(d)=lambda(d)/mu(d).
]

For a three-edge path arm there is no single target chord (d) whose
one-edge ((zeta,
u)) equals the composite return state.

Replacing the path by one of its edges discards the other edge labels;
Cartesian-completing the missing source-target combinations is exactly the
forbidden path-vs-rectangle enlargement already isolated by C03 checkpoint
77.

---

## 4. Safe use of checkpoint 45

The single-edge character theorem may be used on the return book only after
one proves at least one of the following.

### Edge localization
A polynomial fraction of the weighted fixed-order fan has one specified
physical port (e_i) with
[
zeta(e_i)=zeta_*
]
fixed.

### Bounded path-to-edge synthesis
There is a deterministic analysis/synthesis map from the composite arm state
to one CP45 edge fibre with (M^{o(1)}) norm/multiplicity.

### Genuine path character theorem
One proves a fourth-moment/collision estimate directly for the actual path
label, without inserting missing Cartesian edges.

None follows merely from common composite (c_2).

---

## 5. Relation to the new five-state extraction

C08's fixed-((H_*,e_*)) theorem remains valid:

[
L(e_*)ge n^{ho-o(1)}
Longrightarrow
	ext{a weighted fixed-order fan of exponent }ho/5.
]

This checkpoint only corrects the **next** inference.

The broad return colours at
[
min{5,8,10,11,13}
]
are real physical path invariants, but the legal one-character CP45 saving
is still an edge operator.

Thus the current broad-colour successor is a genuine path-level
collision/operator problem.

---

## 6. Verifier ledger

- fixed total first path voltage in high-load book: **PROVED**;
- (m=2) excluded there: **PROVED**;
- weighted fixed-order fan exponent (ho/5): **PROVED**;
- CP45 single-edge fixed-(zeta) fourth moment: **PROVED**;
- fixed path (c_2) implies a fixed edge (zeta): **FALSE**;
- direct CP45 application to the three-edge return arm: **NOT TYPED**;
- genuine path-label collision estimate: **OPEN / highest-value successor**.

No global `STATUS.md` or `HANDOFF.md` edit is made.
