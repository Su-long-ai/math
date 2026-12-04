# Parallel private necklaces: two-reference all-cell principal neighbours reduce to a cyclic modular rank-one carrier

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED multi-cell principal-population reduction on the bank-first root-injective carrier. The remaining escape is an explicit cyclic composition of local modular rank-one B09 correspondences.

This note combines the corrected one-cell B09 principal-codegree theorem with
the fact that a canonical full-label necklace chain is fixed, up to
(M^{o(1)}), by any one of its local physical transitions.

It gives a genuinely multi-cell statement:

> fix two reference closed chains with the same cubic increment word.  A
> third canonical chain which is B09-principal to both references in **every**
> ladder cell has only (O(nM^{o(1)})) possibilities as soon as one cell is
> on the generic codegree branch.  Therefore every larger all-cell principal
> population is forced to lie in the dimension-two modular rank-one escape at
> **every** position simultaneously.

The remaining object is not an unspecified modular surface.  It is a cyclic
sequence of separable correspondences
[
U_j(c_j)V_j(c_{j+1})=kappa_j
]
on the same physical chord chain, with one exact score-translation parameter
shared around the whole cycle.

No characteristic-zero exactification is claimed.

## 1. Fixed bank-first carrier and two reference chains

Work at one genuine root-scale good prime
[
pasymp n
]
on the bank-first globally root/score-injective carrier already available on
the same hard long-necklace dyad.

Fix one even closed cubic increment word
[
mathbf D=(D_0,ldots,D_{m-1}),
qquad m=2ell,
qquad sum_jD_j=0,
	ag{1}
]
with every (D_j
e0).

Let
[
mathcal C^{(r)}
=
(c^{(r)}_0,ldots,c^{(r)}_{m-1}),
qquad r=1,2,
	ag{2}
]
be two distinct canonical true witness chains realizing the same increment
word:
[
d(c^{(r)}_{j+1})-d(c^{(r)}_j)=D_j.
	ag{3}
]

At every position define the physical local transition
[
T^{(r)}_j=(c^{(r)}_j,c^{(r)}_{j+1})
inmathcal E_{D_j}.
	ag{4}
]

All roots, translated-roster data, holes, hard-level masks and original row
weights remain attached; they only thin the candidate family below.

## 2. Candidate all-cell common principal neighbour

Let
[
mathcal C=(c_0,ldots,c_{m-1})
	ag{5}
]
be another canonical chain with the same increment word.

Call it an **all-cell two-reference principal neighbour** when for every
(j)
[
T_j=(c_j,c_{j+1})
]
is principal, modulo (p), to both reference transitions
[
T_j^{(1)},qquad T_j^{(2)}.
	ag{6}
]

Thus (T_j) lies in the corrected two-reference common-principal variety
[
mathcal Z_{p,j}
=
mathcal Z_p(T_j^{(1)},T_j^{(2)};D_j).
	ag{7}
]

The principal condition is the literal one-character B09 selector; no
rational equality over (mathbf Q) is being asserted.

## 3. One generic cell already gives the full O(n) chain bound

The corrected one-cell theorem gives the dichotomy:

- if every live irreducible component of (mathcal Z_{p,j}) has dimension
  at most one, then on the globally root-injective carrier the number of
  physical common-principal transitions at that position is
  [
  O_P(n);
  	ag{8}
  ]
- otherwise (mathcal Z_{p,j}) contains a live dimension-two modular
  correspondence.

Now use the canonical full-label-chain multiplicity theorem.  For the fixed
increment word (mathbf D), a fixed physical local transition (T_j)
fixes its exact score and hence the initial witness score.  Therefore
[
oxed{
#{	ext{canonical selected chains containing one fixed }T_j}
le M^{o(1)}.
}
	ag{9}
]

Consequently, if **one** position (j) is on the generic branch (8), then
[
oxed{
#{mathcal C:
mathcal C	ext{ is all-cell principal to }
mathcal C^{(1)},mathcal C^{(2)}}
le
M^{o(1)}n.
}
	ag{10}
]

This is already the desired one-power local scale.  No multiplication of
codegrees over the remaining cells is needed.

## 4. The only dangerous all-cell population

Therefore an all-cell common-principal population larger than
(nM^{o(1)}) can occur only if, for every position
[
j=0,ldots,m-1,
]
the two-reference variety (mathcal Z_{p,j}) has a live dimension-two
modular component
[
Sigma_{p,j}
subset
{d(c_{j+1})-d(c_j)equiv D_jpmod p}.
	ag{11}
]

If one source or target projection of such a component is
one-dimensional, the corrected one-cell projection argument again gives
only (O(n)) physical transitions and (10) follows.

Hence the genuinely dangerous case may be assumed to have two-dimensional
source and target projections at every position.

## 5. Rank-one normal form at every position

For the reference transitions at position (j), write
[
T_j^{(r)}
=
(a_j^{(r)},b_j^{(r)}),
qquad r=1,2,
	ag{12}
]
and
[
w_{j,r}
=
arphi(a_j^{(r)},b_j^{(r)})
inmathbf F_p^	imes.
	ag{13}
]

On the dimension-two escape, the corrected one-cell theorem supplies
nonconstant rational functions
[
U_j(c)
=
rac{
arphi(a_j^{(1)},c)
}{
arphi(a_j^{(2)},c)
},
	ag{14}
]
[
V_j(c)
=
rac{
arphi(b_j^{(1)},c)
}{
arphi(b_j^{(2)},c)
},
	ag{15}
]
and the candidate transition satisfies
[
oxed{
U_j(c_j)V_j(c_{j+1})
=
kappa_j
:=
rac{w_{j,1}}{w_{j,2}}
quad(mod p).
}
	ag{16}
]

It also satisfies the rank-one kernel factorization
[
oxed{
arphi(c_j,c_{j+1})
=
rac{
arphi(a_j^{(1)},c_j)
arphi(b_j^{(1)},c_{j+1})
}{
w_{j,1}
}
quad(mod p).
}
	ag{17}
]

Thus a large all-cell common-principal family is forced onto the simultaneous
system (16)--(17) for **every** (j).

## 6. Cyclic product law

Multiply (16) around the closed chain:
[
prod_{j=0}^{m-1}
U_j(c_j)V_j(c_{j+1})
=
prod_jkappa_j.
	ag{18}
]

Reindex the (V)-factors:
[
prod_jV_j(c_{j+1})
=
prod_jV_{j-1}(c_j).
]

Hence every candidate in the global escape satisfies the one-state-per-slot
cyclic relation
[
oxed{
prod_{j=0}^{m-1}
W_j(c_j)
=
prod_{j=0}^{m-1}kappa_j,
qquad
W_j(c):=U_j(c)V_{j-1}(c),
}
	ag{19}
]
with indices modulo (m).

This is an exact finite-field identity on the same physical chord states.
It is not an additional independent projector: it is the global consequence
of the local rank-one escape equations.

Its value is structural.  The dangerous population is now a cyclic product
system in **single-chord rational functions**, rather than (m) unrelated
four-root surfaces.

## 7. The common exact score-translation parameter is retained

Put
[
p_0=0,qquad
p_j=sum_{a<j}D_a.
	ag{20}
]

Every candidate chain has one exact initial witness score (s) such that
[
oxed{
d(c_j)=s+p_j
qquad(0le j<m).
}
	ag{21}
]

Thus the cyclic modular system is not free on (m) independent chord
planes.  It is restricted to the fibre product
[
oxed{
d(c_j)=s+p_j
}
	ag{22}
]
over one common integer parameter (s), together with (16).

The true-edge-score rainbow extraction makes the (s+p_j) pairwise distinct
for every proper position around the long cycle.

For any fixed numerical (s), each exact nonzero score row has only
(M^{o(1)}) true chord lifts.  Therefore
[
oxed{
s	ext{ fixed}
Longrightarrow
M^{o(1)}
	ext{ candidate physical chains}.
}
	ag{23}
]

So every polynomially large cyclic-rank-one population must also occupy
polynomially many **distinct exact initial scores** (s).  The escape cannot
hide in a thick fibre of one score translation.

## 8. Relation to the alternating one-chain holonomy

On the same candidate chain define
[
mathfrak h(mathcal C)
=
prod_j
arphi(c_j,c_{j+1})^{(-1)^j}.
	ag{24}
]

Substituting the rank-one formula (17),
[
mathfrak h(mathcal C)
=
prod_j
left(
rac{
arphi(a_j^{(1)},c_j)
arphi(b_j^{(1)},c_{j+1})
}{
w_{j,1}
}
ight)^{(-1)^j}.
	ag{25}
]

After cyclic reindexing of the second factor, the candidate dependence again
becomes a product of one-chord rational functions:
[
oxed{
mathfrak h(mathcal C)
=
C_{m ref}
prod_j
left[
rac{
arphi(a_j^{(1)},c_j)
}{
arphi(b_{j-1}^{(1)},c_j)
}
ight]^{(-1)^j},
}
	ag{26}
]
where (C_{m ref}inmathbf F_p^	imes) depends only on the first reference
chain.

Thus the global B09 invariant remains nontrivial on the cyclic escape, but
its entire candidate dependence is vertex-local after the rank-one
factorization.

This is the right normal form for a second-prime exactification or a
one-dimensional product-set argument.

## 9. Exact current dichotomy

For two fixed reference chains, the all-cell principal common-neighbour
problem is now:

[
oxed{
egin{array}{ll}
	extbf{Generic:}&
#{	ext{common principal chains}}
le nM^{o(1)};\[2mm]
	extbf{Escape:}&
	ext{every cell is a two-way dimension-2 modular rank-one correspondence,}\
&	ext{and the candidate closed chain satisfies (16), (19), (21), (26).}
end{array}
}
	ag{27}
]

This is strictly stronger than the one-cell corrected B09 dichotomy.

A large global principal population cannot switch independently between
generic and exceptional cells; one generic cell pays the whole chain.

## 10. Successor

The remaining escape has three simultaneous properties that should be used
together:

1. one common exact score translation (s) across all positions;
2. one cyclic product equation in the vertex-local functions (W_j);
3. one vertex-local factorization of the alternating B09 invariant
   (mathfrak h).

A sufficient next theorem is:

> show that a polynomially large family of exact score translations (s)
> admitting physical root-injective lifts to the cyclic rank-one system
> forces a polynomial-height characteristic-zero selector, or is cut by one
> independent native prime / exact connector label.

One prime alone is deliberately not promoted to characteristic zero here.

The full-support holes, translated rosters, six-direction hard-hard
rectangle restrictions and original row weights can all be retained as
additional masks on the candidate chains throughout this reduction.
