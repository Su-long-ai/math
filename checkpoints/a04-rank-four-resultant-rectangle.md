# A04 checkpoint: exact rank-four resultant kernel on root-pair rectangles

**PROVED.**

For outer pair (U=(x,w)) with (s=x+w, p=xw), and inner pair
(V=(y,z)) with (r=y+z, v=yz),
[
R(U,V)=(x-y)(x-z)(w-y)(w-z)
]
has the exact decomposition
[
R=p^2+v^2+(p,-ps,s^2,-s)cdot(r^2-2v,r,v,vr).
]

Hence, after removing one row term and one column term, every finite
pair-resultant matrix has rank at most four.

For every actual root-pair rectangle,
[
Delta_square R
=
(A(U_0)-A(U_1))cdot(B(V_0)-B(V_1)).
]
Equivalently, with
(Delta s=s_0-s_1,Delta p=p_0-p_1,Delta r=r_0-r_1,Delta v=v_0-v_1),
[
Delta_square R
=
Delta p,Delta r(r_0+r_1-s_0)
-2Delta p,Delta v
-Delta s,Delta r(p_1+v_1)
+Delta s,Delta v(s_0+s_1-r_0).
]

This turns the rectangle resultant interaction into a genuine (2	imes2)
bilinear problem.  The determinant-zero branch is the explicit quadratic
surface
[
(r_0+r_1-s_0)(s_0+s_1-r_0)=2(p_1+v_1),
]
while the complement is a nondegenerate bilinear branch.

**Impact.**  This is the first A04 arithmetic structure that survives the
sharp label-only graph obstruction.  It interfaces directly with A02's
quartic-incidence program and provides a possible bridge toward an
achieved-resultant bilinear/large-sieve treatment.

Proof: [note](../notes/a04-rank-four-resultant-rectangle.md).  Exact integer
regression: [experiment](../experiments/a04_resultant_rank4_rectangle.py).
