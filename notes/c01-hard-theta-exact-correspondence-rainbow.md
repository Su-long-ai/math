# C01 checkpoint — the hard-level theta can be made globally exact-correspondence rainbow

**Status: PROVED conflict-palette refinement on the current C08/A05 hard level.
Scalar eighth remains OPEN.**

The hard exact level (t_*) already supports the polynomial-arm
common-boundary theta
[
	heta_{k,L},qquad
k>1/delta,qquad
L=n^{chi+o(1)},
]
inside one fixed
[
(p,t_*,T,eta)
]
selector cell, with the existing finite A05/A07/B03 palette globally rainbow.

The new C01 exact-edge theorem proves that on this same generic fixed level,
one prescribed **entire exact B04 edge correspondence** has only
[
M^{o(1)}=n^{o(1)}
]
physical realizations.

Therefore equality of exact B04 edge correspondences may itself be added as
one more conflict relation before the theta extraction.  The quantitative
theta theorem is unchanged at the exponent level.

Consequently the hard level contains a polynomial-arm common-boundary theta
whose edges are globally rainbow not merely in finite jets / voltages / row
colours, but in the **full exact B04 correspondence**.

Thus for any two distinct arms, the resulting (2k)-cycle consists of
(2k) pairwise different exact edge correspondences.  An exact identity
return on such a cycle cannot arise from a literal adjacent or nonadjacent
cancellation of the same local B04 correspondence and its inverse.

---

## 1. Input hard graph

Use the already integrated hard-level graph (G_*) on the C08-selected
exact level (t_*).  It has at most (n) physical graph vertices and

[
oxed{
e(G_*)ge n^{1+delta-o(1)}.
}
	ag{1}
]

All edges lie in one common selector cell

[
(p,t_*,T,eta),
]

and the previous finite conflict palette has local conflict parameter

[
oxed{s_0=n^{o(1)}.}
	ag{2}
]

For every fixed integer

[
k>1/delta
]

the quantitative theta theorem gives a conflict-free
(	heta_{k,L}) whenever

[
e(G_*)gg_k sL^2 n^{1+1/k}.
	ag{3}
]

Choosing

[
0<chi<rac{delta-1/k}{2},
qquad
L=n^{chi+o(1)},
	ag{4}
]

makes (3) hold.

---

## 2. Exact correspondence as a conflict colour

For a generic physical edge (e), let

[
mathscr E(e)
]

be its normalized exact B04 correspondence polynomial in the standard
((W,W')) coordinates, retaining the traversal-independent native edge
relation.

The C01 exact-edge correspondence fibre theorem gives, uniformly on the
fixed nonzero level,

[
oxed{
#{e'in E(G_*):mathscr E(e')=mathscr E(e)}
le M^{o(1)}.
}
	ag{5}
]

Define a new symmetric conflict relation by

[
esim_{m corr}e'
iff
e
e e'
 	ext{and}mathscr E(e)=mathscr E(e').
	ag{6}
]

Then every edge conflicts with at most

[
M^{o(1)}=n^{o(1)}
]

other graph edges through (6).

Hence the augmented palette has local parameter

[
oxed{
s=s_0+M^{o(1)}=n^{o(1)}.
}
	ag{7}
]

No row factor, exact level, or physical edge is replaced: this is only a
conflict deletion inside the already selected graph.

---

## 3. Rerun the quantitative theta extraction

Substituting (7) into (3), the same choice (4) still gives

[
sL^2n^{1+1/k}
=
n^{1+1/k+2chi+o(1)}
=
o(n^{1+delta-o(1)}).
]

Therefore there is a conflict-free

[
oxed{
	heta_{k,L}
}
	ag{8}
]

with the same polynomial arm count.

In addition to all previous privacy/rainbow properties, it now satisfies

[
oxed{
e
e e'
	ext{ among all theta edges}
Longrightarrow
mathscr E(e)
emathscr E(e').
}
	ag{9}
]

That is, the full exact edge correspondence is globally rainbow across the
entire theta.

Orientation may be retained as a separate two-valued label.  If desired,
one may strengthen (6) to conflict whenever the oriented germ of one edge
equals the oriented germ or inverse germ of another; the inverse operation
does not change the (n^{o(1)}) fibre size.

---

## 4. Consequence for a pair of arms

Let

[
mathcal P_i,mathcal P_j
]

be two distinct theta arms.

The original conflict-free theta already guarantees that the two arms share
only the intended graph boundary roots and no physical edge.

Equation (9) strengthens this to exact local dynamics:

[
oxed{
{mathscr E(e):einmathcal P_i}
cap
{mathscr E(e):einmathcal P_j}
=
arnothing.
}
	ag{10}
]

Inside either arm the edge correspondences are also pairwise distinct.

Hence the closed return word

[
mathcal P_imathcal P_j^{-1}
]

contains (2k) pairwise distinct exact edge correspondences.

In particular, exact identity cannot be explained by any free reduction of
the word through a pair

[
mathscr E(e)mathscr E(e)^{-1}.
]

Any identity relation is genuinely a relation among **different exact cubic
correspondences**.

---

## 5. Interaction with the fixed-prefix theorem

C01 also proves that for a fixed length-(m) word, once the first
(m-1) physical edges and the closing graph endpoints are fixed, only
(O_m(1)) closing records can make the exact composite identity-capable,
even after all finite B04 leading branches are allowed.

Together with (9), the remaining obstruction has now lost both elementary
sources of multiplicity:

1. no local exact edge correspondence has polynomial physical fibre;
2. no theta cycle contains a repeated exact edge correspondence that can
   cancel literally.

Thus any surviving power-size identity family must be a **distributed
nontrivial relation among pairwise distinct exact correspondences**.

---

## 6. Exact successor

The next useful object is the minimal distributed relation.

For an exact identity cycle on two theta arms, cancel only genuinely common
initial/final composed factors if they exist at the branch-germ level.
Because of (9), no single edge factor is common; any remaining equality is
already reduced in local correspondence labels.

The next theorem should therefore classify reduced words

[
mathscr E_1^{arepsilon_1}
cdots
mathscr E_m^{arepsilon_m}
=
mathrm{Id},
qquad
mathscr E_i 	ext{pairwise distinct},
	ag{11}
]

where all (mathscr E_i) come from the same exact
((p,t_*,T,eta)) physical selector and from one root-private theta.

A successful classification may use the exact multiplier polynomial,
full-series branch data, or a bounded-degree relation on the full B03 turn
code.  It must not replace (11) by a fixed finite-jet identity.

No global STATUS.md or HANDOFF.md edit is made.
