# C4 / ℓ=2 no-go: a perfect-difference model survives all new positive reductions

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** exact abstract countermodel to any proof using only the current incidence/switch/book axioms.  It is **not** a cubic counterexample.

The existing adversarial checkpoint already shows that compact Sidon data can exceed the necklace code budget by one power.  The purpose of this note is narrower: verify that the additional structures isolated in the present branch—

- three-level rectangle switching,
- six high **hollow** rooted books,
- the exact (4	imes6) induced incidence matrix,
- the physical popular (K_4),

still do not close the (ell=2) count without a genuinely cubic raw-root input.

A Singer perfect difference set gives a clean model in which all of them hold simultaneously.

---

## 1. Perfect difference set model

Let (q) be a prime power and let
[
G=mathbb Z/(q^2+q+1)mathbb Z.
]
A Singer difference set
[
Ssubset G
]
has
[
|S|=q+1=:n
]
and the property that every nonzero (din G) has exactly one ordered representation
[
d=s-s',
qquad s,s'in S.
	ag{1}
]

Put
[
N=|G|=q^2+q+1=n^2-n+1asymp n^2.
]

Define
[
r(0)=0,qquad r(d)=1quad(d
e0).
]
Then for every nonzero scalar (t),
[
R_t
=
sum_d r(d)r(d-t)
=
N-2
asymp n^2.
	ag{2}
]
Thus all nonzero levels lie in one top dyad
[
Uasymp n^2.
	ag{3}
]

This model has the strongest possible nonzero divisor/Sidon thinness.

---

## 2. Almost every normalized four-point set is hollow

Fix
[
v_0=0
]
and choose distinct
[
v_1,v_2,v_3in G.
]

For every pair (i<j), the nonzero difference (v_j-v_i) has by (1) a unique ordered pair
[
s_{j,ij}-s_{i,ij}=v_j-v_i.
]
Define
[
b_{ij}=v_i-s_{i,ij}=v_j-s_{j,ij}.
	ag{4}
]
Hence every pair of physical positions has one genuine translate block.

Consider a specified triple containing (v_0), say
[
{0,v_1,v_2}.
]
There are exactly (n) translates of (S) containing (0).  For each such translate there are (O(n^2)) ordered choices of (v_1,v_2).  After that (v_3) is arbitrary in (G).  Therefore the number of normalized ordered quadruples for which this triple lies in one translate of (S) is
[
O(ncdot n^2cdot N)=O(n^5).
	ag{5}
]

For the face not containing (v_0), the total number of translated triples is
[
Ncdot O(n^3)=O(n^5).
	ag{6}
]

The same bounds hold for translates of (-S).  Taking the union over the four faces,
[
#{	ext{non-hollow normalized quadruples}}
=O(n^5).
	ag{7}
]

But the number of normalized ordered distinct quadruples is
[
N^3+O(N^2)
asymp n^6.
]
Hence
[
oxed{
#{	ext{hollow normalized four-point sets}}
asymp n^6.
}
	ag{8}
]

For a hollow quadruple the six blocks in (4) are automatically distinct.  Equality of two blocks on adjacent edges would put three physical positions in one translate of (S); equality on opposite edges would put all four there.

---

## 3. The exact (4	imes6) induced incidence pattern holds

For every edge (ij),
[
v_i-b_{ij}, v_j-b_{ij}in S.
]
If (k
otin{i,j}) and also
[
v_k-b_{ij}in S,
]
then (v_i,v_j,v_k) lie in the common translate (b_{ij}+S), contradicting hollowness.

Thus on every quadruple counted by (8),
[
oxed{
1_S(v_k-b_{ij})=1
iff
kin{i,j}.
}
	ag{9}
]

So all twelve positive and all twelve negative cells of the induced (K_4) vertex-edge incidence matrix are present exactly as in the true hollow-cubic reduction.

Every triangular face is therefore an induced incidence (C_6).

---

## 4. All three rectangle switches are simultaneously top-level

The three opposite-block differences are
[
t_0=b_{23}-b_{01},qquad
t_1=b_{13}-b_{02},qquad
t_2=b_{12}-b_{03}.
	ag{10}
]

The six blocks are distinct, so
[
t_0,t_1,t_2
e0.
]
By (2),
[
oxed{
R_{t_0}=R_{t_1}=R_{t_2}=N-2asymp n^2.
}
	ag{11}
]

Hence the switch-closed minimal-bad strengthening
[
R_{t_r}ge U
]
carries no saving in this model: all three orientations are already in the same top dyad.

---

## 5. Every selected edge has an almost-full hollow rooted book

Fix one nonzero physical edge (h) and its unique ordered anchor pair
[
h=a-b,qquad a,bin S.
]

For every
[
zin Gsetminus{0,h},
]
the two differences
[
z,qquad z-h
]
have unique ordered representations in (S-S).

There are only (O(n)) values of (z) for which the six endpoints of the three representations
[
h, z, z-h
]
are not pairwise distinct.  Indeed, any prescribed endpoint equality fixes one endpoint and lets the opposite endpoint range over at most (n) elements of (S); there are only constantly many possible endpoint equalities.

There are also only (O(n)) values of (z) for which
[
{0,h,z}
]
lies in one translate of (S): the unique representation of (h) determines the unique translate containing both (0) and (h), and that translate contains only (n) candidates for (z).  The same holds for (-S).

Therefore the hollow rooted book satisfies
[
oxed{
|mathcal D^circ_{a,b}(h)|
=
N-O(n)
asymp n^2.
}
	ag{12}
]

At the dyad (3), the pruning threshold is
[
T=U/sqrt nasymp n^{3/2}.
]
Thus every selected physical edge is far inside the high-hollow-book branch:
[
|mathcal D^circ_{a,b}(h)|gg T.
	ag{13}
]

In particular every physical edge lies in (asymp n^2) induced incidence hexagons.

Also, from (2), all six physical pairwise differences satisfy
[
R_{v_i-v_j}asymp n^2,
]
so the physical-position (K_4) is maximally popular.

---

## 6. Exact exponent failure

The positive (ell=2) target at
[
Uasymp n^2
]
is
[
nU^2asymp n^5.
	ag{14}
]

But (8) supplies
[
asymp n^6
]
hollow normalized (C_4) codes satisfying simultaneously:

- unique nonzero difference representations;
- the full (4	imes6) induced incidence pattern;
- four induced incidence hexagons per code;
- all three switched levels at mass (asymp n^2);
- all six physical edges at mass (asymp n^2);
- all six hollow rooted books of size (asymp n^2).

Hence the current positive axioms still miss the target by a full factor
[
oxed{n}.
	ag{15}
]

---

## 7. Consequence

This is not an integer-cubic counterexample: the Singer model lives in a finite cyclic group and its score set is not (P(A)).

Its role is diagnostic.  It proves that the following cannot, even together, be the final argument:

1. nonzero Sidon/divisor thinness;
2. hollow incidence holes;
3. three-level rectangle switching;
4. high proper/hollow secant degree;
5. high scalar mass on both the matching-level and physical (K_4);
6. generic graph or additive-incidence supersaturation.

A closure must use information below the score set that a perfect difference set does not possess.  The surviving candidates are exactly the actual-root quantities already isolated in the branch:

- Hamiltonian ordinary/quadratic circulations of the six cubic chords;
- divisor/resultant data of those raw root increments;
- a genuinely cubic variable-horizontal chord theorem;
- or a new coupling of several raw moments on the same twelve roots.

This upgrades the older Sidon adversarial audit to the full three-switch/high-hollow-book core.
