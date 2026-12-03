# B09/A02 — dyadic weighted pair-state closure retains the final row weight

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** PROVED dyadic sharpening of the weighted pair-state bound. On a common outer-row dyad (N_gasymp G), a surviving near-(n)-degree branch forces rooted/harmonic load at scale at least (n/G). Scalar eighth remains OPEN in the near-maximal-row regime and in the fully asymmetric dyadic synthesis.

The global weighted pair-state note bounded the final holonomy-closed outer record
only by
[
m_{ar u}le1.
]
On a fixed row dyad one can keep its actual reciprocal row weight.

This removes another artificial loss.

---

## 1. Dyadic record families

At one fixed exact nonzero level (t), for a dyadic row size (G), put
[
mathcal R_G(t)
=
{R: N_{g(R)}asymp G}.
]

Write
[
m_R=rac1{N_{g(R)}}.
]

Define
[
A_G
=
sum_{Rinmathcal R_G(t)}m_R,
qquad
J_G
=
sum_{Rinmathcal R_G(t)}m_R^2.
	ag{1}
]

Since
[
N_{g(R)}asymp G,
]
one has
[
oxed{
J_Gasymp rac{A_G}{G}.
}
	ag{2}
]

For a physical root (a), define the dyadic rooted load
[
L_a^{(G)}
=
sum_{substack{Rinmathcal R_G(t)\ain V(R)}}m_R.
	ag{3}
]

Also put
[
B_G
=
sum_aigl(L_a^{(G)}igr)^2
	ag{4}
]
and, for two dyads (G,H), the cross rooted moment
[
oxed{
mathcal C(G,H)
:=
sum_a
L_a^{(G)}
sqrt{L_a^{(H)}}.
}
	ag{5}
]

Cauchy gives
[
oxed{
mathcal C(G,H)^2
le
B_G
sum_aL_a^{(H)}
ll
B_GA_H.
}
	ag{6}
]

When (G=H),
[
mathcal C(G,G)
=
R_{3/2,G}
:=
sum_aigl(L_a^{(G)}igr)^{3/2}.
	ag{7}
]

---

## 2. Fix a four-dyad outer tuple

Fix the two center records (r,ar r).

Localize the first walk to
[
sinmathcal R_{G_1}(t),
qquad
uinmathcal R_{G_2}(t),
]
and the second walk to
[
ar sinmathcal R_{G_3}(t),
qquad
ar uinmathcal R_{G_4}(t).
]

There are only (O((log M)^4)=M^{o(1)}) such outer dyadic tuples, so this
localization has no power cost.

Let
[
x=(s,u),qquad
y=(ar s,ar u)
]
and retain exactly the checkpoint-38 pair-state relation:

- common ordered physical boundary ((a,b));
- one genuine B09 four-word character holonomy;
- exact level (t);
- all cross-code, endpoint, lift and role restrictions.

The exact pair-state weights are
[
F(x)=m_sm_u,
qquad
G(y)=m_{ar s}m_{ar u}.
	ag{8}
]

---

## 3. Keep the weight of the holonomy-closed record

Fix
[
x=(s,u)
]
with common boundary
[
(a,b).
]

Choose (ar s) first.  As before,
[
sum_{substack{ar sinmathcal R_{G_3}(t)\
a(ar r,ar s)=a}}
m_{ar s}
le
O(1)L_a^{(G_3)}.
	ag{9}
]

Once (ar s) is fixed, the B09 four-word holonomy prescribes the physical
quotient phase of the fourth transition.  Checkpoint 33 leaves only
(M^{o(1)}) possible records (ar u).

But now every such record lies in the fixed dyad (G_4), so
[
m_{ar u}
ll
rac1{G_4}.
]
Therefore
[
oxed{
sum_{y:,xsim y}G(y)
ll
M^{o(1)}
rac{L_a^{(G_3)}}{G_4}.
}
	ag{10}
]

Use the reversed/cyclic closing theorem and choose (ar u) first instead.
Then
[
oxed{
sum_{y:,xsim y}G(y)
ll
M^{o(1)}
rac{L_b^{(G_4)}}{G_3}.
}
	ag{11}
]

Taking the geometric mean,
[
oxed{
sum_{y:,xsim y}G(y)
ll
M^{o(1)}
rac{
sqrt{L_a^{(G_3)}L_b^{(G_4)}}
}{
sqrt{G_3G_4}
}.
}
	ag{12}
]

This is the true dyadic weighted degree.

---

## 4. Sum the first walk

The fixed-center outer trace satisfies
[
egin{aligned}
mathcal T_{r,ar r}
&=
sum_{xsim y}F(x)G(y)\
&ll
rac{M^{o(1)}}{sqrt{G_3G_4}}
sum_{substack{sinmathcal R_{G_1}\uinmathcal R_{G_2}}}
m_sm_u
sqrt{
L_{a(r,s)}^{(G_3)}
L_{b(r,u)}^{(G_4)}
}.
end{aligned}
	ag{13}
]

Enlarge the admissible first-walk pair set to the full Cartesian product.
The two port factors separate:
[
mathcal T_{r,ar r}
ll
rac{M^{o(1)}}{sqrt{G_3G_4}}
X_{13}X_{24},
	ag{14}
]
where
[
X_{13}
=
sum_{sinmathcal R_{G_1}}
m_s
sqrt{L_{a(r,s)}^{(G_3)}},
]
and similarly for (X_{24}).

Group (s) by its selected physical boundary root.  Since
[
sum_{substack{sinmathcal R_{G_1}\a(r,s)=a}}m_s
le
O(1)L_a^{(G_1)},
]
we get
[
X_{13}
ll
sum_a
L_a^{(G_1)}
sqrt{L_a^{(G_3)}}
=
mathcal C(G_1,G_3).
	ag{15}
]

Likewise
[
X_{24}
ll
mathcal C(G_2,G_4).
	ag{16}
]

Hence
[
oxed{
mathcal T_{r,ar r}
ll
M^{o(1)}
rac{
mathcal C(G_1,G_3)
mathcal C(G_2,G_4)
}{
sqrt{G_3G_4}
}.
}
	ag{17}
]

Using (6),
[
oxed{
mathcal T_{r,ar r}
ll
M^{o(1)}
sqrt{
rac{
B_{G_1}A_{G_3}
B_{G_2}A_{G_4}
}{
G_3G_4
}
}.
}
	ag{18}
]

There is an analogous reversed estimate with
[
(G_1,G_2)leftrightarrow(G_3,G_4).
]

---

## 5. Restore the two center weights

If the two center records are localized to row dyads (K_1,K_2), their
squared reciprocal masses sum to
[
J_{K_1}J_{K_2}.
]

Therefore the full character-retained four-word contribution of this fixed
six-dyad tuple satisfies
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
J_{K_1}J_{K_2}
rac{
mathcal C(G_1,G_3)
mathcal C(G_2,G_4)
}{
sqrt{G_3G_4}
}.
}
	ag{19}
]

No row population has been changed and no B09/A02 variable has been
replaced.

Equation (19) is the asymmetric dyadic weighted pair-state theorem.

---

## 6. Symmetric outer-row dyad

The cleanest consequence occurs when all four outer records lie in one
dyad
[
G_1=G_2=G_3=G_4=G.
]

Then
[
mathcal C(G,G)=R_{3/2,G},
]
and (19) becomes
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
J_{K_1}J_{K_2}
rac{R_{3/2,G}^2}{G}.
}
	ag{20}
]

If the two centers are also in the same dyad (G),
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
J_G^2
rac{R_{3/2,G}^2}{G}.
}
	ag{21}
]

Compare checkpoint 38 localized to the same dyad:
[
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
nJ_G^4.
	ag{22}
]

Thus the new bound wins unless
[
oxed{
R_{3/2,G}^2
ge
n^{1-o(1)}GJ_G^2.
}
	ag{23}
]

---

## 7. A surviving symmetric dyad forces rooted load at scale (n/G)

On the (G)-dyad,
[
J_Gasymp rac{A_G}{G}
	ag{24}
]
by (2).

Define the natural rooted-load scale
[
lambda_G
:=
left(
rac{R_{3/2,G}}{A_G}
ight)^2.
	ag{25}
]

If the new dyadic bound does not improve checkpoint 38 by a fixed power,
(23)--(24) give
[
oxed{
lambda_G
ge
n^{1-o(1)}rac1G.
}
	ag{26}
]

The fixed-root/fixed-row theorem on this same dyad gives
[
L_a^{(G)}
ll
M^{o(1)}
H_G(t),
qquad
H_G(t)
:=
sum_{substack{g:C_g(t)>0\N_gasymp G}}
rac1{N_g}.
	ag{27}
]

Therefore on the stable rooted-load branch,
[
oxed{
H_G(t)
ge
n^{1-o(1)}rac1G.
}
	ag{28}
]

This is the dyadic harmonic inverse forced specifically by near-sharpness of
the pair-state (n)-degree.

---

## 8. Consequence away from maximal rows

If
[
Gle n^{1-eta}
]
for some fixed (eta>0), then (28) yields
[
oxed{
H_G(t)
ge
n^{eta-o(1)}.
}
	ag{29}
]

So every symmetric outer-row dyad below the near-maximal range has a strict
alternative:

1. the weighted pair-state trace gains a fixed power over checkpoint 38; or
2. the **same exact level and same row dyad** has power-large harmonic load
   and therefore enters the already-integrated harmonic-row structural
   branch.

Only
[
oxed{
Gge n^{1-o(1)}
}
	ag{30}
]
can avoid both conclusions by this argument.

This is a substantially narrower residual than the raw statement that one
physical companion root has (n) possible values.

---

## 9. Why the extra (1/G) is genuine

The gain does not come from counting fewer companions.

There may still be (n^{1-o(1)}) possible companion roots.

The point is that after one companion record is selected and the B09
holonomy closes the final record, the latter still carries its original
weight
[
rac1{N_g}asymprac1G.
]

Checkpoint 38 used only its subpower **number** of completions and bounded
this weight by (1).

Keeping it is mandatory under the user's original-row normalization and is
exactly what produces (20)--(29).

---

## 10. Asymmetric residual

Equation (19) already treats four different outer dyads.

A complete global synthesis should combine it with its reversed version and
optimize over
[
(G_1,G_2,G_3,G_4).
]

The symmetric theorem above is enough to prove the sharp conditional
statement (29), but it does not by itself close a dyadic tuple with one
near-maximal and one very small port.

The next useful step is an asymmetric optimization using
[
mathcal C(G,H)^2le B_GA_H
]
together with the existing large-row / row-product ledgers.

No claim is made here that the old (GHge n) closure can be imported
without rechecking that its (G,H) are the same physical row roles.

---

## 11. Verdict

**PROVED ASYMMETRIC DYADIC BOUND**
[
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
J_{K_1}J_{K_2}
rac{
mathcal C(G_1,G_3)mathcal C(G_2,G_4)
}{
sqrt{G_3G_4}
}.
]

**PROVED SYMMETRIC CONSEQUENCE**
[
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
J_G^2R_{3/2,G}^2/G.
]

**SHARP NEW INVERSE**
Failure to improve the old (nJ_G^4) bound forces
[
lambda_Gge n^{1-o(1)}/G
]
and hence
[
H_G(t)ge n^{1-o(1)}/G.
]

Thus every non-maximal row dyad is either spectrally improved or already
power-large in the exact harmonic statistic.
