# No-go: a genuine hollow C4 does not force a secant-Haar rectangle identity

**Branch:** `research/global-secant-code-pricing`  
**Status:** exact physical counterexample on the standard twelve-root hollow
pure-cube fixture. The unrestricted scalar eighth remains OPEN.

The rational-Haar secant line now has a rooted (S_2) contraction, while a
useful fourth-moment / rectangle payment would require a product-squareclass
condition. The hollow (C_4) is the first natural genuine multi-record object
which could conceivably supply that missing relation.

It does not do so automatically.

## 1. Four true fixed-level transitions from the genuine hollow fixture

Use the standard pure-cube hollow state
[
P(x)=x^3,qquad t_0=15255,qquad p=113mid t_0,
]
with matching-0 source roots
[
(a_0,a_1,a_2,a_3)=(39,32,27,26)
]
and target physical chords
[
e_{02}=(29,2),quad
e_{03}=(30,8),quad
e_{12}=(3,13),quad
e_{13}=(1,4).
]
The matching-0 connector chords are
[
c_{02}=(39,27),quad
c_{03}=(39,26),quad
c_{12}=(32,27),quad
c_{13}=(32,26).
]
Each
[
E_{ij}=(c_{ij},e_{ij})
]
is a genuine physical transition with exact score increment (t_0).

For a transition from
[
c=(x,y),qquad d=(z,w),
]
put
[
j=x-y,quad S=x+y,qquad
k=z-w,quad T=z+w,
]
and use the exact moment dictionary
[
A=k-j,qquad B=kT-jS,qquad ho=B/A.
]
The four true moment points ((A,ho)) are
[
oxed{
E_{02}=(15,3),quad
E_{03}=(9,-1),quad
E_{12}=(-15,91/3),quad
E_{13}=(-9,121/3).
}
	ag{1}
]

No residue surrogate is used in (1).

## 2. First natural rectangle

Take
[
{E_{02},E_{03}}	imes{E_{12},E_{13}}.
]
The four exact moment secants are
[
-rac{41}{45},qquad
-rac{14}{9},qquad
-rac{47}{36},qquad
-rac{62}{27}.
	ag{2}
]

Choose the three distinct fixed shifts
[
Lambda=(0,1,2),
qquad
P_Lambda(s)=s(s+1)(s+2).
]
None of the four slopes in (2) is an excluded zero of (P_Lambda).

The rational-Haar (S_4) rectangle condition would require
[
prod_{i,j}
P_Lambda(s(E_i,F_j))
in mathbb Q^{	imes2}.
	ag{3}
]
Exact multiplication gives instead
[
oxed{
prod_{i,j}P_Lambda(s(E_i,F_j))
=
rac{63108556280}{7625597484987}.
}
	ag{4}
]
Its prime valuations include
[
v_2=3,quad v_5=1,quad v_{11}=1,quad
v_{31}=1,quad v_{41}=1,quad v_{47}=1,quad
v_3=-27,
]
so (4) is not a square in (mathbb Q^	imes).

Hence the corresponding product of the four exact squareclasses is
nontrivial.

## 3. All three bipartitions fail on the same physical state

There are three ways to split the four transitions into two anchors and two
targets.

For
[
{E_{02},E_{12}}	imes{E_{03},E_{13}}
]
the four secants are
[
rac23,quad-rac{14}{9},quad-rac{47}{36},quadrac53
]
and
[
oxed{
prod P_Lambda(s)
=
rac{1990450000}{387420489}

otinmathbb Q^{	imes2}.
}
	ag{5}
]

For
[
{E_{02},E_{13}}	imes{E_{03},E_{12}}
]
the four secants are
[
rac23,quad-rac{41}{45},quad-rac{62}{27},quadrac53
]
and
[
oxed{
prod P_Lambda(s)
=
rac{39284596736}{10460353203}

otinmathbb Q^{	imes2}.
}
	ag{6}
]

Thus no choice of the obvious (2+2) placement turns the genuine hollow
state into an automatic rational-Haar rectangle.

The exact regression is
`experiments/hollow-c4-secant-haar-s4-no-go.js`.

## 4. Structural consequence

The implication
[
oxed{
	ext{genuine hollow }C_4
Longrightarrow
prod_{m rectangle}Xi(s)=1
}
]
is false.

Therefore the already-proved rooted secant-Haar (S_2) contraction cannot
be upgraded to an (S_4) / fourth-Schatten statement merely by placing the
four fixed-(t_0) transitions of one hollow (C_4) into a rectangle.

This agrees with the abstract two-anchor dimension audit: a product
squareclass is one additional arithmetic condition, not a formal consequence
of sharing the twelve-root incidence grid.

The specialization (Lambda=(0,1,2)) also proves that there is no universal
rational-function square identity in the three shift parameters whose
specializations would make every hollow state satisfy (3).

## 5. What an actual positive Haar supplier must add

A successful (C_4)-based rational-Haar lower must impose one more genuine
physical selector beyond hollowness itself. Lawful candidates include

1. a B09 principal/nonprincipal relation at the same native prime;
2. an exact connector / Kummer restriction which cuts the two-anchor target
   to a curve;
3. a third-record resultant forcing the four secant squareclasses into one
   multiplicative relation;
4. a rooted squareclass collision constructed before the (C_4) completion.

Without such an extra selector, the positive hollow count and the
rational-Haar (S_4) upper live on different arithmetic subfamilies.

**Main scalar eighth remains OPEN.**
