# A05 — cross-row support excess forces a fixed-chord multi-carry fan

**Status.** This strengthens the one-prime multi-carry reduction by keeping only
the genuinely surviving endpoint-disjoint cross-row energy.  It supersedes
any use of singleton active rows in the support count.  The unrestricted
scalar eighth remains open.

After A01's same-row / large-row pruning and A05's shared-root pruning, let
[
E^{m disj}_{p,t}
=
rac1{n^4}
sum_{g
e h} Q_{p,t}(g,h)
]
be the normalized exact-((p,t)) contribution from pairs of score rows
backed by records with eight distinct physical endpoints.  Here
[
0le Q_{p,t}(g,h)
le
rac{C_g(t)C_h(t)}{N_gN_h}
le D^2,
qquad D=M^{o(1)}.
	ag{1}
]

The fixed-ratio counterexample leaves
[
sum_{p,t}E^{m disj}_{p,t}
ge
n^{1+delta/2-o(1)}.
	ag{2}
]

## 1. A genuine row-pair support excess

For fixed ((p,t)), let
[
e_p(t)
=
#{(g,h):g
e h, Q_{p,t}(g,h)>0}
]
count ordered score-row pairs having an endpoint-disjoint same-carry witness.

By (1),
[
n^4E^{m disj}_{p,t}
le
D^2 e_p(t).
]
Hence (2) gives
[
oxed{
sum_{p,t}e_p(t)
ge
n^{5+delta/2-o(1)}.
}
	ag{3}
]

There are at most (n^{2+o(1)}) genuine first primes in the band.  Thus one
prime (p_ast) satisfies
[
oxed{
sum_t e_{p_ast}(t)
ge
n^{3+delta/2-o(1)}.
}
	ag{4}
]

If (R_p(t)) is the active-row count, then
[
e_p(t)le R_p(t)(R_p(t)-1),
]
so (4) implies the earlier support excess
[
sum_tR_{p_ast}(t)^2ge n^{3+delta/2-o(1)}
]
but is strictly better: every counted row pair is genuinely cross-row and
has an eight-distinct physical witness.

## 2. Sharp-linear branch

A08.17 proves that the pointwise linear scale is sharp.  Work in the
complementary branch where
[
R_{p_ast}(t)le n^{1+o(1)}
	ag{5}
]
for the carries supporting the dominant part of (4).

Dyadically regularize (R(t)).  For some
[
2le Sle n^{1+o(1)}
]
and set (mathcal T),
[
Sle R(t)<2S
qquad(tinmathcal T),
]
while
[
sum_{tinmathcal T}e_{p_ast}(t)
ge
n^{3+delta/2-o(1)}.
	ag{6}
]
Since
[
e_{p_ast}(t)le4S^2,
]
this also recovers
[
|mathcal T|S^2ge n^{3+delta/2-o(1)}.
]

## 3. Choose one physical witness per oriented row edge

For every ordered row edge
[
(t,g,h),qquad Q_{p_ast,t}(g,h)>0,
]
choose one endpoint-disjoint witness
[
(r_{t,g,h},s_{t,g,h}),
]
where (r_{t,g,h}) is a four-root record built from two physical chords in
row (g), (s_{t,g,h}) is a four-root record built from two chords in row
(h), and the eight roots of the two records are distinct.

Focus on the **first chord occurrences** in the (g)-side records.
Every selected (g)-record contains two physical chords, so after allowing
the constant orientation/slot choice there are
[
gg n^{3+delta/2-o(1)}
]
chord incidences in (6).

The cleaned physical chord family contains at most (n^{2+o(1)}) directed
chords.  Therefore one fixed physical chord
[
c_ast=(x_ast,y_ast)
]
belongs to at least
[
oxed{
n^{1+delta/2-o(1)}
}
	ag{7}
]
chosen (g)-side witness incidences.

The chord (c_ast) has one fixed score row, call it (g_ast).

## 4. The popular chord meets polynomially many exact carries

Fix one exact carry (t).  In the dyadic layer, there are at most
[
R(t)le n^{1+o(1)}
]
possible partner rows (h).

Moreover, once (c_ast), its row (g_ast), and (t) are fixed, the other
chord in the (g_ast)-record has one prescribed exact cubic score.  The
binary cubic-difference lift theorem gives only (M^{o(1)}) such physical
chords.

Consequently the number of incidences in (7) belonging to one fixed (t)
is at most
[
n^{1+o(1)}.
]
Therefore (c_ast) participates in at least
[
oxed{
Lge n^{delta/2-o(1)}
}
	ag{8}
]
different exact nonzero carries.

For each such carry (t_i), choose one incidence from (7).  We obtain:

* one fixed genuine first prime (p_ast);
* one fixed score row (g_ast);
* one fixed physical chord (c_ast);
* (L) different exact carries (t_i);
* (L) distinct partner chords (c_i) in the **same** row (g_ast);
* for every (i), another row (h_i
e g_ast) and a record
  (s_iin h_i) such that the (g_ast)-record
  [
  r_i=(c_ast,c_i)
  ]
  and (s_i) have eight distinct physical endpoints.

Because the full ((p_ast,g_ast)) chord graph is a matching after A01's
score-injectivity cleanup, the chords
[
c_ast,c_1,ldots,c_L
]
are pairwise endpoint-disjoint.  Thus the central side alone already uses
[
2L+2
]
different physical roots.

## 5. Exact lift formulation

Write
[
omega(c_ast)=g_ast+p_ast k_ast,
qquad
omega(c_i)=g_ast+p_ast k_i.
]
Then
[
t_i
=
omega(c_ast)-omega(c_i)
=
p_ast(k_ast-k_i)
]
up to the fixed orientation.

Hence (8) gives a genuine one-point star in the exact lift set
[
K_{g_ast}
=
{(omega(c)-g_ast)/p_ast:cinmathcal R_{g_ast}}:
]
one fixed lift (k_ast) has
[
n^{delta/2-o(1)}
]
different physical partners (k_i), and every difference
[
k_ast-k_i
]
is simultaneously realized by another score row (h_i).

In particular
[
oxed{
N_{g_ast}ge n^{delta/2-o(1)},
}
	ag{9}
]
improving the earlier (n^{delta/4-o(1)}) size consequence.

## 6. Strategic consequence

The sharp-linear multi-carry branch is now reduced to a highly anchored
object:

> a single physical chord in one medium score row has polynomially many
> exact lifted-score partners, each giving a different exact carry and each
> carry simultaneously having an endpoint-disjoint witness in another
> genuine score row.

This is much stronger than saying that (K_{g_ast}-K_{g_ast}) is large.
The other-row witness is part of the data and must be retained.

The next useful theorem should exploit the common physical chord
(c_ast=(x_ast,y_ast)).  In particular its gap and cofactor are fixed,
so all variation on the central row is pushed into the partner chord
(c_i), while the same exact carry is re-realized on (h_i).
