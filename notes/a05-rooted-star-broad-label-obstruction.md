# A05 — an exact rooted-star obstruction: broad defects/resultants do not control vertex degree

**Status.** This is a rigorous obstruction to one A05 successor, not a counterexample to the scalar eighth conjecture.  It shows that broad support in ordinary defect, square defect and resultant can coexist with a large fixed-level star through one physical root.  Therefore label broadness alone cannot improve the rooted completion exponent.

## 1. A polynomial identity with three genuine distinct positive roots

For every integer (sge1),
[
 (9s^4)^3+(3s-9s^4)^3+(1-9s^3)^3=1.
]
Equivalently, with
[
 A_s=9s^4,qquad B_s=9s^4-3s,qquad C_s=9s^3-1,
]
one has
[
 oxed{A_s^3-B_s^3-C_s^3=1.} 	ag{1}
]
For (sge1), (A_s,B_s,C_s) are positive and pairwise distinct.  Across different (s), all values in the three families are distinct:

* each family is strictly increasing;
* (A_r=C_s) is impossible modulo (9);
* (B_r=C_s) is impossible modulo (9), since (B_requiv0,3,6pmod9) while (C_sequiv8pmod9);
* (A_r=B_s) with (s>r) would give (3(s^4-r^4)=s), impossible because the left side already exceeds (s); the other order has the wrong sign.

Thus the (3T) roots from (1le sle T) are all genuine and distinct.

## 2. One exact nonzero scalar level with linear rooted degree

Take the pure cubic (P(x)=x^3) and choose one additional positive root (X) distinct from all (A_s,B_s,C_s), for example (X=2).  In the (+--+) orientation
[
 r_s=(X,B_s,C_s,A_s),
]
equation (1) gives the same exact scalar defect for every (s):
[
 X^3-B_s^3-C_s^3+A_s^3=X^3+1=:t_0
e0. 	ag{2}
]
Every record is four-distinct, and records with different (s) share only the root (X).  For
[
 U_T={X}cup{A_s,B_s,C_s:1le sle T},
]
we therefore have
[
 |U_T|=3T+1,qquad d_{t_0}(X)ge Tasymp |U_T|. 	ag{3}
]
So the generic rooted bound (B_3ll N^{1+o(1)}) cannot be replaced by a sublinear theorem for arbitrary polynomial-height inputs, even after all cross-side cancellations are removed.

This does **not** show that the critical-height residual (Masymp N^2) has linear rooted degree: the largest roots here are (asymp T^4).  It is an obstruction to a height-free improvement and to any argument that uses only the label broadness below.

## 3. The same star is broad in (h,q,R)

For the record (r_s=(X,B_s,C_s,A_s)), its ordinary and square defects are
[
 h_s=X-B_s-C_s+A_s
     =X-9s^3+3s+1, 	ag{4}
]
[
 q_s=X^2-B_s^2-C_s^2+A_s^2
     =X^2-81s^6+54s^5+18s^3-9s^2-1. 	ag{5}
]
The four-point resultant is
[
 egin{aligned}
 R_s&=(X-B_s)(X-C_s)(A_s-B_s)(A_s-C_s)\
 &=3s,(-X+9s^3-1)(-X+9s^4-3s)(9s^4-9s^3+1). 	ag{6}
 end{aligned}
]
The leading terms are respectively
[
 -9s^3,qquad -81s^6,qquad 2187s^{12}.
]
Hence after discarding only (O_X(1)) initial parameters, each of (h_s,q_s,R_s) is strictly monotone in (s).  In particular the single rooted star (3) has
[
 #{h_s}asymp T,qquad
 #{q_s}asymp T,qquad
 #{R_s}asymp T. 	ag{7}
]
All pair-score contrasts are nonzero because the positive roots are distinct and (xmapsto x^3) is injective.

Therefore even **simultaneous broadness in all three labels** (h,q,R) does not imply small rooted degree.

## 4. Critical-scale marked variant

The obstruction persists at a smaller but still polynomial rooted scale under the first-prime conditions.

Take a large prime (pequiv2pmod3), set (M=p-1), (X=p-1), and choose
[
 Tle c,M^{1/4}
]
with a sufficiently small fixed (c), so all (A_s,B_s,C_s) lie below (p).  Then
[
 pmid X^3+1=t_0.
]
Because (pequiv2pmod3), cubing is a permutation of (mathbb F_p).  The four roots in every record are distinct modulo (p), so all six pair-score contrasts are nonzero modulo (p), exactly as in the first-prime heavy-mass marking.

If one pads the ambient input by arbitrary additional distinct roots below (p) to size
[
 nasymp M^{1/2},
]
the marked rooted star has
[
 d_{t_0}(X)gg M^{1/4}asymp n^{1/2}, 	ag{8}
]
while (4)--(7) still give polynomially broad (h,q,R) support.

This does not attain the heavy-level threshold (n^{1+delta/2}); it shows only that prime marking plus broad labels cannot by themselves force rooted degree below (n^{1/2-o(1)}).

## 5. Strategic consequence

The proposed successor “use broad (h,q,R) support to prove (d_t(x)) small” is false in this form.

The right deterministic object is not maximum rooted degree but **how cheaply high-degree stars can be pierced**.  In the family above one vertex (X) hits the whole star, so deleting that center removes all the bad records despite (3).

For a fixed scalar level (t), let (mathcal H_t) be the four-uniform hypergraph of genuine four-distinct records.  A maximal matching of size (
u_t) gives a vertex cover of size at most (4
u_t) simply by taking the endpoints of the matching.  Thus every bad level has the basic dichotomy

* small matching (Rightarrow) a small physical transversal can delete the level;
* large matching (Rightarrow) many endpoint-disjoint records survive and one must use arithmetic on that stronger configuration.

A05 should therefore target a **multi-level transversal / endpoint-disjoint matching theorem**, not a pointwise degree bound.  This interfaces directly with A04's cycle/matching work and with the existing endpoint-disjoint arithmetic cuts.
