# C01 checkpoint — fixed-order return fan contains a polynomial return-Sidon subtheta

**Status: PROVED combinatorial/filtered-formal-group refinement of the live common-boundary theta. Scalar eighth remains OPEN.**

C08 checkpoint 38 gives a genuine common-boundary theta of native three-edge arms
[
mathcal T={F_i}
]
with
[
|mathcal T|=L=n^{gamma/16-o(1)},
]
such that for one fixed order
[
2le mle 17
]
all arms have the same Laurent coefficients below order (m),
[
c_j(F_i)=c_j(F_{i'})
qquad(2le j<m),
]
while the order-(m) coefficients
[
a_i:=c_m(F_i)
]
are pairwise distinct.

This checkpoint proves that one may thin (mathcal T) to
[
oxed{
|mathcal S|ge L^{1/3}/O(1)
=n^{gamma/48-o(1)}
}
]
arms for which **all nonzero directed first-return coefficients are distinct**:
[
oxed{
a_j-a_i=a_ell-a_k,quad i
e j, k
eell
Longrightarrow
(i,j)=(k,ell).
}
]

Equivalently, for the physical relative returns
[
R_{ij}=F_i^{-1}circ F_j,
]
the first nonzero Laurent coefficient
[
Delta_{ij}:=c_m(R_{ij})
]
is an injective colour on ordered two-arm cycles.

Hence branch B contains
[
oxed{
|mathcal S|(|mathcal S|-1)
=n^{gamma/24-o(1)}
}
]
ordered root-private two-arm cycles with pairwise distinct nonzero exact higher-return colours ((m,Delta)).

The proof is deterministic and uses no extra arithmetic hypothesis.

---

## 1. Filtered formal-group coefficient

Write a tangent-to-identity Laurent germ as
[
F(W)=W+sum_{jge2}c_j(F)W^{-j}.
]

Let
[
mathcal G_{ge m}
=
left{
F:
c_2(F)=cdots=c_{m-1}(F)=0
ight}.
]

For
[
F,Gin mathcal G_{ge m},
]
one has
[
c_m(Fcirc G)=c_m(F)+c_m(G),
]
and
[
c_m(F^{-1})=-c_m(F).
]

Indeed, writing
[
F(W)=W+aW^{-m}+O(W^{-m-1}),
qquad
G(W)=W+bW^{-m}+O(W^{-m-1}),
]
substitution gives
[
Fcirc G(W)
=
W+(a+b)W^{-m}+O(W^{-m-1}),
]
because inserting (bW^{-m}) into the correction term of (F) only changes powers strictly below (W^{-m}).

Thus
[
oxed{
c_m:mathcal G_{ge m}/mathcal G_{ge m+1}
longrightarrow (mathbf F_p,+)
}
]
is a group homomorphism.

For checkpoint 38's arms the common lower-order prefix cancels. Therefore
[
oxed{
c_m(F_i^{-1}circ F_j)=a_j-a_i.
}
	ag{1}
]

Since the (a_i) are distinct, every (i
e j) gives a nonzero first-return coefficient.

---

## 2. A deterministic (L^{1/3}) directed-Sidon extraction

Let
[
A={a_i:iinmathcal T}subsetmathbf F_p,
qquad |A|=L.
]

We greedily construct a subset
[
B={b_1,ldots,b_K}subset A
]
whose directed nonzero differences are all distinct.

Suppose (B_k={b_1,ldots,b_k}) has already been chosen with this property.

A new element (xin Asetminus B_k) is forbidden if adding it creates an equality of directed differences involving (x).

The possible new equalities are of the forms
[
x-b_i=b_j-b_ell,
]
[
b_i-x=b_j-b_ell,
]
or
[
x-b_i=b_j-x.
]

For the first two forms, a choice of ((i,j,ell)) determines at most one forbidden (x), so there are at most
[
2k^3
]
forbidden values.

For the third form,
[
2x=b_i+b_j.
]
The retained first-prime pool has odd characteristic, so each pair ((i,j)) determines at most one (x). This contributes at most
[
k^2
]
additional forbidden values.

Including the already chosen (k) values, the total forbidden set has size
[
le 2k^3+k^2+k.
]

Therefore the greedy construction can continue whenever
[
2k^3+k^2+k<L.
]

In particular there is an absolute constant (c>0) such that
[
oxed{
Kge cL^{1/3}.
}
	ag{2}
]

For the resulting set (B),
[
oxed{
b_j-b_i=b_ell-b_k,quad i
e j, k
eell
Longrightarrow
(i,j)=(k,ell).
}
	ag{3}
]

No ambient-group-size estimate is used; only odd characteristic is needed.

---

## 3. Pull the Sidon set back to physical arms

Choose the unique arm (F_i) corresponding to each selected
[
b_i=a_i.
]

Call the resulting subtheta
[
mathcal Ssubsetmathcal T.
]

By (2) and checkpoint 38,
[
oxed{
|mathcal S|
ge
n^{gamma/48-o(1)}.
}
	ag{4}
]

All physical properties inherited from checkpoint 38 survive thinning:

- the two graph-boundary roots are common to every arm;
- all nonboundary physical roots are pairwise disjoint between distinct arms;
- every arm lies on the same native alternating exact-level pattern;
- the common lower Laurent prefix through order (m-1) is unchanged.

For any ordered pair of distinct arms define
[
R_{ij}=F_i^{-1}circ F_j.
]

By (1),
[
oxed{
c_m(R_{ij})=a_j-a_i.
}
	ag{5}
]

Equation (3) now gives
[
oxed{
c_m(R_{ij})=c_m(R_{kell})
Longrightarrow
(i,j)=(k,ell)
}
	ag{6}
]
for all nontrivial ordered pairs.

Thus the colour
[
(i,j)longmapsto (m,Delta_{ij}),
qquad
Delta_{ij}:=c_m(R_{ij}),
]
has multiplicity exactly one on the ordered two-arm cycles of (mathcal S).

---

## 4. Quantitative cycle family

The number of ordered nontrivial two-arm cycles in (mathcal S) is
[
|mathcal S|(|mathcal S|-1)
=
n^{gamma/24-o(1)}.
]

Every such cycle is physically clean away from the two common boundary roots, because checkpoint 38's arms are pairwise internally root-private.

Therefore branch B supplies
[
oxed{
n^{gamma/24-o(1)}
}
]
clean ordered cycles with pairwise distinct nonzero first-return colours.

In particular, for every fixed
[
(m,Delta),qquad Delta
e0,
]
the fibre contains at most one ordered arm-pair:
[
oxed{
#{(i,j)inmathcal S^2:
i
e j, c_m(F_i^{-1}F_j)=Delta}
le1.
}
	ag{7}
]

After restoring the fixed finite role/orientation choices, this remains (O(1)).

---

## 5. What this removes

Checkpoint 38 only showed that one anchor arm sees polynomially many distinct return coefficients.

The present thinning is stronger:

- not only the anchored differences
  [
  a_i-a_0
  ]
  are distinct;
- **every directed difference**
  [
  a_j-a_i
  ]
  is distinct on the retained polynomial subtheta.

Hence a later fourth-trace or cycle-energy argument cannot lose a polynomial factor by repeatedly placing many different two-arm cycles into one higher-return colour.

Any surviving branch-B coherence must sum over **many different** exact return coefficients. It cannot be a fixed-((m,Delta)) pile-up.

This is the higher-return analogue of a proper/rainbow colour at the two-arm-cycle scale.

---

## 6. Formal four-arm consequence

Suppose four selected arms satisfy
[
F_i^{-1}F_j
quad	ext{and}quad
F_k^{-1}F_ell
]
with equal first nonzero order-(m) coefficient.

Then (6) forces
[
(i,j)=(k,ell).
]

Equivalently, every nontrivial equality
[
a_j-a_i=a_ell-a_k
]
is diagonal.

Thus the order-(m) quotient of the filtered return group has diagonal additive energy:
[
oxed{
E_Delta(mathcal S)
=
|mathcal S|^2+O(|mathcal S|)
}
	ag{8}
]
for directed differences, up to the conventional treatment of zero differences.

This is an exact combinatorial statement, not cancellation.

---

## 7. Remaining arithmetic successor

The common-boundary branch is now reduced to a broad menu of **distinct** physical higher-return colours.

The next useful theorem must exploit that breadth, for example by proving one of:

1. a signed/character estimate in the actual physical coefficient
   [
   Delta=c_m(F_i^{-1}F_j)
   ]
   before positivity;
2. an arithmetic restriction showing the realized (Delta)-set lies in a divisor/resultant family already paid by the fixed-level budgets;
3. a comparison with branch C in which a clean long cycle forces a bounded signed sum of these order-(m) coefficients, after which the Sidon property prevents excessive reuse.

Do **not** return to a fixed-(Delta) fibre theorem on branch B: after this checkpoint that fibre is already (O(1)) on a polynomial subtheta.

No global `STATUS.md` or `HANDOFF.md` edit is made.
