# C07 checkpoint 05 — the weighted Loomis--Whitney exponent is sharp; pair-codegree is the exact next external interface

**Status: PROVED sharpness theorem + stronger pair-state Schur criterion.**  
Issue: #28. Branch: `research/c07-external-theorems`.

C04 checkpoint 37 has now proved, from the cyclic/reversal-symmetric
three-edge completion theorem,
[
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}A_t^2J_t^3.
]

This checkpoint audits that exponent from the external
Hölder--Brascamp--Lieb / Loomis--Whitney viewpoint.

There are two conclusions.

1. The (A_t^2J_t^3) exponent is **optimal from bounded
   three-coordinate fibres alone**.  No stronger weighted interpolation
   theorem can replace another (A_t) by (J_t) without using new physical
   structure.
2. The exact stronger input is a **two-outer-pair codegree bound**.  If the
   fixed-center four-word relation has two-sided pair degree (L), then
   Schur gives
   [
   oxed{
   mathbb E_chi|M_chi|_{HS}^2
   ll
   M^{o(1)}L,J_t^4.
   }
   ]
   This removes both remaining outer (A_t) factors at once.

So C04's current successor is not just heuristic: pair-codegree is the next
vertex of the multilinear norm polytope.

## 1. Abstract fixed-center relation

Fix the two physical center records
[
r,ar r.
]

Let
[
mathcal R
subset
X_1	imes X_2	imes X_3	imes X_4
]
be the set of clean outer-record quadruples
[
(s_1,s_2,s_3,s_4)
]
which satisfy the genuine common-boundary and one-character closing
conditions, with all exact physical decorations retained.

Write
[
m(s)=rac1{N_{g(s)}}.
]

The outer weighted sum is
[
mathcal W(mathcal R)
=
sum_{(s_1,ldots,s_4)inmathcal R}
m(s_1)m(s_2)m(s_3)m(s_4).
	ag{1}
]

C04 checkpoint 33 and its cyclic/reversed versions give one
[
K=M^{o(1)}
]
such that every projection deleting one coordinate has fibre at most (K).

The weighted entropy/Loomis--Whitney theorem then gives
[
oxed{
mathcal W(mathcal R)
le
K
prod_{i=1}^4
left(sum_{s_i}m(s_i)^{4/3}ight)^{3/4}.
}
	ag{2}
]

For a common mass sequence,
[
sum_s m(s)^{4/3}
le
A_t^{2/3}J_t^{1/3},
]
hence
[
oxed{
mathcal W(mathcal R)
ll
M^{o(1)}A_t^2J_t.
}
	ag{3}
]

Summing the two center weights
[
m_r^2m_{ar r}^2
]
adds (J_t^2), giving the integrated C04 exponent
[
A_t^2J_t^3.
]

## 2. Sharpness: a one-completion relation saturates the (4/3) point

The exponent in (2)--(3) cannot be improved from the four
three-coordinate fibre bounds alone.

Let
[
G=mathbf Z/Nmathbf Z
]
and take
[
oxed{
mathcal R_{m add}
=
{(x_1,x_2,x_3,x_4)in G^4:
x_1+x_2+x_3+x_4=0}.
}
	ag{4}
]

Every three coordinates determine the fourth **uniquely**.  Thus (2) holds
with the strongest possible completion constant
[
K=1.
]

Take uniform weights
[
m(x)=1.
]
Then
[
A=sum_xm(x)=N,
qquad
J=sum_xm(x)^2=N.
]
The relation has exactly
[
|mathcal R_{m add}|=N^3
]
tuples, so
[
mathcal W(mathcal R_{m add})=N^3.
	ag{5}
]

But
[
A^2J=N^3.
	ag{6}
]

Thus
[
oxed{
mathcal Wasymp A^2J
}
]
even when **all four missing-coordinate fibres are exactly one**.

In particular no theorem whose hypotheses are only the four CP33-style
three-coordinate completion bounds can prove a general estimate of the form
[
o(A^2J),
]
or replace another (A) by (J).

This is the precise sharpness model behind C04 checkpoint 37.

The obstruction is pair freedom: after (x_1,x_2) are fixed, there are
(N) possible opposite pairs
[
(x_3,x_4).
]

## 3. Pair-state reformulation

Group the four coordinates into the two physical ports:
[
u=(s_1,s_2)in U:=X_1	imes X_2,
qquad
v=(s_3,s_4)in V:=X_3	imes X_4.
]

Let
[
mathcal Gsubset U	imes V
]
be the bipartite graph whose edges are the tuples of (mathcal R).

Define pair weights
[
F(s_1,s_2)=m(s_1)m(s_2),
qquad
G(s_3,s_4)=m(s_3)m(s_4).
	ag{7}
]

Then
[
mathcal W(mathcal R)
=
sum_{usim v}F(u)G(v).
	ag{8}
]

Suppose the true physical relation satisfies the two-sided pair-degree
bounds
[
oxed{
deg_{mathcal G}(u)le L_+,
qquad
deg_{mathcal G}(v)le L_-.
}
	ag{9}
]

Schur's test for the (0)-(1) adjacency operator gives
[
|mathbf 1_{mathcal G}|_{ell^2(V)	oell^2(U)}
le
sqrt{L_+L_-}.
	ag{10}
]

Therefore
[
mathcal W(mathcal R)
le
sqrt{L_+L_-},
|F|_2|G|_2.
	ag{11}
]

But
[
|F|_2^2
=
sum_{s_1,s_2}m(s_1)^2m(s_2)^2
=
J_t^2,
]
and identically
[
|G|_2^2=J_t^2.
]

Hence
[
oxed{
mathcal W(mathcal R)
le
sqrt{L_+L_-},J_t^2.
}
	ag{12}
]

For symmetric degree
[
L_+,L_-le L,
]
[
oxed{
mathcal W(mathcal R)
le
LJ_t^2.
}
	ag{13}
]

After summing the two center masses, the full two-port trace obeys
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}LJ_t^4.
}
	ag{14}
]

This is the exact norm gain requested by the current C04 successor.

## 4. The required theorem can be much weaker than subpower pair degree

Compare the two available outer estimates:
[
K A_t^2J_t
	ag{15}
]
from three-coordinate completion, and
[
LJ_t^2
	ag{16}
]
from pair-state codegree.

The pair theorem wins whenever
[
oxed{
L
<
K,rac{A_t^2}{J_t}.
}
	ag{17}
]

To replace only **one** (A_t) by (J_t), it is already enough to have
[
Llesssim A_t
]
(up to the live power ledger), because then
[
LJ_t^2
lesssim
A_tJ_t^2.
]

So C04 does not necessarily need a subpower cardinality theorem for the
opposite outer pair.  A power improvement over the unrestricted pair
population can already be quantitatively useful.

This matters because an (O(n)) pair fibre, if sharp, may still be enough on
a sufficiently large hard level; it should be compared to (A_t), not
discarded merely because it is not (M^{o(1)}).

## 5. Weighted pair-degree version

Cardinality degree is not the only useful form.

Let
[
d_+(u)
=
sum_{v:usim v}
rac{G(v)^2}{|G|_2^2},
qquad
d_-(v)
=
sum_{u:usim v}
rac{F(u)^2}{|F|_2^2}.
]

Any weighted Schur bounds
[
sup_usum_{v:usim v}ho(v)le L_+,
qquad
sup_vsum_{u:usim v}ho'(u)le L_-
]
for suitable positive diagonal conjugations give the same
(sqrt{L_+L_-}) operator estimate.

Therefore the arithmetic successor should target the **reciprocal-row
weighted pair codegree**, not necessarily the raw number of opposite pairs.

A large raw pair fibre concentrated in large rows can still be harmless.

## 6. External-theorem interpretation

The weighted Loomis--Whitney point (2) is the endpoint supplied by the
four triple-projection constraints.  The additive model (4) proves that
this endpoint is sharp.

Adding a pair-projection constraint changes the Hölder--Brascamp--Lieb
polytope.  In the physical grouping ((12)|(34)), the relevant endpoint is
exactly the (ell^2)-Schur estimate (12).

So the next useful external/incidence theorem is now precisely typed:

> for fixed center records and fixed common boundary, bound the two-sided
> (preferably weighted) codegree between the two outer-pair states under the
> genuine one-character holonomy.

No further single-edge closing theorem, generic HBL interpolation, or
entropy refinement can improve the global exponent before this pair
projection is controlled.

## 7. Sharp control model

The additive relation (4) also gives the mandatory stress test for any
claimed pair theorem.

For fixed ((x_1,x_2)), there are (N) opposite pairs
[
(x_3,x_4),
]
and vice versa.  Hence
[
L_+=L_-=N.
]

Equation (13) gives
[
LJ^2=Ncdot N^2=N^3,
]
again exactly the true relation size.

Thus the pair-state Schur theorem is itself sharp at the abstract level.
Any further gain must be arithmetic: the physical B09 holonomy/common
boundary must force a smaller pair degree than the additive quasigroup
model.

## References / reusable tools

- Weighted Loomis--Whitney / Hölder--Brascamp--Lieb interpolation for
  bounded coordinate projections.
- Schur test for the pair-state bipartite adjacency operator.
- Finner/Brascamp--Lieb viewpoint: adding the pair projection is genuinely
  new information, not a reweighting of the four triple projections.

No global `STATUS.md` or `HANDOFF.md` edit is made.
