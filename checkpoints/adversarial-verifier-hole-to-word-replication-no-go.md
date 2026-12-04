# Adversarial verifier — one scalar hole coordinate can replicate into polynomially many derivative words

**Status:** proved an exact projection-order obstruction to the naive direct-sum decoration
[
clongmapsto(oldsymboldelta,c).
]

The long branch now has:

- a positive principal-free scalar hole vector (Q_{m hole}v_t);
- subpower physical completion from each fixed ((t,oldsymboldelta,c)) state to a true necklace.

These two facts do **not** imply a bounded analysis map from the scalar hole Hilbert space into the orthogonal direct sum over derivative words.

The reverse copy degree can be polynomially huge.

---

## 1. Fix one deterministic off-cycle role

Fix a bounded necklace length
[
2ell,qquad ellge3.
]

Choose once and for all one off-cycle cross position
[
(i_*,j_*),
qquad
j_*
otin{i_*,i_*-1}.
]

For every private necklace at fixed scalar (t), define its selected hole
[
oxed{
c=t-X_{i_*}+Y_{j_*}.
}
	ag{1}
]

Because the two shore score rosters are subsets of
[
S=P(A),
qquad
|S|le n,
]
the selected hole can take at most
[
oxed{n^2}
	ag{2}
]
integer values at this fixed (t).

No arithmetic estimate is used here.

---

## 2. Pigeonhole forces a high-copy scalar hole

Let
[
mathcal N_ell(t)
]
be the number of genuine private normalized (2ell)-necklace codes at the fixed scalar (t).

For one hole value (c), put
[
m_t(c)
=
#{	ext{codes with selected hole }c}.
]

Then
[
sum_cm_t(c)=mathcal N_ell(t)
]
and by (2),
[
oxed{
max_cm_t(c)
ge
rac{mathcal N_ell(t)}{n^2}.
}
	ag{3}
]

Thus one **single scalar Hilbert coordinate** can support a polynomial number of different physical necklaces.

---

## 3. Convert code replication into derivative-word replication

The verifier already proved:

[
oxed{
(t,oldsymboldelta,c)
Longrightarrow
M^{o(1)}
	ext{ private codes}.
}
	ag{4}
]

Let
[
D_t(c)
=
#{
oldsymboldelta:
exists	ext{ private code at }(t,oldsymboldelta,c)
}.
]

Combining (3)--(4),
[
oxed{
D_t(c)
ge
M^{-o(1)}
rac{mathcal N_ell(t)}{n^2}
}
	ag{5}
]
for some selected hole (c).

So the same raw hole coordinate can occur in polynomially many orthogonal derivative-word blocks.

---

## 4. Scale on the actual long branch

The private induced extraction supplies
[
mathcal N_ell(t)
ge
M^{-o(1)}d^{2ell},
qquad
d=U/n.
]

Therefore some hole coordinate has derivative-word copy degree
[
oxed{
D_t(c)
ge
M^{-o(1)}
rac{d^{2ell}}{n^2}.
}
	ag{6}
]

At the top hard scale
[
dasymp n,
]
this is
[
oxed{
D_t(c)
ge
n^{2ell-2-o(1)}.
}
	ag{7}
]

This is a huge polynomial replication factor.

---

## 5. Consequence for a naive Hilbert decoration map

Suppose one defines the formal copy map
[
J_{m copy}|cangle
=
sum_{oldsymboldelta:,(oldsymboldelta,c)	ext{ occurs}}
|oldsymboldelta,cangle.
	ag{8}
]

Then
[
|J_{m copy}|cangle|_2^2
=
D_t(c).
]

Hence
[
oxed{
|J_{m copy}|_{2	o2}
ge
D_t(c)^{1/2}.
}
	ag{9}
]

Using (6),
[
oxed{
|J_{m copy}|
ge
M^{-o(1)}
d^ell/n.
}
	ag{10}
]

At (dasymp n),
[
|J_{m copy}|
ge
n^{ell-1-o(1)}.
]

Therefore the operation

> “keep the same positive hole mass and simply make the derivative word an orthogonal direct-sum coordinate”

is normalization-invalid.

It creates polynomial (L^2) mass.

---

## 6. Why the bounded reverse fibre does not help

The map
[
(oldsymboldelta,c)
longmapsto
{	ext{physical codes}}
]
has subpower fibres.

That controls **synthesis from a decorated state into a code**.

The needed scalar-to-decorated placement goes in the opposite direction:
[
c
longmapsto
{oldsymboldelta}.
]

A small fibre in one direction does not control this reverse degree.

This is exactly the same projection-order phenomenon previously seen in:

- the Ceva common-base (h) copy;
- prime-selection entropy;
- outer-record replication in B09 chord collapse.

---

## 7. What a legal across-word map must do

To use the hole lower in a derivative-word-resolved operator, one needs one of:

### A. Partition the scalar hole mass

Choose coefficients
[
a_{oldsymboldelta,c}
]
with
[
oxed{
sum_{oldsymboldelta}|a_{oldsymboldelta,c}|^2
le
M^{o(1)}
}
	ag{11}
]
for every raw hole coordinate (c).

Then
[
f(c)mapsto
(a_{oldsymboldelta,c}f(c))_{oldsymboldelta}
]
is Bessel.

The coefficients must come from actual positive/code weights; they cannot be inserted after the target word is known.

### B. Work on an occurrence measure whose total norm is already controlled

Start from a genuine positive measure on
[
(oldsymboldelta,c)
]
before collapsing to the raw scalar hole coordinate, and prove its square mass is bounded by the original scalar source.

### C. Avoid decorating by the full word

Find a local state, read before target completion, which has bounded multiplicity over (c) but still suffices for the fixed-(D) / B09 upper.

This would be preferable.

---

## 8. Support-level sharpness

The compact Sidon private-necklace obstruction from the historical support branch has, at fixed dense hard scalars, (gg n^{2ell}) induced necklaces while the selected hole has only (O(n^2)) possible values.

So the replication scale
[
n^{2ell-2}
]
from (7) is already realized at the support-combinatorial level.

The model is not cubic, so it does not refute a cubic square-function theorem. It shows the gain must use genuinely cubic/root-level structure or original weights.

---

## 9. Verifier verdict

**SURVIVES**

- raw hole projection is principal-free and has target-scale positive mass;
- fixed decorated ((t,oldsymboldelta,c)) state has subpower physical completion.

**FALSE SHORTCUT**

[
oxed{
	ext{raw hole Hilbert mass}
Longrightarrow
	ext{orthogonal direct sum over all derivative words}
}
]
at bounded norm.

The reverse word-copy degree can be (n^{2ell-2-o(1)}).

**LIVE**

Construct a true Bessel/partition-of-mass map from hole coordinates into a **smaller local state** or prove an occurrence-space square-function bound from the original positive weights.
