# Secant squareclass cycle parity is not enough: rooted codegree controls wedges, not arbitrary balanced cycles

**Branch:** `research/incidence-closure-no-prime-menu`  
**Status:** exact projector identity + sharp abstract no-go for a tempting cycle splice. The unrestricted scalar eighth remains **OPEN**.

The rooted squareclass theorem gives the strong local bound
[
deg_Delta(E)le L=M^{o(1)}.
]
It is tempting to combine this immediately with a physical cycle theorem by showing that the product of the edge squareclasses around a closed word is trivial. That is not sufficient.

This note records both the exact physical formula for the squareclass and the combinatorial obstruction.

## 1. Exact projector-coordinate formula

For one true row (E), write
[
d_E=d(E),qquad ho_E={Q(E)over d(E)}
]
and for the three fixed projector labels put
[
x_i(E)=ho_E+lambda_i d_E.
	ag{1}
]

For two rows (E,F) with (d_E
e d_F), their exact moment secant is
[
s(E,F)={ho_E-ho_Fover d_E-d_F}.
]
Hence
[
oxed{
s(E,F)+lambda_i
=
{x_i(E)-x_i(F)over d_E-d_F}.
}
	ag{2}
]

Therefore the rational-Haar colour
[
Xi(E,F)
=
left[prod_{i=1}^3(s(E,F)+lambda_i)ight]
]
has the exact squareclass form
[
oxed{
Xi(E,F)
=
left[
{prod_{i=1}^3(x_i(E)-x_i(F))
 over d_E-d_F}
ight].
}
	ag{3}
]
The cube of (d_E-d_F) in the literal denominator has been reduced modulo rational squares.

Equivalently, clearing row denominators,
[
s+lambda_i
=
{N_i(E,F)over d_Ed_F(d_E-d_F)},
]
where
[
N_i
=
Q_Ed_F-Q_Fd_E
+lambda_i d_Ed_F(d_E-d_F)
]
is exactly the genuine synchronized-projector integer. Thus (3) keeps the original projector provenance.

## 2. Closed-cycle product

For a physical closed chain
[
C=(E_0,E_1,ldots,E_{m-1}),qquad E_m=E_0,
]
multiply (3):
[
prod_{j=0}^{m-1}Xi(E_j,E_{j+1})
=
left[
{displaystyle
 prod_{i=1}^3prod_j
 (x_i(E_j)-x_i(E_{j+1}))
 over
 displaystyleprod_j(d_{E_j}-d_{E_{j+1}})
}
ight].
	ag{4}
]

The vertex denominators (d_E) which occur in the cleared projector integers cancel pairwise modulo squares, so (4) is the correct cycle observable.

Special geometric configurations can certainly force (4) to be trivial. For example, if a four-cycle is an affine parallelogram simultaneously in (d) and in each (x_i), opposite edge differences pair and every numerator/denominator factor occurs twice.

But a conclusion only of the form
[
oxed{prod_{ein C}Xi(e)=1}
	ag{5}
]
does not exploit the rooted codegree theorem.

## 3. Sharp coloured-graph countermodel

Let (mathcal G) be any elementary 2-group, thought of as an abstract squareclass group. Take (U) vertices and choose distinct labels
[
g(v)inmathcal G.
]
Colour every unordered pair by
[
oxed{
c(u,v)=g(u)g(v).
}
	ag{6}
]

Because the (g(v))'s are distinct, for a fixed vertex (u) and a fixed colour (Delta), equation
[
g(u)g(v)=Delta
]
has at most one solution (v). Thus the strongest possible rooted colour codegree holds:
[
deg_Delta(u)le1.
	ag{7}
]

Nevertheless, for **every** closed cycle
[
v_0v_1cdots v_{m-1}v_0,
]
[
prod_j c(v_j,v_{j+1})
=
prod_j g(v_j)^2
=
1.
	ag{8}
]
In particular every one of the (asymp U^4) ordered four-cycles in the complete graph is squareclass-balanced.

So
[
oxed{
	ext{rooted colour codegree }1
quad+quad
	ext{cycle colour product }1
}
]
is compatible with a maximal cycle population.

This is a logical interface countermodel, not a claim that arbitrary colours (6) are realizable as the physical secant map (3).

## 4. What the rooted squareclass theorem actually pays

The codegree theorem pays a **repeated colour at one physical root**:
[
Xi(E,F_1)=Xi(E,F_2).
	ag{9}
]
Such wedges have total count (L|G|).

It also pays stronger configurations that deterministically imply (9), or a bounded list of possible equalities of that type.

It does **not**, by itself, pay:
- a four-cycle with only the parity relation (5);
- a tensor-square term where four unrelated edge colours multiply to one;
- or an alternating cycle-Haar identity unless that identity can be reorganized into rooted colour collisions.

Therefore the new spectral reversal identity for B09 cycle holonomy and the secant squareclass Haar contraction cannot be identified merely because both are quadratic-Haar / collision-looking quantities. Their edge observables are different, and parity closure alone is too weak.

## 5. Strong enough cycle suppliers

A cycle-based incidence splice becomes legal if it yields one of the following stronger statements on a fixed-power positive subfamily:

1. opposite or adjacent edges at a **shared physical row** have the same exact secant squareclass;
2. one edge squareclass is a bounded-valued function of another edge squareclass and the common row, with (M^{o(1)}) fibres;
3. the physical cycle lies on a bounded-degree characteristic-zero carrier which independently pays the remaining colour freedom;
4. a same-prime finite-field constraint exactifies to one of the rooted equalities above.

A bare condition that the product of four colours is a square is not enough.

## 6. Consequence

The exact squareclass identity (3) gives a useful target for the (4	imes3) incidence-root grid: one should search for a grid determinant/resultant which identifies two of the three-shift difference products **at a common row**, not merely a closed-cycle parity relation.

This keeps the incidence program aligned with the proven (M^{o(1)}) rooted fibre and avoids confusing a global Haar energy with a positive rooted collision count.

**Main scalar eighth estimate remains OPEN.**
