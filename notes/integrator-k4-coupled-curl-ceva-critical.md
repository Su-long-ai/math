# Main integrator — the coupled K4 curl critical determinant is an exact Ceva relation of physical chord tangents

**Status: PROVED exact factorization / geometric classification of the coupled-curl critical carrier. The private `C4` count and unrestricted scalar eighth remain OPEN.**

This refines the current checkpoint
`main-integrator-coupled-k4-curl-recovery.md`.

That checkpoint writes the six physical edge equations
[
G_kappa(J_{ij},Q_{ij};d_{ij})
=
J_{ij}^4+3Q_{ij}^2+4kappa J_{ij}^2-4d_{ij}J_{ij}
=0
]
on the six oriented edges of (K_4), and observes that after the three
ordinary curls, three quadratic curls, and the four score positions are
fixed, the remaining six vertex-gradient variables have Jacobian rows
[
A_{ij}(delta a_j-delta a_i)
+
B_{ij}(delta b_j-delta b_i),
]
with
[
A_{ij}=partial_JG_kappa,
qquad
B_{ij}=partial_QG_kappa.
]

The previous argument only used one nonzero numerical specialization to show
that this (6	imes6) determinant is not the zero polynomial.

The determinant admits a closed form.  It is exactly the direction-network
rigidity determinant of a pinned (K_4), hence a Ceva-type relation among
six projective physical tangent directions.

This turns the remaining critical branch from an unspecified bounded-degree
hypersurface into one explicit multiplicative slope equation.

---

## 1. Abstract pinned K4 direction determinant

Orient the six edges increasingly:
[
01, 02, 03, 12, 13, 23.
]

For each edge (e), let
[
n_e=(A_e,B_e)
]
be an arbitrary two-dimensional row vector.  Pin vertex (0), and use the
column order
[
(a_1,a_2,a_3,b_1,b_2,b_3).
]

The row for (ij) is
[
A_{ij}(delta a_j-delta a_i)
+
B_{ij}(delta b_j-delta b_i).
]

Write
[
[e,f]
:=
det
egin{pmatrix}
A_e&B_e\
A_f&B_f
end{pmatrix}
=
A_eB_f-B_eA_f.
]

Then direct determinant expansion gives the exact identity
[
oxed{
det mathcal R_{K_4}
=
[02,12][01,13][03,23]
-
[01,12][03,13][02,23].
}
	ag{1}
]

No genericity is used in (1).

---

## 2. Direction-network proof and the Ceva meaning

Let
[
t_e=(-B_e,A_e)
]
be the quarter-turn of the normal (n_e).

A nonzero vector lies in the kernel of the pinned Jacobian iff there are
vertex motions
[
u_0=0,qquad u_i=(delta a_i,delta b_i)
]
such that
[
n_{ij}cdot(u_j-u_i)=0
]
on every edge.

When (n_{0i}
eq0), the three star equations force
[
u_i=lambda_i t_{0i},
qquad i=1,2,3.
]

The remaining three edge equations are
[
det(lambda_2t_{02}-lambda_1t_{01},t_{12})=0,
]
[
det(lambda_3t_{03}-lambda_1t_{01},t_{13})=0,
]
[
det(lambda_3t_{03}-lambda_2t_{02},t_{23})=0.
]

Thus ((lambda_1,lambda_2,lambda_3)) lies in the kernel of
[
egin{pmatrix}
-[01,12]&[02,12]&0\
-[01,13]&0&[03,13]\
0&-[02,23]&[03,23]
end{pmatrix}.
]

Its determinant is exactly the right side of (1).

Hence the curl-gradient critical locus is precisely the locus where the six
edge directions can be realized by a nontrivial pinned (K_4) direction
network.

This is the projective Ceva condition for the six directions.

---

## 3. Specialization to the physical cubic edge state

On an actual oriented chord ((x_e,y_e)), put
[
J_e=y_e-x_e,
qquad
Q_e=y_e^2-x_e^2,
qquad
S_e=x_e+y_e.
]

The current coupled-curl checkpoint already proves
[
A_e
=
4J_e(kappa-3x_ey_e),
qquad
B_e
=
6Q_e
=
6J_eS_e.
	ag{2}
]

Define
[
U_e:=kappa-3x_ey_e.
]

Then
[
n_e
=
J_e(4U_e,6S_e),
]
and therefore
[
oxed{
[e,f]
=
24J_eJ_f
igl(U_eS_f-S_eU_figr).
}
	ag{3}
]

Put
[
D_{e,f}
:=
U_eS_f-S_eU_f.
	ag{4}
]

Every one of the six edge factors (J_e) occurs exactly once in each
three-bracket product in (1).  Thus
[
oxed{
detmathcal R_{K_4}
=
24^3
left(prod_{ein E(K_4)}J_eight)
left(
D_{02,12}D_{01,13}D_{03,23}
-
D_{01,12}D_{03,13}D_{02,23}
ight).
}
	ag{5}
]

On the genuine chord locus
[
J_e
eq0
]
for all six edges, the whole coupled-curl rank-drop problem is therefore
equivalent to the single explicit equation
[
oxed{
D_{02,12}D_{01,13}D_{03,23}
=
D_{01,12}D_{03,13}D_{02,23}.
}
	ag{6}
]

The former unspecified critical polynomial can be replaced by (6).

---

## 4. Projective tangent slope

The point
[
(J_e,Q_e)
]
lies on the physical binary-score curve
[
G_kappa(J,Q;d_e)=0.
]

The vector
[
(A_e,B_e)
=
(partial_JG_kappa,partial_QG_kappa)
]
is its normal direction.  Hence the critical coordinate is genuinely a
tangent/normal direction of the true raw-moment curve, not an auxiliary code.

On the affine chart (U_e
eq0), define
[
oxed{
ho_e
:=
rac{S_e}{U_e}
=
rac{x_e+y_e}{kappa-3x_ey_e}.
}
	ag{7}
]

Then
[
D_{e,f}
=
U_eU_f(ho_f-ho_e).
	ag{8}
]

All (U_e)-factors also cancel between the two sides of (6).  On the chart
where the displayed denominators are nonzero, (6) becomes
[
oxed{
(ho_{12}-ho_{02})
(ho_{13}-ho_{01})
(ho_{23}-ho_{03})
=
(ho_{12}-ho_{01})
(ho_{13}-ho_{03})
(ho_{23}-ho_{02}).
}
	ag{9}
]

Equivalently,
[
oxed{
rac{ho_{12}-ho_{02}}{ho_{12}-ho_{01}}
cdot
rac{ho_{13}-ho_{01}}{ho_{13}-ho_{03}}
cdot
rac{ho_{23}-ho_{03}}{ho_{23}-ho_{02}}
=
1.
}
	ag{10}
]

This is the literal six-slope Ceva relation.

For projective use, (6) is preferable because it remains valid when one
(U_e) vanishes.

---

## 5. The zero-bracket lanes are vertex-local slope collisions

Every bracket occurring in (1) compares two edges meeting at one (K_4)
vertex:

[
[02,12], [01,12]
quad	ext{at vertex }2	ext{ or }1,
]
and analogously for the other four factors.

On the affine slope chart,
[
D_{e,f}=0
iff
ho_e=ho_f.
]

Thus every zero factor in the Ceva formula is an exact **two-edge
vertex-local tangent-slope collision**.

Moreover, a fixed value (ho) is itself a very concrete physical relation:
[
x+y
=
ho(kappa-3xy),
]
or
[
oxed{
3ho xy+x+y-hokappa=0.
}
	ag{11}
]

For fixed (x) and fixed (ho), equation (11) determines (y) uniquely
unless
[
3ho x+1=0,
]
in which case compatibility is one explicit exceptional scalar condition.

Hence a fixed rooted tangent slope has bounded fibre in the moving endpoint.
This makes the bracket-zero lanes suitable for the existing rooted-book /
bounded-degree carrier machinery; they should not be left inside the generic
six-dimensional determinant branch.

---

## 6. On the all-distinct-slope chart, five slopes determine the sixth

Suppose the six slope values relevant to (9) avoid the denominator
collisions.

Write
[
L
=
(ho_{12}-ho_{02})(ho_{13}-ho_{01}),
]
[
R
=
(ho_{12}-ho_{01})(ho_{13}-ho_{03}).
]

Then (9) is
[
L(ho_{23}-ho_{03})
=
R(ho_{23}-ho_{02}).
]

If
[
L
eq R,
]
the sixth slope is uniquely determined:
[
oxed{
ho_{23}
=
rac{Lho_{03}-Rho_{02}}{L-R}.
}
	ag{12}
]

If (L=R), the Ceva equation gives
[
L(ho_{03}-ho_{02})=0.
]
On the nonzero-bracket, pairwise-distinct chart this is impossible.

Therefore:

> **Generic five-slope decoder.**  
> On the all-distinct physical tangent-slope chart, any five of the six
> (K_4) edge slopes determine the sixth by a fixed fractional-linear
> formula.

This is not a five-root prefix supplier: the five slopes are atlas-level
post-target data.  It is a positive-counting decoder for the critical
(C_4) branch.

---

## 7. Exact numerical regression against the existing twelve-root witness

Use the existing witness
[
kappa=1,
qquad
(v_0,v_1,v_2,v_3)
=
(0,-530,-6678,7520)
]
and edge root pairs
[
egin{array}{c|c}
01&(2,-8)\
02&(-11,-20)\
03&(-27,-23)\
12&(-31,-33)\
13&(-3,20)\
23&(-24,7).
end{array}
]

The coupled-curl checkpoint gives
[
detmathcal R_{K_4}
=
133839530467113900441600.
]

Substituting the physical
[
A_e=4J_e(kappa-3x_ey_e),
qquad
B_e=6Q_e
]
into (1) gives exactly the same integer.

The regression
`experiments/integrator_k4_ceva_critical_factor.py`
checks:

1. the symbolic (6	imes6) determinant identity (1);
2. the physical factorization (5);
3. the existing twelve-distinct-root witness value;
4. the direction-network (3	imes3) determinant;
5. random exact numerical samples of the generic five-slope decoder (12).

---

## 8. What changes in the private-C4 frontier

The critical branch after generic coupled-curl recovery should no longer be
described as

[
	ext{an unspecified bounded-degree six-gradient rank-drop carrier}.
]

It is now exactly
[
oxed{
	ext{vertex-local slope collision}
quad	ext{or}quad
	ext{six-tangent Ceva relation}.
}
]

More explicitly, the next split is:

### A. Slope-collision lane

At least one relevant
[
D_{e,f}=0.
]

This is a two-edge relation at one physical (K_4) vertex and has the rooted
Möbius form (11).  It should be charged against the six broad rooted books /
existing bounded-degree rooted incidence machinery.

### B. Genuine Ceva lane

All relevant brackets are nonzero and
[
D_{02,12}D_{01,13}D_{03,23}
=
D_{01,12}D_{03,13}D_{02,23}.
]

This is a single multiplicative relation among six actual tangent directions.
Five slopes determine the sixth.

The highest-value next theorem is therefore a **weighted tangent-slope
energy / incidence bound on the six broad rooted books**, not another generic
Jacobian calculation.

The six-scalar high-(R) clique, the twelve genuine holes, all three switched
atlases and the original positive weights remain available.

---

## 9. Guardrails

This result does **not** prove:

- the private (C_4) target count;
- a short slope menu;
- a five-root prefix supplier;
- independence of the six slopes;
- that the Ceva lane is automatically sparse.

It does prove that the exceptional algebraic geometry is now explicit enough
to attack by pairwise slope collisions and one six-slope multiplicative
energy, rather than by an opaque determinant hypersurface.

**Main scalar theorem remains OPEN.**
