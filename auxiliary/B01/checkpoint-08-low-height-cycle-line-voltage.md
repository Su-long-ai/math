# B01 — low-height exact-line labels obey a cycle voltage identity

**Status: PROVED exact identity; no asymptotic saving claimed.**

This checkpoint links the low-projective-height line labels ((k,m,U)) directly to A05's ordinary-defect colour on an actual bipartite physical cycle. It isolates the first genuinely multi-edge constraint that is absent from the A08 matching controls.

## 1. One edge

Use the B04/A05 native orientation
[
e=(D,C,A,B).
]
Put
[
r=C-D,qquad j=A-B,qquad h=j-r=D-C-B+A.
]
For the first switch,
[
alphaequiv j/rpmod p.
]
Choose a primitive low-height direction ((k,m)) with
[
kalphaequiv mpmod p,qquad p
mid km,
]
and retain the **exact** first lift
[
oxed{kj-mr=pU.}
	ag{1}
]
Since (j=r+h),
[
oxed{(k-m)r+kh=pU.}
	ag{2}
]
On the generic A05 cell (alpha
e1), so (k-m
e0) as an integer once (|k|,|m|<p/2). Hence
[
oxed{
r=rac{pU-kh}{k-m}.
}
	ag{3}
]

Thus a low-height line label is not independent of the physical graph gap and the A05 ordinary defect.

## 2. Closed bipartite cycle

Let an undirected A05 cycle be traversed with signs
[
arepsilon_i=
egin{cases}
+1,&	ext{native edge used }D_i	o C_i,\
-1,&	ext{native edge used backwards}.
end{cases}
]
Because the graph vertices close,
[
oxed{sum_iarepsilon_i r_i=0.}
	ag{4}
]
Substituting (3) gives the exact rational identity
[
oxed{
psum_iarepsilon_irac{U_i}{k_i-m_i}
=
sum_iarepsilon_irac{k_i h_i}{k_i-m_i}.
}
	ag{5}
]
No reduction modulo (p) and no asymptotic approximation is used.

After multiplying by
[
Q=prod_i(k_i-m_i),
]
(5) becomes an integer linear relation in the exact ordinary defects (h_i), with coefficients of height (H^{O(ell)}) on a fixed length-(ell) cycle.

## 3. Same-direction and same-line consequences

If all edges use the same primitive direction ((k,m)), then (5) simplifies to
[
oxed{
ksum_iarepsilon_i h_i
=
psum_iarepsilon_i U_i.
}
	ag{6}
]
Since (p
mid k), it follows that
[
kmid sum_iarepsilon_i U_i,
qquad
sum_iarepsilon_i h_i
=
p,rac{sum_iarepsilon_i U_i}{k}.
	ag{7}
]

If the cycle lies on one **exact line** ((k,m,U)), then an even bipartite cycle has equally many forward and backward native traversals, so
[
sum_iarepsilon_i U=0.
]
Therefore
[
oxed{
sum_iarepsilon_i h_i=0.
}
	ag{8}
]

This is a genuine extra exact constraint. The A08.17 low-low sharpness family does not contradict it: its common-selector exact-line subfamily is a physical matching and contains no cycle.

## 4. Relation to the H^3 low-height count

The existing low-height union bound
[
N_{m low}(H)ll M^arepsilon nleft(H^2+H^3M/pight)
]
comes from:
- (H^2) primitive directions ((k,m));
- (O(1+HM/p)) exact lifts (U) per direction;
- an (O(M^arepsilon n)) bound per exact line.

At the critical scale (M/p=n^{o(1)}), the difficult (H^3) term is therefore exactly the freedom of the line lifts (U).

Equation (5) shows what a many-direction improvement must exploit: on a real cycle the (U_i)'s cannot be chosen independently of the already-rainbow exact defects (h_i). In particular, a union of many individually sharp matching-like exact lines must acquire the small-coefficient relation (5) as soon as it becomes cycle-rich.

This does **not** by itself reduce (H^3) to (H^2): arbitrary distinct (h_i)'s can still satisfy one rational relation. The point is to expose the correct multi-edge arithmetic object before another counting theorem is attempted.

## 5. Next discriminating target

Use A05's fixed-length fully-rainbow cycle packing and apply (5) after low-height line assignment. There are two possible useful outcomes:

1. prove that, outside a paid exceptional family, the small-coefficient relation (5) has only subpower closing multiplicity once the other cycle edges and their exact ((p,t,T,eta)) data are fixed; or
2. construct a genuine superlinear cycle-rich family satisfying (5), which would refute the hoped many-direction saving and identify the next obstruction.

Any counting argument must retain the exact line lift (U); reducing (1) modulo (p) erases precisely the (H^3) variable.

The unrestricted scalar eighth remains open.
