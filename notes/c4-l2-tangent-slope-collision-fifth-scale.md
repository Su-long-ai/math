# C4 / ℓ=2: every vertex-local tangent-slope collision is already fifth-scale

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED absolute (M^{o(1)}n^5) bound for every zero-bracket lane in the tangent-Ceva critical carrier. The unrestricted (ell=2) count remains OPEN on the genuine all-brackets-nonzero Ceva lane and the switch-coordinate critical lane.

The current integrator factorization writes the fixed-position coupled-curl critical determinant as
[
[02,12][01,13][03,23]-[01,12][03,13][02,23],
]
where every bracket compares two physical chord tangent normals at a common (K_4) vertex.

For actual roots ((x_e,y_e)) on an oriented edge (e), put
[
S_e=x_e+y_e,qquad U_e=kappa-3x_ey_e
]
for the depressed cubic
[
P(X)=X^3+kappa X.
]
Up to nonzero chord factors the projective bracket is
[
D_{e,f}=U_eS_f-S_eU_f.
]

This note proves that **any** lane with (D_{e,f}=0) for two adjacent physical edges has total hollow twelve-root mass
[
M^{o(1)}n^5.
]
Thus all zero-bracket / affine tangent-slope-collision pieces may be deleted globally before studying the genuine Ceva relation.

---

## 1. A projective tangent collision has only (O(n^3)) adjacent edge-pair states

Fix the first ordered root pair
[
(x,y)in A^2
]
and write
[
S=x+y,qquad U=kappa-3xy.
]
For a second ordered pair ((u,v)), the projective tangent collision is
[
D((x,y),(u,v))
=
U(u+v)-S(kappa-3uv)=0.
	ag{1}
]

For fixed (x,y,u), equation (1) is linear in (v):
[
oxed{
igl(U+3Suigr)v
=
kappa S-Uu.
}
	ag{2}
]

If
[
U+3Su
e0,
]
there is at most one possible (v).

It remains to count triples ((x,y,u)) for which both sides of the linear solve vanish:
[
U+3Su=0,
qquad
kappa S-Uu=0.
	ag{3}
]

If ((S,U)
e(0,0)), the first equation in (3), or the second when needed, determines at most one (u). Hence there are at most (n^2) such exceptional triples as ((x,y)) vary.

If
[
S=U=0,
]
then
[
y=-x,qquad kappa+3x^2=0.
]
For fixed (kappa) there are (O_P(1)) such ordered first pairs, and then (u) is arbitrary, giving only (O_P(n)) exceptional triples.

Therefore the number of triples satisfying (3) is
[
O_P(n^2).
]
For each such triple (v) may be arbitrary, costing at most (n). All other (n^3) triples have at most one (v).

Consequently
[
oxed{
#{(x,y,u,v)in A^4:D((x,y),(u,v))=0}
ll_P n^3.
}
	ag{4}
]

This is projective: it includes the (U=0) tangent chart and does not divide by a slope denominator.

Restricting to nonzero physical chords, pairwise distinct roots, or the hollow/private carrier only decreases the count.

---

## 2. Completing one colliding adjacent pair to a physical (K_4)

Fix one adjacent edge pair, say
[
01,qquad 02,
]
and suppose
[
D_{01,02}=0.
]

By (4), their four selected actual roots have only
[
O_P(n^3)
	ag{5}
]
possibilities.

Their exact score differences
[
d_{01}=P(y_{01})-P(x_{01}),
qquad
d_{02}=P(y_{02})-P(x_{02})
]
fix, after translation,
[
v_0=0,qquad v_1=d_{01},qquad v_2=d_{02}.
]

Now choose the actual ordered root pair on the third star edge (03). There are at most
[
n^2
	ag{6}
]
choices. It fixes
[
v_3=d_{03}.
]

On a hollow four-position state the remaining three physical score differences
[
d_{12}=v_2-v_1,qquad
d_{13}=v_3-v_1,qquad
d_{23}=v_3-v_2
	ag{7}
]
are all nonzero.

For a fixed nonzero integer (d), the usual true cubic chord divisor bound gives
[
#{(a,b)in A^2:P(b)-P(a)=d}
le M^{o(1)}.
	ag{8}
]
Therefore the three missing selected edge pairs cost only
[
M^{o(1)}.
	ag{9}
]

Once the six edge root pairs and the physical positions are known, every selected translate-block offset is forced:
[
b_{ij}=v_i-P(x_{ij})=v_j-P(y_{ij}).
	ag{10}
]
The twelve-root distinctness, hereditary privacy, hollowness, three switched-level conditions and high-book conditions are all further restrictions and need not be charged.

Combining (5)--(9),
[
oxed{
N_{m hollow}(D_{01,02}=0)
ll
M^{o(1)}n^5.
}
	ag{11}
]

The same proof applies to any pair of adjacent (K_4) edges.

---

## 3. Every zero bracket in the Ceva determinant is paid

The exact tangent-Ceva determinant uses the six brackets
[
[02,12], [01,13], [03,23],
 [01,12], [03,13], [02,23].
]
Each compares two edges meeting at a physical vertex.

On the nonzero chord locus,
[
[e,f]=24J_eJ_fD_{e,f},
]
so bracket zero is exactly
[
D_{e,f}=0.
]

There are only six displayed lanes. By (11) and a union bound,
[
oxed{
N_{m hollow}
igl(	ext{some Ceva bracket vanishes}igr)
ll
M^{o(1)}n^5.
}
	ag{12}
]

This is an **absolute fifth-scale bound**, not merely a dyadic (nU^2) estimate. Hence it may be discarded once globally in the scalar argument.

---

## 4. What remains of tangent-Ceva criticality

After (12), the tangent-Ceva branch may be restricted to the genuine projective chart
[
D_{e,f}
e0
]
for all six relevant adjacent-edge comparisons, together with
[
D_{02,12}D_{01,13}D_{03,23}
=
D_{01,12}D_{03,13}D_{02,23}.
	ag{13}
]

Equivalently on any affine slope chart, all denominators and all six relevant slope differences are nonzero and the literal Ceva product equals (1).

Thus the former critical branch has now split into:

1. **zero-bracket / local slope collision:** PAID by (12);
2. **genuine all-nonzero tangent-Ceva:** OPEN;
3. **three-switch coordinate rank drop (mathfrak S_kappa=0):** OPEN.

The six broad hollow rooted books, the three high switch levels, the joint-((J,Q)) curl broadness and the twelve incidence holes remain available on the two open lanes.

---

## 5. Why this is stronger than a generic bounded-degree cut

A generic four-root polynomial relation would not automatically save a full root power for arbitrary sparse (A). Here the relation is special: after one actual edge pair and one endpoint of the adjacent edge are fixed, it is **linear in the last root**.

That is precisely the structural gain supplied by the tangent-Ceva factorization.

No modular prime, no operator placement, and no prediction menu are used.

**Main scalar theorem remains OPEN.**
