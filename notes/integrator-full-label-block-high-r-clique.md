# Main integrator — bounded full-label blocks force original scalar high-R cliques

**Status: PROVED exact block-compression / high-clique bridge. The unrestricted scalar eighth and the private-necklace code budget remain OPEN.**

This checkpoint connects two previously separate frontiers:

1. the long private-necklace full transition label
   [
   L_j=Xi_{j+1}-Xi_j
   =(Delta J_j,Delta Q_j,Delta d_j),
   ]
   whose fixed complete word has only (M^{o(1)}) physical fibre; and
2. the short-(C_4) / offset-word observation that a large family forces a clique in the original scalar autocorrelation
   [
   R_	au=sum_d r(d)r(d-	au).
   ]

The new point is that one does **not** need to wait for the entire necklace word.  
For any bounded consecutive block of full transition labels, once only the **cubic coordinates** are fixed, the total support of the remaining ordinary/quadratic label coordinates is already controlled by one genuine multi-chord correlation.  Consequently, if the block-label support is polynomially broad, then **every difference of two distinct partial cubic sums has large original (R)-mass**.

For three consecutive transitions this gives an exact dichotomy:

* either the four partial sums have a collision, hence an explicit short cubic-return relation; or
* the four partial sums form a genuine scalar (K_4), with all six pairwise differences high in the original (R)-weight.

This is the sought bridge from A2's broad full-label residual back into A1's six-scalar (C_4) frontier.

---

## 1. Physical witness tags and transition labels

Use the true endpoint-private witness stream from the long-necklace branch.  
For every cycle edge (j), let
[
Xi_j=(J_j,Q_j,d_j)
=
(u_j-v_j, u_j^2-v_j^2, P(u_j)-P(v_j)).
]
Every (d_j
e0), and for fixed (d) the number of actual ordered witness pairs is
[
r(d)=#{(u,v)in A^2:P(u)-P(v)=d}
le L=M^{o(1)}.
]

The full transition label is
[
L_j=Xi_{j+1}-Xi_j=(A_j,B_j,D_j),
]
with
[
D_j=d_{j+1}-d_j.
]
On a true private necklace every (D_j
e0): for even (j), (D_j) is a nonzero (X)-shore secant up to orientation, and for odd (j) it is a nonzero (Y)-shore secant.

Fix a bounded block length (mge1) and prescribed nonzero cubic increments
[
mathbf D=(D_0,ldots,D_{m-1}).
]
Put
[
p_0=0,qquad
p_j=sum_{a=0}^{j-1}D_a
quad(1le jle m).
]
Then every physical witness chain realizing this cubic word has score sequence
[
d, d+p_1,ldots,d+p_m
]
for one initial score (d=d_0).

---

## 2. Exact physical chain count

Let
[
mathcal C(mathbf D)
=
#{(Xi_0,ldots,Xi_m):
[Xi_{j+1}-Xi_j]_3=D_j
	ext{ and all }Xi_j	ext{ are actual witness tags}}.
]
For a fixed numerical initial score (d), the (j)-th witness chord has exactly
[
r(d+p_j)
]
possible actual ordered root pairs before privacy / role restrictions.

Therefore
[
oxed{
mathcal C(mathbf D)
le
sum_dprod_{j=0}^{m}r(d+p_j).
}
	ag{1}
]
Endpoint privacy, root-role restrictions, hard-level membership, translated rosters and holes only delete chains, so (1) is valid on every retained private subfamily.

---

## 3. Any two distinct partial sums give an original (R)-bound

Take indices (0le a<ble m) with
[
p_a
e p_b.
]
All remaining (m-1) factors in (1) are at most (L). Hence
[
egin{aligned}
mathcal C(mathbf D)
&le
L^{m-1}
sum_d r(d+p_a)r(d+p_b)\
&=
L^{m-1}R_{p_b-p_a},
end{aligned}
]
up to the harmless sign convention in the symmetric autocorrelation.

Thus
[
oxed{
mathcal C(mathbf D)
le
L^{m-1}
min_{substack{0le a<ble m\p_a
e p_b}}
R_{p_b-p_a}.
}
	ag{2}
]

Because every adjacent increment (D_j
e0), there is always at least one distinct pair of partial sums, so (2) is never vacuous.

For (m=2), with increments (D,E),
[
oxed{
mathcal C(D,E)
le
Lmin!left(
R_D,,
R_E,,
R_{D+E} 	ext{when }D+E
e0
ight).
}
	ag{3}
]
This is the exact two-center / three-witness compression that is invisible if the two transition labels are counted independently.

---

## 4. The same bound applies to exact full-label support

Let
[
mathscr L(mathbf D)
]
be the set of exact full-label subwords
[
(L_0,ldots,L_{m-1})
]
whose cubic coordinates are (mathbf D) and which occur on at least one actual private witness chain.

Every such label subword has at least one chain counted in (1), so trivially
[
|mathscr L(mathbf D)|lemathcal C(mathbf D).
]
Hence
[
oxed{
|mathscr L(mathbf D)|
le
L^{m-1}
min_{a<b, p_a
e p_b}
R_{p_b-p_a}.
}
	ag{4}
]

Conversely, once one fixed nonzero full label (L_0) is supplied, the existing four-root moment-fibre theorem gives only (M^{o(1)}) choices for ((Xi_0,Xi_1)); then
[
Xi_{j+1}=Xi_j+L_j
]
forces the rest. Thus every fixed full-label block has only
[
M^{o(1)}
]
physical witness-chain lifts.

So (4) is a genuine support theorem, not merely a bound obtained by allowing huge fibres.

---

## 5. Broad full-label support forces a scalar clique

Suppose
[
|mathscr L(mathbf D)|ge K.
]
Then (4) implies, for **every** distinct pair of partial sums,
[
oxed{
R_{p_b-p_a}
ge
M^{-o(1)}K.
}
	ag{5}
]

Therefore the set of distinct partial sums
[
Q(mathbf D)={p_0,ldots,p_m}
]
is a clique in the original high-(R) graph:
[
q
e q'in Q(mathbf D)
quadLongrightarrowquad
R_{q-q'}ge M^{-o(1)}K.
	ag{6}
]

This uses the original scalar weights (R_	au); no surrogate graph degree or modular multiplicity is introduced.

---

## 6. Three transitions: exact (K_4) / short-return dichotomy

Take (m=3). The partial sums are
[
0,quad D_0,quad D_0+D_1,quad D_0+D_1+D_2.
	ag{7}
]

If these four integers are distinct and the exact three-label support has size at least (K), then (5) gives
[
oxed{
R_{q-q'}ge M^{-o(1)}K
quad
	ext{for all six pairs }
q
e q'
	ext{ in (7)}.
}
	ag{8}
]
Thus a broad three-transition full-label block forces precisely the same type of scalar (K_4) now governing the private-(C_4) branch.

If the four partial sums are not distinct, then one obtains one of the explicit proper short returns
[
D_0+D_1=0,qquad
D_1+D_2=0,qquad
D_0+D_1+D_2=0
	ag{9}
]
(or the equivalent translated collision). These are separate exact arithmetic lanes; they must be paid or classified, not silently folded into the generic clique statement.

So the long branch has the exact local dichotomy
[
oxed{
	ext{broad three-transition full-label support}
Longrightarrow
	ext{short cubic return or original scalar high-}R K_4.
}
	ag{10}
]

---

## 7. Relation to the necklace one-center normalization floor

The one-center startup theorem shows that positive conditioning on one physical center misses the target by exactly one factor (n). Equation (3) explains why a genuine two-center block is qualitatively different:

* two independent one-transition menus could cost (R_D R_E);
* the actual shared-middle-witness pair costs only
  [
  M^{o(1)}min(R_D,R_E,R_{D+E}).
  ]

So the second transition is not a free second book / row choice.

However, summing (1) over all (D,E) without retaining the common physical chain simply returns the ambient triple-witness count, and weighted one-turn summations recover the already-known scalar-energy ledger. Therefore (3) must be used **inside** a multi-turn / restricted carrier argument; it is not by itself the global (n^{-1}) closure.

---

## 8. New unified successor

This checkpoint narrows the remaining long-necklace work.

On any broad full-label residual, inspect three consecutive transitions.

1. **Partial-sum collision branch:** classify/pay the exact short returns (9) using the existing backtrack/reflection/fixed-score carrier machinery.
2. **Distinct partial sums:** the block produces an original high-(R) scalar (K_4) by (8). Keep the same true roots, translated rosters, rooted books and holes and feed this object into the current private-(C_4) six-scalar machinery.
3. A proof that the scalar-(K_4) output also inherits one of the actual three-switch/hollow interfaces would directly unify the A1 and A2 P0s.

The key guardrail is that the (K_4) here is forced by **support breadth of true full moment labels**, not by multiplying local fibre bounds or by treating a telescoping label as independent holonomy.

**Main scalar theorem remains OPEN.**
