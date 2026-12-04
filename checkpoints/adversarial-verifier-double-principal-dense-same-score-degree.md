# Adversarial verifier — native same-score double-principal source degree can be quadratic over one field

**Status:** exhaustive finite-field countermodel.  Even after the currently paid native (lambda)-collision and unit-(mu) lanes are deleted, a fixed source connector can have (asymp p^2) opposite connectors admitting root-distinct double-principal same-score completions.

This strengthens the tangent-rank dominance fixture: the source-(mu) dominating branch is not only locally possible; on the full finite-field same-score model it can have genuinely two-dimensional combinatorial size.

It does **not** model the characteristic-zero full-support hollow conditions of one sparse integer set (A).  Its role is to rule out any further one-prime finite-field codegree shortcut.

---

## 1. Fixed native source connector

Work over
[
mathbf F_{17},qquad P(x)=x^3.
]

Fix
[
oxed{c_{01}=(6,11).}
	ag{1}
]

Its score is
[
P(11)-P(6)=10pmod{17}.
]

Let
[
c_{23}=(a_2,a_3)
]
range over ordered chords whose two roots are distinct from (6,11) and from each other.

For every such source quartet
[
(a_0,a_1,a_2,a_3)=(6,11,a_2,a_3),
]
form the four native connector chords
[
c_{02}, c_{13}, c_{03}, c_{12}.
]

---

## 2. Same-score target rows

For each connector (c_{ij}), let the target chord (e_{ij}) run over the complete row
[
oxed{
P(e_{ij}^+)-P(e_{ij}^-)
=
P(c_{ij}^+)-P(c_{ij}^-)
pmod{17}.
}
	ag{2}
]

Thus every native transition
[
c_{ij}	o e_{ij}
]
is on the true modular same-score chart
[
t_0equiv0pmod{17},
]
the chart produced by a native prime dividing the exact integer switch.

Require all twelve roots in
[
c_{01},c_{23},e_{02},e_{13},e_{03},e_{12}
]
to be pairwise distinct.

---

## 3. First and second crossed cells

Use the literal repository B09 holonomies
[
mathcal H_1
=
mathcal H(c_{02},e_{02};c_{13},e_{13}),
]
[
mathcal H_2
=
mathcal H(c_{03},e_{03};c_{12},e_{12}).
]

A completion is retained only when
[
oxed{mathcal H_1=mathcal H_2=1.}
	ag{3}
]

For each cell impose the strongest already-paid genericity conditions:

1. all four native one-chord values
   [
   lambda(c),lambda(e),lambda(c'),lambda(e')
   ]
   are defined and pairwise distinct;
2. every literal B09 numerator/denominator is nonzero;
3. the (mu)-cross-ratio is nonunit:
   [
   operatorname{CR}_mu
e1.
   ]

Hence none of the direct side/crossed (lambda)-collision terminals or the unit-(mu) terminal is available.

---

## 4. Exact exhaustive count

There are
[
15cdot14=210
]
ordered choices for (c_{23}) before the additional B09 conditions.

The exhaustive regression finds
[
oxed{
68
}
	ag{4}
]
distinct opposite source connectors (c_{23}) for which at least one twelve-root target quadruple satisfies all conditions in Sections 2--3.

Thus
[
68
=
0.235ldots,p^2
]
at (p=17).

In particular the degree is not of (O(p)) type in the full same-score finite-field model.

A concrete first completion is
[
c_{23}=(0,2),
]
with
[
(e_{02},e_{13},e_{03},e_{12})
=
((4,1),(13,14),(7,16),(10,15)).
]

---

## 5. What this rules out

No theorem using only

- one native prime;
- same-score B09 transitions;
- twelve distinct root residues;
- both crossed principal equations;
- deletion of all native (lambda)-collision lanes;
- deletion of the unit-(mu) lane

can force a universal
[
O(p)
]
degree from one source connector to the opposite connector.

The finite-field geometry genuinely supports a two-dimensional family.

This is consistent with the exact hollow (p=41) tangent-rank regression, where the double-principal locus projects submersively to ((M_1,M_2)).

---

## 6. What remains available in the actual sparse problem

The integer short-(C_4) branch has much more information than this model:

- fixed nonzero **exact** switch (t_0), not merely (t_0=0mod p);
- exact cubic-score rows, each with (M^{o(1)}) integer chord lifts;
- full-support hollowness in the original sparse score set;
- the D-free curved labels;
- hard/superwide scalar constraints;
- hereditary privacy and high rooted books.

Any successful (O(n))-type source degree or (n^5) count for the dominating branch must use at least one of those genuinely sparse/characteristic-zero inputs.

---

## 7. Regression

`experiments/adversarial_verifier_double_principal_dense_same_score_f17.py`
performs the complete enumeration and asserts the exact count (68).

**Verifier verdict:** the remaining source-(mu)-dominating branch is a true sparse-arithmetic problem.  Further one-prime algebraic rank/codegree refinement alone cannot close it.
