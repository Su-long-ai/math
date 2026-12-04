# Fixed-level secant and literal B09 holonomy are generically algebraically independent

**Branch:** `research/incidence-closure-no-prime-menu`  
**Status:** exact differential-rank no-go for a direct one-variable secant/B09 intertwining. The unrestricted scalar eighth remains **OPEN**.

The rational-Haar secant line and the spectral B09 line now have compatible Hilbert-valued upper bounds. A tempting final shortcut would be to identify the B09 holonomy of a pair of transitions with a rational function of their exact moment secant. That would immediately transfer the secant squareclass contraction to the existing B09 lower.

This shortcut is false on the unrestricted physical fixed-level pair variety.

## 1. Physical transition and its moment point

For a chord
[
c=(x,y)
]
write
[
d(c)=P(x)-P(y),qquad P(X)=X^3
]
in the pure-cube chart.

A transition
[
E=(a,b),qquad
a=(x,y),quad b=(X,Y),
]
has exact cubic increment
[
D(E)=d(b)-d(a).
	ag{1}
]

Viewed as the genuine four-root row
[
(X,y;Y,x),
]
its first two signed raw moments are
[
m(E)=(X-Y)-(x-y),
	ag{2}
]
[
Q(E)=(X^2-Y^2)-(x^2-y^2),
	ag{3}
]
and its moment-plane ordinate is
[
ho(E)=Q(E)/m(E).
	ag{4}
]

For two transitions (E,F) on the same exact nonzero level (D), with
(m(E)
e m(F)), put
[
s(E,F)
=
{ho(E)-ho(F)over m(E)-m(F)}.
	ag{5}
]
This is exactly the rational secant used by the synchronized projector line.

## 2. Literal B09 holonomy

For two chord states (c=(x,y)), (d=(z,w)), use the clean B09 kernel
[
phi(c,d)=
rac{
ig((x-y)Q_2(z,w)-(z-w)Q_2(x,y)ig)
ig(P(z)-P(x)ig)}
{
(z-x)Q_2(w,y)-(w-y)Q_2(z,x)
},
	ag{6}
]
where
[
Q_2(u,v)=u^2+uv+v^2.
]

For
[
E=(a,b),qquad F=(c,e),
]
the literal gauge-free principal observable is
[
H(E,F)
=
{phi(a,b)phi(c,e)over
 phi(a,c)phi(b,e)}.
	ag{7}
]

## 3. Exact clean fixture

Take
[
E=ig((-8,-6),(5,8)ig),
]
[
F=ig((-7,-4),(-3,7)ig).
	ag{8}
]
All eight physical roots
[
-8,-6,5,8,-7,-4,-3,7
]
are distinct.

Both transitions have the same exact increment
[
oxed{D(E)=D(F)=-91.}
	ag{9}
]

Their row moments are
[
(m(E),Q(E),ho(E))
=
(-1,-67,67),
]
[
(m(F),Q(F),ho(F))
=
(-7,-73,73/7),
]
so
[
oxed{s(E,F)=66/7.}
	ag{10}
]

All four B09 factors are finite and nonzero; in particular
[
phi(a,b)=-{59241over5},
qquad
phi(c,e)=-{36972over103},
]
[
phi(a,c)=-{21801over131},
qquad
phi(b,e)={179208over1333}.
]
Hence
[
oxed{
H(E,F)=-{3720031over19570}.
}
	ag{11}
]

## 4. Two exact tangent directions preserving the common level

The fixed-(D) pair variety is cut out by
[
d(b)-d(a)=D,
qquad
d(e)-d(c)=D.
]

At the fixture, vary (x) in the first transition and compensate with (X):
[
dot x=1,qquad
dot X={x^2over X^2}={64over25},
	ag{12}
]
with (y,Y) fixed. Since (P'(r)=3r^2),
[
P'(X)dot X-P'(x)dot x=0,
]
so (12) is a genuine tangent preserving (D(E)).

Similarly on the second transition use
[
dot z=1,qquad
dot Z={z^2over Z^2}={49over9},
	ag{13}
]
with (w,W) fixed.

Call these tangent vectors (T_E,T_F).

Exact rational differentiation gives
[
T_Es={8437over1050},
qquad
T_Fs={7192over1323},
	ag{14}
]
and
[
T_EH
=
-{525071477010138758over199110154449375},
	ag{15}
]
[
T_FH
=
-{1124608086569997617over7875204828781680}.
	ag{16}
]

Therefore
[
oxed{
det
egin{pmatrix}
T_Es&T_Fs\
T_EH&T_FH
end{pmatrix}
=
{233682810525431412574339
over
17719210864758780000}

e0.
}
	ag{17}
]

The companion regression
`experiments/incidence-closure-secant-b09-rank.py`
computes (9)--(17) using exact rational forward differentiation.

## 5. Algebraic consequence

The fixed-(D) physical pair variety is smooth at the fixture in the two tangent directions above, and both observables are rational on the live chart.

Equation (17) proves that the rational map
[
(E,F)longmapsto(s(E,F),H(E,F))
	ag{18}
]
has differential rank two at a genuine clean point. Hence (s) and (H) are algebraically independent on the corresponding physical component.

In particular there is no generic rational identity
[
H=R(s)
	ag{19}
]
and no finite algebraic correspondence in which the literal B09 holonomy is determined by the exact secant alone.

Thus the two existing Hilbert contractions cannot be identified by a one-variable change of observable.

## 6. Scope of the no-go

This does **not** rule out a character-level intertwining on a stricter physical carrier.

In particular it does not exclude:
- a hollow (K_4) or (4	imes3) grid relation which cuts the rank-two map (18) to a curve;
- an exact resultant involving additional outer records;
- a same-prime principal condition which supplies a second equation;
- or a relation between B09 and the secant **squareclass** after extra arithmetic constraints.

What it rules out is the unrestricted shortcut
[
	ext{exact secant}
Longrightarrow
	ext{literal B09 holonomy}.
]

The remaining same-atom bridge must use genuinely more physical information than the two-row secant.

**Main scalar eighth estimate remains OPEN.**
