# A04: sharp obstruction to label-only graph inverse, and the root-pair rectangle reservoir

Status: **PROVED (combinatorial reduction / obstruction).**

This note isolates what can and cannot follow from the newest heavy-level defect/resultant dispersion theorem by graph theory alone.

## 1. A sharp model saturating every current label statistic with no short codegree structure

Let (Q) be a prime, let (Ssubset mathbf F_Q) have size (d), and let
[
mathcal Lsubset mathbf F_Q^2
]
be any family of affine functions
[
f_{a,b}(x)=ax+b.
]
Write (L=|mathcal L|).  Build a bipartite graph between scalar-level vertices
(ell=(a,b)inmathcal L) and defect vertices
[
H=S	imes mathbf F_Q
]
by joining (ell) to ((x,f_{a,b}(x))) for every (xin S).

Then:

1. every level has degree exactly (d);
2. two distinct levels have codegree at most one;
3. consequently the level-defect graph is (C_4)-free.

The proof of (2) is just that two distinct affine functions over a field agree at at most one input.

Now fix an integer (kge1).  For every incidence ((ell,h)) attach (k) fresh square-defect leaves
[
q_{ell,h,1},dots,q_{ell,h,k}
]
and (k) fresh resultant leaves
[
R_{ell,h,1},dots,R_{ell,h,k}.
]
Regard each tuple ((ell,h,q_{ell,h,j},R_{ell,h,j})) as one marked record.  Thus
[
m_{ell}=dk,qquad m_{ell,h}=k,qquad
m_{ell,h,q}=1,qquad m_{ell,R}=1.
]

All inverse-collision supports are then exact:
[
mathsf H(ell)
 = rac{(dk)^2}{d k^2}=d,
]
[
mathsf D(ell)
 = rac{(dk)^2}{dk}=dk,
qquad
mathsf R(ell)
 = rac{(dk)^2}{dk}=dk.
]
The global collision sums are
[
sum_{ell,h}m_{ell,h}^2=Ldk^2,
]
[
sum_{ell,h,q}m_{ell,h,q}^2=Ldk,
qquad
sum_{ell,R}m_{ell,R}^2=Ldk.
]
Also
[
#(ell,h)=Ld,qquad
#(ell,h,q)=Ldk,
qquad
|mathcal R|=Ldk.
]

For any fixed level, the (h-q) and (h-R) graphs are unions of stars whose (q)- and (R)-vertices have degree one.  Hence there is no fixed-level (C_4), and in fact no Berge cycle using the fresh (q) or (R) leaves.

### Heavy-branch scaling

Take, up to (n^{o(1)}) rounding,
[
d=n^{delta/2},qquad
k=n,qquad
Q=n^{2-delta/2},qquad
L=n^{3-delta/2},
]
with (0<deltale2).  Since (Lle Q^2), there are enough affine functions.

Then the model has
[
|mathcal R|=n^4,
qquad
m_{ell}=n^{1+delta/2},
]
[
mathsf H(ell)=n^{delta/2},
qquad
mathsf D(ell)=mathsf R(ell)=n^{1+delta/2},
]
[
#(ell,h)=n^3,qquad
#(ell,h,q)=n^4,
]
and exactly the collision scales
[
sum_{ell,h}m_{ell,h}^2=n^5,
qquad
sum_{ell,h,q}m_{ell,h,q}^2
 =sum_{ell,R}m_{ell,R}^2=n^4.
]

These are precisely the exponents supplied by the current heavy-level dispersion checkpoint.

The ambient label ranges do not rescue a purely combinatorial argument: here
[
|H|=dQ=n^2,
]
matching the natural ordinary-defect range at (Masymp n^2), while the number of fresh (q)-labels is (n^4), matching the natural square-defect range in cardinality.  The resultant range is much larger still.

**Conclusion.**  The current support lower bounds and collision upper bounds, even taken simultaneously and at their sharp scales, do not force a (C_4), large pairwise codegree, DRC biclique, or a fixed-level mixed ((h,q,R)) cycle.  Any successful A04 inverse must use extra arithmetic/root provenance, not the label graph alone.

## 2. The real four-root family has a different graph: it is almost dense

For an actual marked record
[
r=(x,y,z,w)in A^4
]
with signs (+--+), put the ordered outer pair
[
U=(x,w)
]
and inner pair
[
V=(y,z).
]
A set of (n^{4-o(1)}) distinct marked four-root records therefore gives a bipartite graph
[
Gsubset U_A	imes V_A,
qquad
|U_A|,|V_A|le n^2,
qquad
|E(G)|=n^{4-o(1)}.
]

Let (c(u,u')) be the common-neighbour count.  The ordered (C_4) homomorphism count is
[
sum_{u,u'}c(u,u')^2.
]
By two applications of Cauchy,
[
sum_{u,u'}c(u,u')^2
ge
rac{|E|^4}{|U_A|^2|V_A|^2}
=
n^{8-o(1)}.
]
Degenerate homomorphisms with repeated pair-vertices contribute only (O(n^6)).  Configurations in which two of the eight underlying root slots coincide contribute at most (O(n^7)).  Therefore there remain
[
oxed{n^{8-o(1)}}
]
genuine pair-pair rectangles
[
(U_0,V_0),(U_0,V_1),(U_1,V_0),(U_1,V_1)
]
whose eight underlying roots are all distinct.

This is the graph reservoir that does **not** exist in the abstract ((t,h,q,R)) support graph.

## 3. Exact labels on every root-pair rectangle

For a pair (U=(u_1,u_2)), define
[
S_1(U)=u_1+u_2,qquad
S_2(U)=u_1^2+u_2^2,qquad
S_P(U)=P(u_1)+P(u_2).
]
For an edge ((U_i,V_j)),
[
h_{ij}=S_1(U_i)-S_1(V_j),
]
[
q_{ij}=S_2(U_i)-S_2(V_j),
]
[
t_{ij}=S_P(U_i)-S_P(V_j).
]
Hence every genuine rectangle satisfies the simultaneous parallelogram identities
[
h_{00}-h_{01}-h_{10}+h_{11}=0,
]
[
q_{00}-q_{01}-q_{10}+q_{11}=0,
]
[
t_{00}-t_{01}-t_{10}+t_{11}=0.
]

For (P(X)=aX^3+bX^2+cX+d), (a
e0), the edge resultant also obeys
[
12aR_{ij}
=
a h_{ij}^4+3a q_{ij}^2-4h_{ij}t_{ij}
+4b h_{ij}q_{ij}+4c h_{ij}^2.
]
Thus the rectangle gives an exact mixed finite-difference identity for the four resultants after substituting the three parallelogram relations.

## 4. Impact

The negative and positive statements sharply redirect A04.

* **Ruled out:** a proof that starts only from
  (#(t,h)), (#(t,h,q)), effective supports, and the two collision budgets, then invokes DRC/codegrees to force a payable short cycle.
* **Still viable:** use the (n^{8-o(1)}) root-pair rectangles, where (t,h,q) are simultaneous difference labels and (R) is constrained by the quartic identity.
* **Missing bridge:** show that enough of these rectangles interact with the heavy scalar collision pairs / first-prime marks to force one of the already-paid resultant, CRT, or adaptive-curve sectors.

The next A04 target is therefore not another abstract regularization lemma.  It is a **colored rectangle transfer**: retain a power-scale family of the real pair-pair rectangles while imposing the heavy-level/prime mark on selected edges, then use the exact mixed resultant finite difference.

## 5. Scope

This note does not construct actual roots realizing the affine-line obstruction.  It proves that the currently advertised numerical graph hypotheses alone are logically insufficient.  The positive rectangle theorem, in contrast, is applied directly to the actual marked four-root family.
