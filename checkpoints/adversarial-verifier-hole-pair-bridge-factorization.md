# Adversarial verifier — pair-state bridge kernel factors through the original hard graph and re-exposes the one-center row/column copy

**Status:** exact operator factorization of the new principal-free hole pair-state model.

The pair-state isometry is valuable because it places the target-scale hole mass on actual root pairs without derivative-word replication. But the represented bridge relation itself contains no new spectral axis: it is exactly a row/column lift of the original fixed-(t) bipartite hard graph.

This identifies the next normalization gate sharply.

---

## 1. Pair-state bridge depends on only two of the four roots

Recall
[
q=(a,b)inmathcal Q_t,
qquad
q'=(a',b')inmathcal Q_t.
]

The represented bridge mark is
[
E_t(q,q')
=
t-P(a)+P(b').
	ag{1}
]

Therefore
[
1_{{E_t(q,q')in V}}
]
depends only on

- the first root (a) of the source pair-state;
- the second root (b') of the target pair-state.

It is completely independent of the source (b) and target (a').

---

## 2. Original hard graph

Let
[
mathcal A,mathcal B
]
be the two physical root-role copies of (A).

Define the original fixed-(t) represented graph operator
[
oxed{
A_t(a,b')
=
1_{{t-P(a)+P(b')in V}}.
}
	ag{2}
]

One may insert the actual represented-edge multiplicity / row normalization later; the support identity below is literal.

---

## 3. Row and column aggregation maps

Define
[
P_L:ell^2(mathcal Q_t)	oell^2(mathcal A)
]
by
[
oxed{
(P_Lf)(a)
=
sum_{substack{b\(a,b)inmathcal Q_t}}f(a,b).
}
	ag{3}
]

Define
[
P_R:ell^2(mathcal Q_t)	oell^2(mathcal B)
]
by
[
oxed{
(P_Rf)(b)
=
sum_{substack{a\(a,b)inmathcal Q_t}}f(a,b).
}
	ag{4}
]

Their adjoints copy one root-coordinate value back to every compatible hole pair-state.

---

## 4. Exact bridge factorization

Let
[
K_t(q,q')
=
1_{{E_t(q,q')in V}}.
]

For arbitrary (f,ginell^2(mathcal Q_t)),
[
egin{aligned}
langle f,K_tgangle
&=
sum_{a,b'}
A_t(a,b')
left(
sum_{b:(a,b)inmathcal Q_t}overline{f(a,b)}
ight)
left(
sum_{a':(a',b')inmathcal Q_t}g(a',b')
ight)\
&=
langle P_Lf, A_tP_Rgangle.
end{aligned}
]

Hence
[
oxed{
K_t=P_L^*A_tP_R.
}
	ag{5}
]

This is an exact physical identity.

---

## 5. The aggregation norms are the hole row/column degrees

For a fixed first root (a), put
[
h_L(a)
=
#{b:(a,b)inmathcal Q_t}.
]

Then the block
[
(f(a,b))_bmapstosum_bf(a,b)
]
has norm
[
sqrt{h_L(a)}.
]

Therefore
[
oxed{
|P_L|^2
=
max_a h_L(a)
le n.
}
	ag{6}
]

Similarly
[
oxed{
|P_R|^2
=
max_b h_R(b)
le n.
}
	ag{7}
]

Thus the naive pair-state bridge estimate is only
[
oxed{
|K_t|
le
n,|A_t|.
}
	ag{8}
]

The possible full factor (n) is not an artefact of derivative-word decoration. It is the old shared-root / one-center replication appearing as row/column aggregation.

---

## 6. Weighted hole vector under the aggregation maps

The isometric principal-free vector is
[
u_t(a,b)
=
sqrt{r(P(a)-P(b))}
]
on (mathcal Q_t).

Its norm is
[
|u_t|_2^2=B_t.
]

But
[
(P_Lu_t)(a)
=
sum_{b:(a,b)inmathcal Q_t}
sqrt{r(P(a)-P(b))},
	ag{9}
]
and similarly on the right.

Even with
[
r(s)le M^{o(1)},
]
Cauchy gives only
[
|(P_Lu_t)(a)|^2
le
h_L(a)
sum_b r(P(a)-P(b)).
	ag{10}
]

A row containing (h_L(a)asymp n) hole pairs can therefore recreate the full one-center factor.

So the raw hole lower
[
B_tgtrsim d^2
]
does not automatically survive one bridge application at the same normalization.

---

## 7. This recovers the old one-center barrier in new coordinates

The earlier one-center startup theorem found that positive two-edge wedges through one physical center have unavoidable scale
[
nd^2
]
rather than (d^2).

Equation (8) is the operator version of the same phenomenon.

The pair-state model has successfully killed:

- the scalar principal direction;
- derivative-word replication;
- root-pair lift multiplicity.

What remains is exactly the **physical root-center aggregation**.

So this factorization is a consistency check: no power saving has been manufactured.

---

## 8. The induced two-step pattern contains more information than one bridge

A private necklace does not merely require one represented pair-state bridge.

For its states
[
q_i
]
one has simultaneously
[
q_ileadsto q_{i+1},
qquad
q_ileadsto q_{i+2},
]
and every other ordered cross relation is absent.

Therefore the useful object is not the one-step operator (K_t) alone.

A valid successor must exploit at least one of:

1. a **two-center / two-step codegree** for
   [
   A_t(a_i,b_{i+1})A_t(a_i,b_{i+2});
   ]
2. the simultaneous hole constraints on all other pair-state pairs;
3. normalized row/column aggregation using the actual hole loads;
4. a TT* in which the repeated root-center diagonal is separated and paid before (P_L,P_R) are synthesized.

This is exactly the multi-center requirement already forced by the positive normalization no-go.

---

## 9. Normalized aggregation candidate

For later use define the hole degrees
[
h_L(a),qquad h_R(b).
]

On positive-degree rows introduce normalized maps
[
(widetilde P_Lf)(a)
=
h_L(a)^{-1/2}
sum_{b:(a,b)inmathcal Q_t}f(a,b),
]
[
(widetilde P_Rf)(b)
=
h_R(b)^{-1/2}
sum_{a:(a,b)inmathcal Q_t}f(a,b).
]

Then
[
oxed{
|widetilde P_L|=|widetilde P_R|=1.
}
	ag{11}
]

The bridge factors as
[
oxed{
K_t
=
widetilde P_L^*
D_L^{1/2}
A_t
D_R^{1/2}
widetilde P_R,
}
	ag{12}
]
where
[
D_L(a)=h_L(a),
qquad
D_R(b)=h_R(b).
]

Thus the entire remaining one-center normalization is concentrated in the explicit diagonal hole-degree weights
[
D_L^{1/2},D_R^{1/2}.
]

This is the correct state for a two-center TT* or inverse theorem.

---

## 10. Verifier verdict

**PROVED**
[
oxed{
K_t=P_L^*A_tP_R
=
widetilde P_L^*
D_L^{1/2}A_tD_R^{1/2}
widetilde P_R.
}
]

The hole pair-state model introduces no hidden spectral gain.

**LIVE**

Exploit the simultaneous step-1/step-2 represented relations and the remaining holes to beat the explicit hole-degree diagonal weights, or route high hole-degree concentration to a structured inverse.
