# C02 checkpoint — k=4 tetrahedral fibre splits into a graph plus an elliptic residual whose physical lift has genus at least 3

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED explicit classification of the entire (k=4) base quotient and a genus lower bound for its non-graph physical lift. Scalar eighth remains OPEN on higher-genus exact-lift carriers.

This strengthens `c02-k4-common-cover-full-lift-genus.md`.

For the pair-sum quotient map

[
A_Lambda(s)
=
s^2-2kappa+rac{2Lambda}{s},
]

choose (u) with (u^3=Lambda), put (s=ux), and normalize the target by

[
Z=rac{A+2kappa}{3u^2}.
]

Then every smooth row has the same normalized degree-three map

[
oxed{
F(x)=rac{x^3+2}{3x}.
}
	ag{1}
]

Its branch-value set is

[
oxed{
T={infty,1,omega,omega^2},
qquad omega^3=1, omega
e1.
}
	ag{2}
]

Hence a (k=4) branch-set alignment is not an arbitrary (operatorname{PGL}_2) phenomenon. After the row-dependent affine normalizations, it is one of the twelve tetrahedral automorphisms of (T).

Every one of those twelve target automorphisms lifts through (F). Consequently every (k=4) quotient fibre is isomorphic to the self-fibre

[
F(y)=F(x),
]

and this factors exactly as

[
oxed{
(y-x)igl(xy(x+y)-2igr)=0.
}
	ag{3}
]

Thus the (k=4) quotient has only two kinds of components:

1. the rational graph component (y=x), already treated in the previous checkpoint;
2. the universal residual cubic
   [
   oxed{
   D: xy(x+y)=2,
   }
   	ag{4}
   ]
   which is a smooth genus-one curve.

The new point is that the residual quotient elliptic curve does **not** produce a genus-one physical carrier. Pulling even one genuine pair-score quadratic cover to (D) already has genus at least (3).

Therefore the whole (k=4) residual physical lane lies safely in genus (ge3).

---

## 1. Normalized degree-three map

Write

[
Lambda=u^3,qquad s=ux.
]

Then

[
A_Lambda(ux)+2kappa
=
u^2left(x^2+rac2xight).
]

After dividing by (3u^2),

[
F(x)
=
rac13left(x^2+rac2xight)
=
rac{x^3+2}{3x}.
]

Differentiate:

[
F'(x)
=
rac{2(x^3-1)}{3x^2}.
]

Thus the three finite critical points are

[
xin{1,omega,omega^2},
]

and

[
F(zeta)=zeta^2
qquad(zeta^3=1).
]

Infinity is the fourth simple critical point and maps to infinity. Hence (2).

---

## 2. The full tetrahedral branch symmetry lifts through (F)

Define source Möbius maps

[
ho(x)=omega x,
qquad
sigma(x)=rac{x+2}{x-1}.
]

Direct substitution gives

[
oxed{
F(ho(x))
=
omega^2F(x),
}
	ag{5}
]

and

[
oxed{
F(sigma(x))
=
rac{F(x)+2}{F(x)-1}.
}
	ag{6}
]

The target maps

[
r(z)=omega^2z,
qquad
s(z)=rac{z+2}{z-1}
]

preserve the four-point set (T) and generate its full Möbius automorphism group

[
operatorname{Aut}_{operatorname{PGL}_2}(T)cong A_4,
qquad |operatorname{Aut}(T)|=12.
]

Equations (5)--(6) therefore lift the generators, hence every target tetrahedral symmetry (g) has a source lift (phi_g) satisfying

[
oxed{
F(phi_g(x))=g(F(x)).
}
	ag{7}
]

Now take any (k=4) relation between two normalized row covers. Conjugating the minus source by the corresponding (phi_g) reduces its base equation to

[
F(y)=F(x).
]

So it is enough to classify this one universal self-fibre.

---

## 3. Exact factorization of the self-fibre

Clear denominators in

[
F(y)=F(x):
]

[
x(y^3+2)=y(x^3+2).
]

Hence

[
x y^3-y x^3+2x-2y=0.
]

Factor:

[
oxed{
x(y^3+2)-y(x^3+2)
=
-(x-y)igl(x^2y+xy^2-2igr).
}
	ag{8}
]

Equivalently,

[
oxed{
F(y)=F(x)
iff
left[
y=x
ight]
quad	ext{or}quad
left[
xy(x+y)=2
ight].
}
	ag{9}
]

The second component (D) is a smooth plane cubic in characteristic (0), hence

[
oxed{g(D)=1.}
	ag{10}
]

This is the only non-graph quotient component in the (k=4) lane.

---

## 4. The (x)-projection of the residual elliptic curve

View

[
D:quad xy(x+y)=2
]

as a quadratic equation in (y):

[
x y^2+x^2y-2=0.
]

For (x
e0),

[
y^2+xy-rac2x=0.
]

Its discriminant is

[
Delta_x
=
x^2+rac8x
=
rac{x^3+8}{x}.
]

Therefore the degree-two map

[
pi_x:D	omathbf P^1_x
]

is branched exactly at

[
oxed{
B_D^x
=
{0}
cup
{x:x^3=-8}.
}
	ag{11}
]

There are four simple branch points.

The same statement holds symmetrically for the (y)-projection.

---

## 5. Physical pair-score branch set in the normalized coordinate

The actual smooth pair-score row has quartic model

[
Y^2
=
-3s^4-12kappa s^2+12Lambda s.
]

Set (s=ux), (u^3=Lambda), and

[
a=rac{kappa}{u^2}.
]

Ignoring a nonzero square constant over the algebraic closure,

[
Y^2
sim
xigl(x^3+4ax-4igr).
]

Hence the physical double cover

[
E_Lambda	omathbf P^1_x
]

is branched at

[
oxed{
B_{m phys}(a)
=
{0}
cup
{x:x^3+4ax-4=0}.
}
	ag{12}
]

Smoothness says these are four distinct points.

---

## 6. The two branch sets can overlap in at most two points

The point (x=0) belongs to both (11) and (12).

Let (x
e0) lie in the intersection. Then

[
x^3=-8
]

and

[
x^3+4ax-4=0.
]

Substitute the first equation into the second:

[
-8+4ax-4=0,
]

so

[
oxed{ax=3.}
	ag{13}
]

For fixed (a), equation (13) determines at most one (x). Therefore

[
oxed{
r_x
:=
|B_D^xcap B_{m phys}(a)|
le2.
}
	ag{14}
]

More precisely:

- generically (r_x=1);
- an extra common nonzero branch point exists iff
  [
  left(rac3aight)^3=-8,
  ]
  i.e.
  [
  oxed{
  a^3=-rac{27}{8},
  }
  	ag{15}
  ]
  in which case (r_x=2).

No choice of (a) makes the two four-point branch sets identical.

---

## 7. Pulling one physical row to the residual already gives genus at least 3

Form the normalized fibre product

[
C_x
=
D	imes_{mathbf P^1_x}E_Lambda.
]

It is a double cover of the elliptic curve (D).

A physical branch point (bin B_{m phys}(a)) behaves as follows under base change by (pi_x):

- if (b
otin B_D^x), there are two unramified points of (D) above (b), and both become branch points of (C_x	o D);
- if (bin B_D^x), the local multiplicity of (x-b) on (D) is (2), so the pulled-back squareclass has even valuation and creates no branch.

Thus the ramification divisor of

[
C_x	o D
]

has degree

[
oxed{
R_x
=
2(4-r_x).
}
	ag{16}
]

Since (g(D)=1), Riemann--Hurwitz gives

[
2g(C_x)-2
=
R_x.
]

Therefore

[
oxed{
g(C_x)
=
1+rac{R_x}{2}
=
5-r_x.
}
	ag{17}
]

Using (r_xle2),

[
oxed{
g(C_x)ge3.
}
	ag{18}
]

In fact:

- generic (a): (g(C_x)=4);
- exceptional (a^3=-27/8): (g(C_x)=3).

This holds also for the pure cubic (a=0), where (r_x=1) and (g(C_x)=4).

---

## 8. Consequence for the full physical residual carrier

Any full physical native-Mellin carrier above the residual quotient (D) also maps nontrivially to (C_x).

A further finite cover of a genus-(ge3) curve cannot have smaller genus: if

[
C	o C_x
]

has degree (dge1), then

[
2g(C)-2
=
digl(2g(C_x)-2igr)+R
ge
digl(2g(C_x)-2igr)>0.
]

Hence

[
oxed{
g(C)ge3.
}
	ag{19}
]

So the (k=4) residual quotient cannot hide a genus-one or genus-two physical carrier at all.

---

## 9. Complete (k=4) picture

After the tetrahedral normalization, the entire (k=4) base quotient is:

### Graph component

[
y=x.
]

Its full physical lift was treated in
`c02-k4-common-cover-full-lift-genus.md`:

- distinct physical quadratic extensions (Rightarrow gge2);
- coincident extensions (Rightarrow) genus-one row-isomorphism component, already paid.

### Residual component

[
xy(x+y)=2.
]

The present checkpoint proves:

[
oxed{
	ext{every full physical lift above it has genus }ge3.
}
]

Therefore the only genus-one possibility anywhere in the (k=4) lane is the already-paid graph/isomorphism case.

Combined with the connected (kle3) theorem, the explicit quotient classification is now:

[
oxed{
egin{array}{c|c}
	ext{quotient lane} & 	ext{unpaid full physical genus}\
hline
k=0 & ge9\
k=1 & ge7\
k=2 & ge5\
k=3 & ge3\
k=4	ext{ graph} & ge2\
k=4	ext{ residual} & ge3
end{array}
}
]

with genus-one graph components removed to the existing paid row-isomorphism ledger.

The next unresolved step is genuinely arithmetic: obtain a power saving for these explicit genus-(ge2) exact-(H) families, or prove that power richness forces repetition of one characteristic-zero carrier so the existing cross-prime rich-carrier theorem applies.

No global `STATUS.md` / `HANDOFF.md` edit is made.
