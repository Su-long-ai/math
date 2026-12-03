# C01 checkpoint — two-edge exact all-unity composition is generically finite in physical shape

**Status: PROVED generic full-rank factorization theorem for the exact/full-series
route. Scalar eighth remains OPEN.**

Work on the all-unity finite B04 branch at one fixed exact nonzero level
[
t_*
e0
]
for
[
P(X)=aX^3+bX^2+cX+d,qquad a
e0.
]

One generic physical edge has rational shape
[
alpha=rac{A-B}{C-D},qquad
L=rac{B-D}{C-D},
]
and write
[
B_0:=alpha-1
e0,
qquad
K:=9a^2t_*
e0,
qquad
D_c:=3ac-b^2.
]

The exact unit branch at infinity is a formal germ
[
F_{B_0,L}(W)
=
W+sum_{mge2}d_m(B_0,L)W^{-m}.
]

For two consecutive edges consider
[
F_{B_2,L_2}circ F_{B_1,L_1}.
]
Let
[
mathcal J_2(B_1,L_1,B_2,L_2)
=
(c_2,c_5,c_8,c_{11})
	ag{1}
]
be the four indicated Laurent coefficients of this **composed** germ.

Then:

[
oxed{
det
rac{partial(c_2,c_5,c_8,c_{11})}
{partial(B_1,L_1,B_2,L_2)}

otequiv0.
}
	ag{2}
]

More precisely, at the single shape point
[
(B_1,L_1,B_2,L_2)=(1,1,2,1),
]
the determinant is exactly
[
oxed{
rac{28125}{128}K^{10}
=
rac{28125}{128}(9a^2t_*)^{10}

e0,
}
	ag{3}
]
independently of (D_c).

Therefore the four-jet map (1) is generically finite.  After clearing
denominators, every positive-dimensional fibre of a prescribed two-edge
composite germ lies inside one explicit nonzero bounded-degree Jacobian
hypersurface
[
oxed{Delta_2(B_1,L_1,B_2,L_2)=0.}
	ag{4}
]

Exact equality of full B04 composites implies equality of the four
coefficients in (1).  Hence (4) is a necessary exceptional locus for any
positive-dimensional **exact** two-edge factorization family.  No converse
from a finite jet to the full correspondence is used.

This is the first distributed full-series rigidity statement: the remaining
exact identity obstruction cannot be generic even for two simultaneously
varying edge correspondences.

---

## 1. Unit-branch expansion from the exact cubic correspondence

The exact edge relation is
[
A_2Delta^3
+3A_1WDelta^2
+3B_0(W^2+D_c)Delta
=3K,
	ag{5}
]
where
[
A_1=(L+alpha)^2-L^2-1,
]
[
A_2=(L+alpha)^3-L^3-1,
qquad
alpha=B_0+1.
]

On the unit branch put
[
Delta
=
sum_{mge2}d_mW^{-m}.
]

Solving (5) recursively gives
[
d_2=rac K{B_0},
qquad
d_3=0,
qquad
d_4=-D_crac K{B_0},
	ag{6}
]
[
d_5=-A_1rac{K^2}{B_0^3},
qquad
d_6=D_c^2rac K{B_0},
qquad
d_7=3A_1D_crac{K^2}{B_0^3},
	ag{7}
]
and
[
d_8
=
2A_1^2rac{K^3}{B_0^5}
-rac{A_2K^3}{3B_0^4}
-D_c^3rac K{B_0}.
	ag{8}
]

The later coefficients needed below are still rational functions of bounded
degree:
[
d_{10}
=
rac{
D_cKleft(
-30A_1^2K^2+4A_2B_0K^2+3B_0^4D_c^3
ight)
}{3B_0^5},
	ag{9}
]
[
d_{11}
=
rac{
5A_1K^2left(
-3A_1^2K^2+A_2B_0K^2+6B_0^4D_c^3
ight)
}{3B_0^7}.
	ag{10}
]

Thus every coefficient through the required order is a fixed bounded-degree
rational function of the two physical shape parameters.

---

## 2. Compose two physical edge germs

Write
[
F_i(W)
=
W+sum_{mge2}d_{m,i}W^{-m}.
]

Substitute (F_1(W)) into the Laurent expansion for (F_2), truncate after
(W^{-11}), and denote the result by
[
F_2(F_1(W))
=
W+sum_{mge2}c_mW^{-m}.
	ag{11}
]

The coefficient map
[
(B_1,L_1,B_2,L_2)
longmapsto
(c_2,c_5,c_8,c_{11})
]
is rational of absolute bounded degree, with denominators supported only on
the already-excluded
[
B_1B_2=0
]
chart.

To prove its Jacobian is not the zero rational function, it suffices to
evaluate one exact point.

---

## 3. Exact Jacobian at one shape point

At
[
(B_1,L_1,B_2,L_2)=(1,1,2,1)
	ag{12}
]
the exact Jacobian matrix is

[
oxed{
egin{pmatrix}
-K & 0 & -K/4 & 0\[2mm]
16K^2 & -4K^2 & 17K^2/8 & -3K^2/4\[2mm]
K(12D_c^3-3893K^2)/12
&108K^3
&K(3D_c^3-329K^2)/12
&213K^3/16\[2mm]
-K^2(1920D_c^3-84613K^2)/12
&K^2(120D_c^3-7933K^2)/3
&-5K^2(408D_c^3-7909K^2)/96
&K^2(240D_c^3-7223K^2)/32
end{pmatrix}.
}
	ag{13}
]

Direct exact determinant expansion gives
[
oxed{
det(13)
=
rac{28125}{128}K^{10}.
}
	ag{14}
]

All (D_c)-terms cancel.  Since (K=9a^2t_*
e0), (14) proves (2).

In particular, the result includes the pure-cube case
[
D_c=0
]
and every depressed/nondepressed fixed cubic simultaneously.

---

## 4. Generic finite factorization consequence

Clear the powers of
[
B_1B_2
]
from the Jacobian determinant and call the resulting polynomial
[
Delta_2(B_1,L_1,B_2,L_2).
]

Equation (14) proves
[
Delta_2
otequiv0.
]

On the Zariski-open set
[
Delta_2
e0
]
the map (1) is étale in characteristic zero and in every sufficiently good
finite characteristic.  Therefore a fixed value of
[
(c_2,c_5,c_8,c_{11})
]
has a zero-dimensional local fibre there.  Since all equations have bounded
degree, Bézout gives an absolute bound for the generic algebraic fibre after
denominators are cleared.

Thus
[
oxed{
	ext{a positive-dimensional two-edge four-jet fibre}
Longrightarrow
Delta_2=0.
}
	ag{15}
]

Now if the **entire exact two-edge composite germ** is prescribed, then its
four coefficients in (1) are prescribed.  Hence any positive-dimensional
exact factorization family also satisfies (15):

[
oxed{
	ext{positive-dimensional exact two-edge factorization}
Longrightarrow
Delta_2=0.
}
	ag{16}
]

Again, (16) uses only the necessary implication
[
	ext{exact equality}Rightarrow	ext{four-jet equality}.
]

---

## 5. Compatibility with the physical same-level path variety

The nonzero test point (12) is not an artificial shape point disconnected
from physical same-level paths.

Fix the first shape
[
(B_1,L_1)=(1,1).
]
For any nonzero graph scale (r_1), its exact level equation is a genuine
quadratic in its base graph root because
[
B_1=alpha_1-1
e0.
]
Over the algebraic closure it therefore has a solution for the base root.

Use the resulting terminal graph root as the base root of the second edge
with shape
[
(B_2,L_2)=(2,1).
]
Its exact level equation, viewed as a polynomial in its nonzero graph scale
(r_2), has value (-t_*
e0) at (r_2=0) and positive degree, hence has
a nonzero algebraic root.

Thus the same two sample shapes occur on the algebraic variety of
two consecutive physical edges at the common nonzero level (t_*).
Consequently the Jacobian exceptional equation is not forced merely by the
same-level / shared-graph-root incidence.

The actual integer/root-set restrictions only thin this algebraic carrier.

---

## 6. Interface with B03/C06 path codes

For a clean fixed-length path, C06's decoder makes every physical edge shape
an algebraic function, with bounded branching, of

- the common graph boundary;
- one internal graph anchor;
- the full refined B03 turn vector;
- the signed exact level vector.

Therefore on each decoder branch, the pulled-back two-edge Jacobian
condition
[
Delta_2=0
]
is a bounded-degree algebraic condition in the augmented path coordinates.

The theorem above proves that this exceptional condition is not an identity
on the unconstrained two-edge same-level physical variety.  A decoder branch
on which it becomes identically zero is therefore a **genuine exceptional
code component** to classify, not a generic consequence of B04 geometry.

This is exactly the form required by the B03 hypersurface-avoidance program:
generic two-edge exact factorization is already finite; only bounded-degree
exceptional components remain.

---

## 7. Successor

The next step is to propagate (16) through a full theta arm.

One route is blockwise:

1. pair consecutive edge germs into two-edge composites;
2. on every block outside (Delta_2=0), replace the two physical shapes by
   the four bounded-degree composite coefficients
   ((c_2,c_5,c_8,c_{11})) with finite algebraic fibre;
3. repeat the Jacobian test on the resulting block composites.

If the rank persists under this binary composition, the exact arm
correspondence is generically finite in the full (2k)-dimensional shape
data, and every positive-dimensional identity family is forced into a finite
menu of bounded-degree Jacobian exceptional loci.

The other route is to attack (Delta_2=0) directly with the current B03
anchor-augmented hypersurface avoidance before the theta extraction.

No global STATUS.md or HANDOFF.md edit is made.
