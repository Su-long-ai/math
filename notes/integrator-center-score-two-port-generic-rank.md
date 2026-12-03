# Integrator checkpoint — native score + genuine two-port half-label generically determine the center

**Status: PROVED generic rank-three center theorem. Scalar eighth remains OPEN on the bounded-degree rank-drop locus / global aggregation.**

The current complete-book obstruction has an important extra physical coordinate which was not used in the two-label center-dimension no-go.

Fix one genuine two-port role and two physical target chords
[
d_1=(A,V),qquad d_2=(B,W).
]
Write the center source ports in midpoint-free gap coordinates
[
c_1=(X,X-j_1),qquad c_2=(X,X-j_2).
]
The fourth center root is recovered, up to bounded degree, from the already fixed exact nonzero record level.

For the depressed cubic
[
P_kappa(U)=U^3+kappa U,
]
retain the center's genuine native pair-score residue
[
oxed{
C=P_kappa(X-j_1)+P_kappa(X-j_2).
}
	ag{1}
]
On a fixed exact level this is the same alternate score residue as
(P_kappa(X)+P_kappa(X_2)).

Let
[
Z=-zeta(c_1,d_1)+zeta(c_2,d_2)
	ag{2}
]
be the genuine two-port multi-level graph voltage, and
[
Q=	heta(c_2,d_2)	heta(c_1,d_1)^{-1}
	ag{3}
]
the actual B09 quotient half-label.

Then the rational map
[
oxed{
Phi_{d_1,d_2}:(X,j_1,j_2)longmapsto(C,Z,Q)
}
	ag{4}
]
has generic rank three for generic target-chord data. More strongly, for every fixed rational (kappa), the universal Jacobian of (4) is not the zero rational function in the center and target variables.

Therefore, away from one explicit bounded-degree Jacobian critical hypersurface and the standard denominator/zero-phase charts,
[
oxed{
d_1,d_2, C, Z, Q 	ext{fixed}
Longrightarrow
O_P(1)
	ext{ center residue triples }(X,j_1,j_2).
}
	ag{5}
]
Restoring the fourth center root and fixed role/provenance costs only (M^{o(1)}).

This repairs the algebraic-dimension obstruction recorded in
`c01-joint-pair-state-terminal-exponent-and-center-fibre-no-go.md`:
((Z,Q)) alone is a 3-to-2 map and has generic curve fibres, but
((C,Z,Q)) is generically finite.

Crucially, (C) is not a synthetic third projector. On the synchronized CRT heavy book it is exactly the varying q-column/native score coordinate. Once the outer record is fixed, fixing its native additive difference (	au) fixes (C), so this third coordinate is already visible to the legitimate native additive character (gamma).

---

## 1. Exact functions

For a source chord (c=(x,y)) and target chord (d=(z,w)), put
[
j=x-y,qquad r=z-w,
]
[
G(c)=P_kappa(x)-P_kappa(y),
]
and use the literal graph-voltage edge function
[
zeta(c,d)
=
igl(G(c)-G(d)igr)rac{r}{j-r}.
	ag{6}
]

Write the cubic divided difference
[
Q_kappa(a,b)=a^2+ab+b^2+kappa.
]
The actual B09 quotient phase is
[
	heta(c,d)=lambda(c,d)/mu(c,d),
	ag{7}
]
with
[
lambda(c,d)
=
rac{Q_kappa(z,w)}{Q_kappa(x,y)}
-rac{r}{j},
	ag{8}
]
[
mu(c,d)
=
rac{Q_kappa(w,y)}{Q_kappa(z,x)}
-rac{w-y}{z-x}.
	ag{9}
]

Equations (1)--(3) are therefore bounded-degree rational functions of
[
(X,j_1,j_2;A,V,B,W;kappa).
]

Let
[
mathfrak J
=
det
rac{partial(C,Z,Q)}
{partial(X,j_1,j_2)}.
	ag{10}
]

It is enough to prove that (mathfrak J) is not identically zero for any fixed rational (kappa).

---

## 2. Two exact specializations certify nonvanishing for every rational cubic

Take the fixed target chords
[
d_1=(11,7),qquad d_2=(13,9).
	ag{11}
]

### Center specialization I

At
[
(X,j_1,j_2)=(5,2,3),
]
direct exact differentiation gives
[
mathfrak J_1
=
-rac{4N_1(kappa)}
{27(kappa-989)^2(kappa-149)^2(kappa+39)^2(kappa+201)^2},
	ag{12}
]
where
[
egin{aligned}
N_1(T)={}&
29560T^9-50346719T^8+12633320580T^7\
&+9949066027756T^6-795315782830916T^5\
&-397481275358932770T^4-4743993246467954148T^3\
&+1314053423807946322428T^2\
&+42089574617556817588524T\
&+301757013114342954394905.
end{aligned}
	ag{13}
]

### Center specialization II

At
[
(X,j_1,j_2)=(4,1,2),
]
one obtains
[
mathfrak J_2
=
rac{N_2(kappa)}
{147(kappa-366)^2(kappa-33)^2(kappa+28)^2(kappa+181)^2},
	ag{14}
]
with
[
egin{aligned}
N_2(T)={}&
-224879T^9+61794541T^8+28608876339T^7\
&-5444782906439T^6-1296097631757479T^5\
&+27025203972362391T^4+6981575097376183905T^3\
&+251600159887486171875T^2\
&+3759453238417388517762T\
&+23765354293598169414624.
end{aligned}
	ag{15}
]

Exact Euclidean division gives
[
oxed{gcd_{mathbf Q[T]}(N_1,N_2)=1.}
	ag{16}
]

The denominator root sets
[
{989,149,-39,-201},
qquad
{366,33,-28,-181}
	ag{17}
]
are disjoint.

At the first denominator set, (N_2) takes respectively
[
egin{array}{c|r}
989&-126820681912834765142277840143616\
149&-58663109419733530637888256\
-39&2443896335890680168960\
-201&-31123856454353236787705856
end{array}
	ag{18}
]
and at the second denominator set, (N_1) takes
[
egin{array}{c|r}
366&-39619675504123439354433461700\
33&-9848175031440640581304320\
-28&-126339754069299690869796\
-181&11915628654210743866060800.
end{array}
	ag{19}
]

Hence for every rational (kappa_0), at least one of the two displayed live rational specializations has
[
mathfrak J_i(kappa_0)
e0.
]
Therefore
[
oxed{
mathfrak J_kappa
otequiv0
}
	ag{20}
]
for every fixed rational depressed cubic.

For finite-field reduction, exclude the finite set of primes dividing the fixed resultants/evaluation integers and the usual denominator constants. This is a no-exponent prime refinement of the existing root-scale prime bank.

---

## 3. Generic finite fibre

On the open set
[
mathfrak J
e0,
]
the map (4) is locally finite. Clearing the fixed denominators gives three bounded-degree equations for the three center variables. Bézout therefore yields
[
oxed{
#{(X,j_1,j_2):(C,Z,Q)=(c_0,z_0,q_0)}
=O_P(1)
}
	ag{21}
]
on each generic branch.

The original exact center level recovers the fourth center root (X_2) from
[
P_kappa(X_2)
=
t-P_kappa(X)
+P_kappa(X-j_1)
+P_kappa(X-j_2),
	ag{22}
]
so it contributes at most three residue choices.

All fixed role, exact-lift, row, endpoint-disjoint and original-provenance data contribute only the existing (M^{o(1)}) factor.

---

## 4. Exact interface with the CRT heavy book

Fix an ordered outer pair ((s,u)) in one root-private synchronized book.

For each center (r), the deterministic C02 role switch chooses one of only four positive-negative target chords from (s) on port 1 and one of four from (u) on port 2.

Hence after a finite (16)-colour refinement of the center set, both target chords
[
d_1, d_2
]
are literally fixed while a constant fraction of the centers remain.

On this refined family:
- (C_r) is the genuine q-column/native score of the center;
- (Z_r,Q_r) are the genuine physical two-port half-labels against the fixed targets.

Thus the relevant center state is exactly (4).

Moreover, if one fixed outer record is retained, the existing native additive edge coordinate
[
	au=C_{m outer}-C_r
]
determines (C_r). Therefore retaining (C_r) does **not** create a new spectral variable: it is already the (gamma)-coordinate in the joint native transform.

This is the correctly typed third center-sensitive invariant requested by the previous center-dimension audit.

---

## 5. What remains

The theorem is generic, not yet a global center-energy bound.

A power-sized centre fibre can survive only by concentrating on one of:

1. the Jacobian rank-drop hypersurface
   [
   oxed{mathfrak J=0;}
   ]
2. a standard denominator / zero-phase / role-degenerate locus;
3. a target-chord pair in the proper algebraic exceptional set where the universal center Jacobian specializes identically to zero.

The standard denominator/zero-phase lanes already have separate ledgers.

The new P0 is therefore explicit:

> classify the physical heavy-book occupancy of the bounded-degree rank-drop locus (mathfrak J=0), with the fixed p-row pair and exact q-level retained.

If that locus is thin, (21) gives the missing aggregate center codegree using only already-legitimate ((	au,Z,Q)). If it is rich, the rich part is a concrete bounded-degree algebraic carrier candidate which should be tested against the cross-prime incidence theorem.

No claim is made that a modular rank-drop locus automatically lifts to an exact characteristic-zero carrier; that lifting/charging step is the remaining arithmetic interface.
