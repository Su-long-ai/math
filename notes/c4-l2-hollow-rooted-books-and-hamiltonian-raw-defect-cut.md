# C4 / ℓ=2: hollow rooted books and Hamiltonian raw-defect cuts

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** proved stronger pruning and one new fixed-power arithmetic terminal. The unrestricted (ell=2) positive count remains OPEN.

This note strengthens the rooted-book reduction in two independent ways.

1. The book degree that matters can be restricted to **hollow** proper triangles, not all proper triangles.
2. A Hamiltonian four-cycle of the physical (K_4) has zero cubic circulation.  If its ordinary circulation lies in a short menu, the November 2026 Lai--Wu (L^8) theorem on the cubic curve gives a genuine fixed-power upper for that whole subbranch.

No same-prime inheritance is used.

---

## 1. Hollow rooted proper books

Let (S=P(A)), fix an ordered actual root pair ((a,b)), and put
[
h=P(a)-P(b)
e0.
]

For a mark (q), call
[
qinmathcal D^circ_{a,b}(h)
]
when all of the following hold.

- (q=P(c_1)-P(c_2));
- (q-h=P(c_3)-P(c_4));
- the six roots
  [
  a,b,c_1,c_2,c_3,c_4
  ]
  are pairwise distinct;
- the three physical positions
  [
  0, h, q
  ]
  lie in no translate of (S) and in no translate of (-S).

Equivalently, with
[
T(x,y)=#{sin S:s,s-x,s-yin S},
]
the last condition is
[
T(h,q)=T(-h,-q)=0.
	ag{1}
]

This is a subset of the rooted proper book used previously.

## 2. Every other vertex of a hollow tetrahedron lies in the hollow book

Take one canonical twelve-score hollow lift of a private (C_4), fix one physical edge (ij), normalize
[
v_i=0,qquad v_j=h,
]
and let (k,l) be the other two physical vertices.

The selected six roots on each face are pairwise distinct.  Since the entire tetrahedron is hollow, neither face (ijk) nor face (ijl) lies in one translate of (S) or (-S).  Hence
[
v_k, v_linmathcal D^circ_{a_{ij},b_{ij}}(h).
	ag{2}
]

As before, the ordered root pair and the two marks (v_k,v_l) determine the normalized four physical positions
[
0, h, v_k, v_l.
]
All six block offsets are then recovered from the selected root pairs, up to the fixed finite orientation convention.

Therefore a fixed ordered anchor root pair whose hollow-book degree is at most (T) supports only
[
O(T^2)
]
canonical hollow codes.

Summing over (O(n^2)) ordered root pairs and six edge positions,
[
oxed{
#{	ext{codes with some selected hollow rooted degree }le T}
ll n^2T^2.
}
	ag{3}
]

With
[
T=cU/sqrt n,
]
(3) is (O(nU^2)), exactly the (ell=2) budget.

Thus the surviving hard core may be assumed to satisfy, on **all six actual selected root pairs**,
[
oxed{
|mathcal D^circ_{a_{ij},b_{ij}}(v_j-v_i)|
>cU/sqrt n.
}
	ag{4}
]

This is strictly stronger than the earlier high-proper-book condition.

## 3. Every hollow book mark is an induced incidence hexagon

Fix (qinmathcal D^circ_{a,b}(h)) and one canonical proper six-root witness.

The three chord representations of
[
h,qquad q,qquad q-h
]
supply three translate blocks for the physical positions
[
0, h, q.
]
Each block is incident with exactly its two edge endpoints.

Because of (1), its third possible incidence is absent from (S).  Hence these three physical positions and three blocks form a genuine **induced (C_6)** in
[
vsim biff v-bin S.
]

Therefore (4) says more than
[
R_h>U/sqrt n:
]
every selected physical edge belongs to (>cU/sqrt n) distinct rooted, six-root, induced incidence hexagons.

This is the correct high-proper-secant interpretation of the residual.

---

## 4. Raw chord vectors on the physical (K_4)

Apply the standard fixed affine depression to the cubic.  Up to fixed integer scale and translation, the root coordinate is an integer (X) and
[
P(x)
quad	ext{becomes}quad
X^3+kappa X
]
plus an irrelevant constant.

For each oriented physical edge (ij), write the selected actual root pair as
[
(X_{ij}^+,X_{ij}^-)
]
and define its two-dimensional raw chord vector
[
C_{ij}
=
igl(
J_{ij},D_{ij}
igr)
=
igl(
X_{ij}^+-X_{ij}^-,
 (X_{ij}^+)^3-(X_{ij}^-)^3
igr).
	ag{5}
]

The true physical cubic edge value is
[
v_j-v_i
=
D_{ij}+kappa J_{ij}
	ag{6}
]
up to the same fixed nonzero scale.

Because physical edge values are an exact gradient on the four vertices, every oriented cycle has zero (P)-circulation.

## 5. A Hamiltonian four-cycle leaves an eight-root shifted (L^8) equation

Take any oriented Hamiltonian cycle
[
i_0i_1i_2i_3i_0.
]
Define its ordinary circulation
[
Delta
=
J_{i_0i_1}
+J_{i_1i_2}
+J_{i_2i_3}
+J_{i_3i_0}.
	ag{7}
]

The corresponding cubic circulation of the physical score edges is zero.  Using (6),
[
sum_{m cycle}pm D_{ij}
=
-kappaDelta.
	ag{8}
]

The four selected edge pairs on this cycle use eight distinct roots, since the canonical lift has twelve distinct edge-root roles.  Thus (7)--(8) are exactly an ordered eight-root relation
[
sum_{
u=1}^4 X_
u-sum_{
u=5}^8X_
u
=Delta,
]
[
sum_{
u=1}^4 X_
u^3-sum_{
u=5}^8X_
u^3
=-kappaDelta.
	ag{9}
]

So one prescribed Hamiltonian ordinary circulation is one Fourier coefficient of the two-dimensional cubic-curve (L^8) moment.

## 6. Lai--Wu gives a fixed-power bound for each prescribed circulation

Lai and Wu, *An improved estimate for discrete (L^8) restriction on the cubic curve* (arXiv:2611.32210, 24 Nov 2026), prove for every (arepsilon>0)
[
I_8(1_B)
ll_arepsilon
M^{1/2-1/47500+arepsilon}|B|^4
	ag{10}
]
for an arbitrary subset (B) of an interval of length (O(M)), after the harmless fixed affine normalization above.

The number of solutions of (9) for one fixed (Delta) is the corresponding Fourier coefficient of (|F(alpha,eta)|^8).  Its absolute value is at most the (L^1)-norm of that nonnegative function, namely (10).  Hence
[
#{	ext{eight selected cycle roots with prescribed }Delta}
ll_arepsilon
M^{1/2-1/47500+arepsilon}n^4.
	ag{11}
]

Once those four physical edge values are fixed, the four physical vertices are fixed up to translation.  The two missing diagonal edge values of the physical (K_4) are then determined.  Each nonzero cubic chord value has only (M^{o(1)}) actual root-pair lifts, so the two missing selected edge pairs cost only (M^{o(1)}).  The six block offsets are then determined from the chosen root endpoints and physical positions, up to a fixed orientation factor.

Therefore, for any set (mathcal Hsubsetmathbb Z) of allowed Hamiltonian ordinary circulations,
[
oxed{
#{	ext{canonical hollow lifts with }Deltainmathcal H}
ll
M^{1/2-1/47500+o(1)}
n^4|mathcal H|.
}
	ag{12}
]

The same statement holds for each of the three Hamiltonian four-cycles of (K_4).

## 7. Exact target threshold

To pay the (ell=2) budget
[
M^{o(1)}nU^2,
]
(12) is sufficient whenever
[
oxed{
|mathcal H|
le
M^{-1/2+1/47500-o(1)}
rac{U^2}{n^3}.
}
	ag{13}
]

At the critical scale (Masymp n^2), this is
[
|mathcal H|
le
n^{-4+2/47500-o(1)}U^2.
	ag{14}
]

In particular, a single prescribed Hamiltonian defect is already paid on the very top range
[
U
ge
n^{3/2}
M^{1/4-1/95000+o(1)};
	ag{15}
]
when (Masymp n^2), this is
[
Uge n^{2-1/47500+o(1)}.
]

The saving is small but genuine and comes from the new 2026 restriction theorem.

## 8. What remains after this cut

A fixed-power bad (ell=2) core can now be required to satisfy all of the following simultaneously:

1. three switch-related positive scalar levels, with the minimal bad core having
   [
   R_{t_0}asymp U,qquad R_{t_1},R_{t_2}ge U;
   ]
2. six actual physical edges with hollow rooted book degree
   [
   >cU/sqrt n;
   ]
3. equivalently, (>cU/sqrt n) induced six-root incidence hexagons through every selected edge;
4. none of the three Hamiltonian raw ordinary circulations is confined to a menu small enough for (13).

Thus the next arithmetic input must use **broad Hamiltonian ordinary circulation**, rather than another fixed-defect divisor estimate.

The Lai--Wu theorem does not bound this broad branch after the ordinary coordinate is summed out; doing so would return to the shifted cubic-sixth/eighth obstruction already isolated in the repository.
