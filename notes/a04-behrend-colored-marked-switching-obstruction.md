# A04: a Behrend-colored obstruction to marked switching closure

Status: **PROVED (abstract colored-graph obstruction).**

The dense marked root-pair graph does force many complete bipartite grids, but
density plus the exact difference-color rule alone does **not** force a
same-level pair whose two switched cross edges are also marked.

This sharply separates the unconditional switching identity from a false
"marked switching closes" inference.

## 1. Difference-colored near-complete graph

Let (N) be large and let
[
Tsubset [1,N/2]capmathbb Z
]
contain no nontrivial three-term arithmetic progression.

Take
[
mathcal U=mathcal V={0,1,dots,N-1}.
]
Join (uinmathcal U) to (vinmathcal V) precisely when
[
t(u,v):=u-vin T.
]
Thus the edge color is exactly a row potential minus a column potential, the
same structural form as the true scalar label
[
t(U,V)=Sigma_P(U)-Sigma_P(V).
]

For every (tin T), the color class has exactly
[
N-t
]
edges, hence between (N/2) and (N).

Therefore
[
|E|=sum_{tin T}(N-t)ge rac N2|T|.
	ag{1}
]

By the classical Behrend construction, one may choose
[
|T|=Nexp(-O(sqrt{log N}))=N^{1-o(1)}.
]
Consequently
[
oxed{|E|=N^{2-o(1)}}
	ag{2}
]
while every occupied scalar color has (asymp N) edges.

The repository already uses exactly this Behrend-scale fact in
`near-fifth-energy-without-short-ap-cover.md`.

## 2. No nontrivial same-color pair closes to a marked rectangle

Take two distinct edges of the same color (t):
[
u_0-v_0=u_1-v_1=t.
]
Put
[
Delta=u_0-u_1=v_0-v_1
e0.
]
The two switched cross edges, if present, have colors
[
u_0-v_1=t+Delta,
qquad
u_1-v_0=t-Delta.
]
If both cross edges were marked, then
[
t-Delta,quad t,quad t+Delta
]
would be a nontrivial three-term arithmetic progression contained in (T),
contrary to construction.

Hence
[
oxed{	ext{no two distinct same-color marked edges have both switched
cross edges marked}.}
	ag{3}
]

This remains true even though the graph has (N^{2-o(1)}) edges and,
by fixed-biclique supersaturation, contains (N^{2k-o(1)}) copies of every
fixed (K_{k,k}).

## 3. Heavy-branch exponent comparison

Put formally
[
N=n^2.
]
Then the model has
[
|E|=n^{4-o(1)},
]
[
#{	ext{occupied colors}}
=
|T|
=
n^{2-o(1)},
]
and every color class has
[
n^{2+o(1)}
]
edges.

For every fixed (0<delta<2), these are at least as strong as the current
heavy-branch graph requirements:
[
#{	ext{levels}}le n^{3-delta/2+o(1)},
qquad
m_tge n^{1+delta/2-o(1)}.
]
Thus even very heavy color classes and a near-complete marked graph do not
force a marked switched rectangle from the difference-color law alone.

## 4. What this does and does not refute

This model is **not** asserted to arise from actual cubic pair scores
[
Sigma_P(x,w)=P(x)+P(w)
]
for one set (A).  Therefore it is not a counterexample to the cubic moment
target.

It does refute the purely graph-theoretic implication:

> near-complete pair graph + heavy difference colors + exact
> (t=	ext{row potential}-	ext{column potential})
> (Longrightarrow) a nontrivial same-color pair whose two cross edges are
> marked.

The unconditional switching theorem remains valid: any same-level collision
produces two **actual** cross records.  What fails is the additional claim
that those cross records must stay inside the retained marked heavy family.

## 5. Strongest surviving A04 target

The next inverse must use something beyond the marked graph and scalar
difference coloring.  There are two genuine extra inputs available in the
real problem:

1. the row/column potentials are cubic pair scores from the **same**
   (n)-point root set, not arbitrary integers;
2. every marked edge also carries the coupled ordinary, square, resultant,
   and heavy-prime data.

Hence the right successor is a **cubic-specific colored-grid restriction**:
show that a Behrend-type heavy color set cannot coexist with the rank-four
resultant kernel and the already-forced defect/resultant dispersion on the
same actual pair vertices, or else construct an actual cubic model showing
that even this stronger statement is false.
