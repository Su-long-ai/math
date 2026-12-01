# A05 — sharp pointwise-linear versus fixed-row multi-carry dichotomy

**Status.** This refines the one-prime support excess into two complementary
physical objects.  The unrestricted scalar eighth remains open.

Fix the prime (p_ast) from
`a05-one-prime-multicarry-support-excess.md`:
[
mathcal I(p_ast)
=
sum_{t
e0}R(t)^2
ge
n^{3+delta/2-o(1)}.
	ag{1}
]
Here (R(t)=R_{p_ast}(t)) counts active medium/small score rows at exact
carry (t).

Dyadically decompose the nonzero values (R(t)).  There is a scale
[
S
]
and a set (mathcal T) of exact carries such that
[
Sle R(t)<2Sqquad(tinmathcal T)
]
and
[
oxed{
|mathcal T|S^2
ge
n^{3+delta/2-o(1)}.
}
	ag{2}
]

## 1. Superlinear-carry branch

If
[
Sge n^{1+o(1)}
]
with a fixed positive-power excess above (n), then one carry already lies
in A05's single-cell regime.

More quantitatively, if
[
Sge n^{1+	heta},
]
the canonical same-((p,t)) machinery applies with row excess (	heta):
dense endpoint-disjoint row graph, popular-record exact-switch fan, common
primitive conductor, and fully rainbow physical cycle.

This is the first branch.

## 2. Pointwise-linear branch forces many carries

Now assume the sharp A08-compatible alternative
[
R(t)le n^{1+o(1)}
]
on the dyadic layer carrying (2).  Then (Sle n^{1+o(1)}), so (2) gives
[
oxed{
|mathcal T|
ge
n^{1+delta/2-o(1)}.
}
	ag{3}
]

Thus the residual cannot be modeled by A08.17's architecture, which has only
one synchronous nonzero exact level up to sign and bounded row support at
the other synchronous levels.

## 3. One fixed score row participates in polynomially many carries

Count row--carry incidences on this layer:
[
E_{m inc}
=
sum_{tinmathcal T}R(t)
asymp
|mathcal T|S.
]
Using (2),
[
E_{m inc}
ge
rac{n^{3+delta/2-o(1)}}{S}.
]
Under (Sle n^{1+o(1)}),
[
oxed{
E_{m inc}
ge
n^{2+delta/2-o(1)}.
}
	ag{4}
]

There are at most (p_astle n^{2+o(1)}) score rows.  Hence one fixed
nonzero row (g_ast) is active on at least
[
oxed{
n^{delta/2-o(1)}
}
	ag{5}
]
different exact carries (tinmathcal T).

Equivalently, the exact chord-score set of one physical row has
(n^{delta/2-o(1)}) different nonzero translations which are also realized
inside other active rows of the same prime.

Since a row of size (N_{g_ast}) supports at most (N_{g_ast}^2)
nonzero exact differences,
[
oxed{
N_{g_ast}ge n^{delta/4-o(1)}.
}
	ag{6}
]
This remains well below A01's already-paid near-linear row threshold, so it
is a genuinely medium-row object.

## 4. The exact successor objects

A hypothetical counterexample therefore forces at least one of:

**A. Superlinear single carry.**
One exact (t) has (R_p(t)>n^{1+	heta}) for a fixed (	heta>0).
Use A05's same-cell fully-rainbow cycle / dense row graph.

**B. Sharp-linear multi-carry regime.**
No carry is substantially superlinear, but one fixed medium score row
(g_ast) participates in
[
n^{delta/2-o(1)}
]
different exact carries, while the dyadic layer contains
[
n^{1+delta/2-o(1)}
]
different carries overall.

Branch B is the genuinely new object not covered by one-fixed-carry
genericity.

## 5. Next

For branch B, fix the central row (g_ast) and write its exact normalized
score lifts as
[
K_{g_ast}
=
{(omega-g_ast)/p_ast}.
]
The active carries are (p_ast) times a polynomial-sized subset of
[
K_{g_ast}-K_{g_ast}.
]

The next theorem should use that each of these differences is simultaneously
realized in another physical cubic row, not merely that
(K_{g_ast}) has a large difference set.
