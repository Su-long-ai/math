# A05 — a popular record has a polynomial exact-switch fan

**Status.** This converts the dense active-row graph into a one-record fan
directly adapted to A01's surviving many-switch problem.  The unrestricted
scalar eighth remains open.

Keep the exact cell ((p_0,t_0)) and endpoint-disjoint active-row graph
(Gamma) from `a05-superlinear-active-row-dense-graph.md`:
[
e(Gamma)ge n^{2+delta-o(1)}.
	ag{1}
]

For an active row (g), let
[
mathcal E_g(t_0)
]
be the ordered chord-pair records in row (g) with exact carry (t_0).
Thus
[
|mathcal E_g(t_0)|=C_g(t_0).
]

## 1. The total record population is only (n^{2+o(1)})

A01's row bound is
[
C_g(t_0)le D N_g,qquad D=M^{o(1)}.
]
Since the rows partition the physical chord set,
[
sum_gN_gle n^{2+o(1)}.
]
Therefore
[
oxed{
sum_g|mathcal E_g(t_0)|
le D n^{2+o(1)}
=
n^{2+o(1)}.
}
	ag{2}
]

Delete the already-paid exceptional same-sign pair-score target from the
high branch.  This changes only a fifth-scale amount and will be assumed
below.

## 2. Choose one witness per row edge

For each edge (gsim h) of (Gamma), choose one endpoint-disjoint witness
[
(r_{g,h},s_{g,h})
in
mathcal E_g(t_0)	imesmathcal E_h(t_0).
]
Count record incidences in these chosen pairs.  There are
[
2e(Gamma)
]
incidences, while by (2) there are only (n^{2+o(1)}) possible records.
Hence some fixed record
[
r_astinmathcal E_{g_ast}(t_0)
]
appears in at least
[
oxed{
Lge n^{delta-o(1)}
}
	ag{3}
]
chosen row-edge witnesses.

Because (Gamma) is a simple graph, these incidences lie on distinct
neighbors
[
h_1,ldots,h_L
]
of (g_ast).  Let the corresponding partner records be
[
s_iinmathcal E_{h_i}(t_0).
]
Then:

* every (s_i) is endpoint-disjoint from (r_ast);
* the first-prime score rows (h_i) are pairwise distinct;
* all records have the same genuine first prime (p_0) and exact nonzero
  level (t_0).

Thus a single physical four-root record has polynomially many
endpoint-disjoint partners in different genuine score rows.

## 3. Exact switching frequency is already near-injective

Write records as pair edges
[
r=(U,V),qquad t_0=T(U)-T(V),
]
with the exact same-sign pair score (T).

Fix
[
r_ast=(U_ast,V_ast).
]
For a partner (s=(U,V)), define the exact switching frequency
[
	au=T(U)-T(U_ast).
]
Because both records lie on the same exact level,
[
T(V)-T(V_ast)=	au
]
as well.

Once (r_ast,t_0,	au) are fixed, both exact pair-score targets of (s)
are fixed:
[
T(U)=T(U_ast)+	au,
qquad
T(V)=T(V_ast)+	au.
]
On the nonexceptional pair-score sector, the positive binary cubic-sum
theorem gives only
[
M^{o(1)}
]
physical lifts for each same-sign pair.  Therefore
[
oxed{
#{s:
t(s)=t_0, 
Delta_{m sw}(r_ast,s)=	au}
ll M^eta.
}
	ag{4}
]

Combining (3) and (4),
[
oxed{
#{Delta_{m sw}(r_ast,s_i):1le ile L}
ge n^{delta-o(1)}.
}
	ag{5}
]

Thus the dense row graph contains a **one-record exact-switch fan** with a
polynomial number of distinct genuine integer Fourier frequencies.

## 4. The stronger A07 pair code is automatically broad

A07 proves that on one fixed nonzero level
[
N_t(	au,W_square,alpha)ll M^eta
]
for (	au W_square
e0), where
[
alpha=Delta s(U)
]
is the exact outer ordinary-sum switch.

After deleting the already-paid (W_square=0) pairs, the partner fan
therefore occupies
[
n^{delta-o(1)}
]
distinct exact triples
[
(	au,W_square,alpha)
]
relative to the same fixed record (r_ast).

Likewise one may retain A07's raw compressed shift or curved-norm colors at
only subpower additional fibre cost.

## 5. Impact on A01's live obstruction

A01 has already solved every **fixed** exact switching frequency.  Its
remaining difficulty is coherent phase alignment when many individually
light (	au)'s are summed at the zero auxiliary frequency.

The fan above shows that this many-(	au) phenomenon is forced in a
particularly rigid form:

> one fixed physical four-root record, one fixed prime (p_0), one fixed
> exact level (t_0), and (n^{delta-o(1)}) endpoint-disjoint partner
> rows carrying (n^{delta-o(1)}) distinct exact switches.

Therefore the final signed theorem may be tested on a one-record fan before
treating the full dense row graph.

A positive support theorem cannot finish this fan; the next gain must use
the common physical coefficient/phase of (r_ast) against the many
different row kernels.
