# Main integrator — split the three-switch / six-curl critical carrier into tangent-Ceva and a 3x3 switch-coordinate Jacobian

**Status: PROVED local Jacobian factorization and nontriviality of the new 3x3 factor. The private C4 count and scalar eighth remain OPEN.**

This checkpoint combines two current results:

1. the fixed-position coupled-curl recovery theorem, whose critical determinant has now been explicitly factored as the physical tangent-Ceva relation in
   `notes/integrator-k4-coupled-curl-ceva-critical.md`;
2. the A1 theorem
   `notes/c4-l2-three-switched-levels-six-curls-generic-recovery.md`,
   which replaces the three physical score positions by the three actual
   switched levels ((t_0,t_1,t_2)).

The A1 critical determinant is not an unrelated new nine-dimensional
hypersurface.  Off the tangent-Ceva locus, it is exactly a **three-dimensional
coordinate-change determinant**.

Thus the switched critical branch splits into two geometrically distinct
pieces:

[
oxed{
	ext{tangent-Ceva criticality}
quad	ext{or}quad
	ext{switch-coordinate rank drop}.
}
]

The second piece is governed by one (3	imes3) Jacobian, not a new opaque
(9	imes9) determinant.

---

## 1. The physical six-edge variety

Use the six oriented (K_4) edge states
[
(J_{01},J_{02},J_{03},J_{12},J_{13},J_{23},
 Q_{01},Q_{02},Q_{03},Q_{12},Q_{13},Q_{23})
]
for
[
P_kappa(X)=X^3+kappa X.
]

For one edge,
[
d(J,Q)=rac{J^4+3Q^2+4kappa J^2}{4J}.
]

The three physical-gradient constraints are
[
g_1=d_{01}+d_{12}-d_{02},
qquad
g_2=d_{01}+d_{13}-d_{03},
qquad
g_3=d_{02}+d_{23}-d_{03}.
]

On (g_1=g_2=g_3=0), fix translation by
[
v_0=0,qquad
v_1=d_{01},quad
v_2=d_{02},quad
v_3=d_{03}.
]

Let
[
C=(C^J_0,C^J_1,C^J_2,C^Q_0,C^Q_1,C^Q_2)
]
be the six Hamiltonian curls used in A1.

---

## 2. Two competing coordinate maps

Define the twelve-output map
[
mathcal F
=
(g_1,g_2,g_3, v_1,v_2,v_3, C)
	ag{1}
]
and the A1 switched map
[
mathcal G
=
(g_1,g_2,g_3, t_0,t_1,t_2, C).
	ag{2}
]

Both are maps from the same twelve raw variables.

The fixed-position coupled-curl theorem says that, on the genuine nonzero
chord chart, the restriction
[
(v_1,v_2,v_3,C)
]
is locally invertible on the physical variety away from the coupled-curl
critical determinant.

By the explicit factorization already proved, that criticality is exactly
the physical tangent-Ceva relation, together with the already-deleted
projective denominator charts.

Hence on the open set
[
det Dmathcal F
e0
]
the variables
[
(g_1,g_2,g_3, v_1,v_2,v_3, C)
]
are legitimate local coordinates.

---

## 3. Chain-rule factorization

On that open set define
[
mathcal H
=
mathcal Gcirc mathcal F^{-1}.
]

Because (mathcal F) and (mathcal G) have the **same**
[
(g_1,g_2,g_3)
]
coordinates and the same six curl coordinates, (mathcal H) has block form
[
mathcal H(g,v,C)
=
igl(
g, T(g,v,C), C
igr),
]
where
[
T=(t_0,t_1,t_2).
]

Therefore its Jacobian is block triangular and
[
oxed{
det Dmathcal H
=
det
left(
rac{partial(t_0,t_1,t_2)}
     {partial(v_1,v_2,v_3)}
ight)_{g,C}.
}
	ag{3}
]

Put
[
oxed{
mathfrak S_kappa
:=
det
left(
rac{partial(t_0,t_1,t_2)}
     {partial(v_1,v_2,v_3)}
ight)_{g,C}.
}
	ag{4}
]

The chain rule gives the exact local identity
[
oxed{
det Dmathcal G
=
mathfrak S_kappa,
det Dmathcal F.
}
	ag{5}
]

Thus, after clearing the fixed (J_e)-denominators,

[
oxed{
{det Dmathcal G=0}
subseteq
{	ext{tangent-Ceva}}
cup
{mathfrak S_kappa=0}
}
	ag{6}
]
on the physical chart, and away from tangent-Ceva the two conditions are
equivalent:
[
det Dmathcal G=0
iff
mathfrak S_kappa=0.
	ag{7}
]

This is an ordinary coordinate-change statement; no new counting hypothesis
is used.

---

## 4. Why the first factor is exactly the tangent-Ceva carrier

The previous integrator checkpoint proves that the fixed-position
coupled-curl Jacobian is singular exactly when
[
D_{02,12}D_{01,13}D_{03,23}
=
D_{01,12}D_{03,13}D_{02,23},
	ag{8}
]
where
[
D_{e,f}
=
(kappa-3x_ey_e)(x_f+y_f)
-
(x_e+y_e)(kappa-3x_fy_f).
]

On the affine tangent chart
[
ho_e=rac{x_e+y_e}{kappa-3x_ey_e},
]
this is the six-slope Ceva equation
[
(ho_{12}-ho_{02})
(ho_{13}-ho_{01})
(ho_{23}-ho_{03})
=
(ho_{12}-ho_{01})
(ho_{13}-ho_{03})
(ho_{23}-ho_{02}).
	ag{9}
]

So (6) is a genuine geometric split, not merely the formal statement that
one determinant factors through another unknown determinant.

---

## 5. The new 3x3 factor is not identically zero

The regression
`experiments/integrator_k4_switch_ceva_split.py`
computes the exact twelve-variable Jacobians of (1)--(2) at the two genuine
A1 rank witnesses.

### Pure cube witness

For (kappa=0), with the genuine hollow edge pairs
[
(39,32),(29,2),(30,8),(3,13),(1,4),(27,26),
]
one gets
[
det Dmathcal F
=
-131292933458184,
]
while A1's switched determinant is
[
det Dmathcal G
=
rac{168473651556684843}{385}.
]

Hence
[
oxed{
mathfrak S_0
=
-rac{12163284351793}{3649395666840}

e0.
}
	ag{10}
]

### Nonzero depressed coefficient witness

For (kappa=1), with the twelve-distinct-root edge pairs
[
(2,-8),(-11,-20),(-27,-23),(-31,-33),(-3,20),(-24,7),
]
one gets
[
det Dmathcal F
=
-254602357939440,
]
and
[
det Dmathcal G
=
rac{21493028849247304272}{3565}.
]

Thus
[
oxed{
mathfrak S_1
=
-rac{7107483085068553}{300151258615775}

e0.
}
	ag{11}
]

So the switch-coordinate rank drop is itself a proper algebraic condition,
not an identity forced by the three-switch geometry.

---

## 6. What this changes in A1's residual

A1 currently leaves one bounded-degree critical carrier
[
mathfrak D_kappa^{m sw}=0
]
for the nine physical coordinates
[
(t_0,t_1,t_2,C^J_0,C^J_1,C^J_2,C^Q_0,C^Q_1,C^Q_2).
]

That carrier can now be split before any further counting:

### Branch A — tangent-Ceva

The six physical raw-moment tangent directions satisfy (8)/(9).

This branch already has the explicit rooted slope-collision / six-slope
multiplicative formulation from the Ceva checkpoint.

### Branch B — switch-coordinate critical

The fixed-position/curl coordinates remain locally valid, but
[
oxed{mathfrak S_kappa=0.}
]

This is only a (3	imes3) rank drop for the map
[
(v_1,v_2,v_3)
longmapsto
(t_0,t_1,t_2)
]
**holding the six true curl coordinates fixed**.

Thus the remaining non-Ceva critical problem is three-dimensional.  There is
no reason to restart a nine-variable generic Jacobian calculation.

---

## 7. Highest-value successor

The next exact algebraic task is to classify
[
mathfrak S_kappa=0.
]

Two useful outcomes would suffice:

1. factor (mathfrak S_kappa) into vertex-local / opposite-edge
   slope relations already controlled by the six rooted books;
2. prove that a power-large physical family on
   (mathfrak S_kappa=0) forces a short menu or bounded-degree
   characteristic-zero carrier in the three actual switch levels.

Because the six joint curls have already acquired the (M^{o(1)}n^4)
per-cell VMVT bound on A1, the switch-critical factor should be studied **after**
that broad-curl pruning.

---

## 8. Scope

This checkpoint does not claim that the switched critical determinant equals
the tangent-Ceva determinant.

It proves the correct statement:

[
oxed{
	ext{switched critical}
=
	ext{tangent-Ceva critical}
 cup	ext{new 3x3 switch-coordinate critical}
}
]
locally on the live physical chart.

The second branch is proper by (10)--(11).

**Main scalar theorem remains OPEN.**
