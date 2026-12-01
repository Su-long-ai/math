# A04: rank-four pair-resultant kernel and rectangle bilinear identity

Status: **PROVED (exact algebraic identity).**

This is the arithmetic structure attached to the root-pair rectangles from
`a04-label-graph-obstruction-and-root-pair-rectangles.md`.

## 1. Pair coordinates

For an ordered outer pair (U=(x,w)), write
[
s(U)=x+w,qquad p(U)=xw.
]
For an ordered inner pair (V=(y,z)), write
[
r(V)=y+z,qquad v(V)=yz.
]
The four-root resultant is
[
R(U,V)=(x-y)(x-z)(w-y)(w-z).
]

Equivalently, (R(U,V)) is the resultant of
[
X^2-sX+p
quadhbox{and}quad
X^2-rX+v.
]

A direct expansion gives
[
oxed{
R
=
p^2+v^2
+p(r^2-2v)
-psr
+s^2v
-svr.
}
	ag{1}
]

## 2. Rank-four kernel

Define
[
A(U)=(p,-ps,s^2,-s),
]
[
B(V)=(r^2-2v,r,v,vr).
]
Then (1) becomes
[
oxed{
R(U,V)=p(U)^2+v(V)^2+A(U)cdot B(V).
}
	ag{2}
]

Therefore, for every finite outer family (mathcal U) and inner family
(mathcal V), the matrix
[
K_{U,V}:=R(U,V)-p(U)^2-v(V)^2
]
has rank at most four over any field containing the coefficients.

This is not a heuristic low-rank approximation: it is an exact identity on
the actual four-root resultant.

## 3. Rectangle mixed difference

Take a root-pair rectangle
[
(U_0,V_0), (U_0,V_1), (U_1,V_0), (U_1,V_1)
]
and abbreviate (R_{ij}=R(U_i,V_j)).  The row-only and column-only terms in
(2) cancel, so
[
oxed{
R_{00}-R_{01}-R_{10}+R_{11}
=
igl(A(U_0)-A(U_1)igr)cdot
igl(B(V_0)-B(V_1)igr).
}
	ag{3}
]

Thus the resultant mixed finite difference is a four-dimensional bilinear
pairing of genuine pair increments.

There is also a two-by-two coefficient form.  Put
[
Delta s=s_0-s_1,quad
Delta p=p_0-p_1,quad
Delta r=r_0-r_1,quad
Delta v=v_0-v_1.
]
Then
[
oxed{
egin{aligned}
Delta_square R
={}&
Delta p,Delta r,(r_0+r_1-s_0)
-2Delta p,Delta v\
&-Delta s,Delta r,(p_1+v_1)
+Delta s,Delta v,(s_0+s_1-r_0).
end{aligned}}
	ag{4}
]
Equivalently,
[
Delta_square R
=
(Delta p,Delta s)
egin{pmatrix}
r_0+r_1-s_0 & -2\
-(p_1+v_1) & s_0+s_1-r_0
end{pmatrix}
inom{Delta r}{Delta v}.
	ag{5}
]

## 4. Why this is useful for A04

The previous A04 obstruction shows that an abstract broad
((t,h,q,R))-support graph need not contain any short cycle.  The actual
root-pair graph, however, contains a huge rectangle reservoir, and on every
such rectangle the resultant is governed by (3)--(5).

This gives a concrete arithmetic graph-inverse split.

### Nondegenerate branch

If
[
det
egin{pmatrix}
r_0+r_1-s_0 & -2\
-(p_1+v_1) & s_0+s_1-r_0
end{pmatrix}

e0,
]
then the rectangle resultant difference is a genuinely nondegenerate
bilinear expression in the two pair-coefficient increments.  Fixing three
pair vertices and one resultant mixed difference leaves a low-degree
constraint on the fourth pair.

This is the branch to compare against existing adaptive curve/divisor cuts.

### Degenerate branch

If the determinant vanishes, the four pair coefficients lie on the explicit
quadratic relation
[
(r_0+r_1-s_0)(s_0+s_1-r_0)=2(p_1+v_1).
	ag{6}
]
That is itself a bounded-degree algebraic surface in genuine pair
coordinates, so it is a sharply specified exceptional branch rather than an
unstructured failure.

No claim is made here that either branch is already paid by an existing
theorem.  The point is that the graph-theoretic rectangle has now been
converted to a rank-four / two-by-two arithmetic object suitable for the
next incidence step.

## 5. Relation to the scalar / defect labels

For a cubic (P), each edge also has
[
t(U,V)=S_P(U)-S_P(V),quad
h(U,V)=s(U)-r(V),
]
and the square label is likewise a row potential minus a column potential.
Hence every root-pair rectangle simultaneously satisfies
[
Delta_square t
=
Delta_square h
=
Delta_square q
=
0,
]
while its resultant mixed difference is given by the low-rank form above.

This is the exact colored-rectangle interface that A04 will use next.


## 6. Canonical symmetric integer form

The asymmetric two-by-two formula in (5) is useful for fixing three vertices,
but there is a cleaner rectangle-invariant version.  Put
[
S=s_0+s_1,qquad P=p_0+p_1,qquad
T=r_0+r_1,qquad V=v_0+v_1.
]
Then exact expansion of (3) gives
[
oxed{
2Delta_square R
=
(Delta p,Delta s)
egin{pmatrix}
2T-S & -4\
-(P+V) & 2S-T
end{pmatrix}
inom{Delta r}{Delta v}.
}
	ag{8}
]
Equivalently,
[
2Delta_square R
=
Delta p,Delta r(2T-S)
-4Delta p,Delta v
-Delta s,Delta r(P+V)
+Delta s,Delta v(2S-T).
	ag{9}
]

This matrix is unchanged when (0) and (1) are swapped simultaneously
inside the outer pair family or inside the inner pair family (the
corresponding difference vector merely changes sign).  It is therefore the
preferred intrinsic two-by-two form.

Its determinant is
[
oxed{
mathcal D
=
(2T-S)(2S-T)-4(P+V).
}
	ag{10}
]
Future nondegenerate/degenerate splitting should use (mathcal D), rather
than the oriented determinant following (5).  The older oriented formula
remains correct, but its determinant is coordinate-dependent and should not
be treated as an intrinsic geometric branch.
