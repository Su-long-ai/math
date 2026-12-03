# C08 checkpoint — four fixed exact-translation correspondence edges generically recover the partner center without an absolute score

**Status: PROVED fixed-edge extraction + exact generic-rank theorem. Scalar eighth remains OPEN only on the bounded-degree rank-drop / physical carrier branch and on the broad alternatives from C04 checkpoint 88.**

C04 checkpoint 88 reduces the narrow absolute-shift branch to a partner family

[
mathcal F,qquad |mathcal F|ge K^{delta-o(1)},
]

with fixed exact outer translations

[
U_*,V_*,
]

such that every partner (finmathcal F) has

[
|mathcal A_f(U_*)|,
|mathcal B_f(V_*)|
ge
K^{1-arepsilon-o(1)}.
]

Checkpoint 89 fixes one literal left edge and one literal right edge across a
polynomial partner subfamily and thereby makes the popular shift intrinsic.

The same double count can be pushed one finite step further.

Choose

[
0<arepsilon<delta/5.
]

Then one may fix **two literal left (U_*)-edges and two literal right
(V_*)-edges simultaneously** while retaining

[
oxed{
K^{delta-4arepsilon-o(1)}
}
	ag{1}
]

partner center-pairs.

On this family all eight outer records are literal fixed physical records.

The common shift (a_fin G_q) can then be eliminated.  The moving partner
center-pair (f=(x,y)) satisfies:

- one fixed exact center translation (T(f));
- one fixed left relative label between the two fixed left targets;
- one fixed right relative label between the two fixed right targets;
- one fixed complete base-word label between one left and one right target.

These shift-invariant fixed-target observables already determine the six
local center variables generically.

More precisely, for every fixed rational depressed cubic

[
P_kappa(X)=X^3+kappa X,
]

a six-scalar submap of the physical four-edge state has generic rank six.

Thus:

[
oxed{
T_*, 
L_2L_1^{-1},R_2R_1^{-1},L_1R_1
quadLongrightarrowquad
O_P(1)
	ext{ partner center residues}
}
	ag{2}
]

off one bounded-degree critical locus.

The full physical four-edge constraints are stronger than the six scalar
coordinates used in the rank calculation, so (2) applies directly to the
C04 fixed-four-edge branch.

No absolute center score (S(r)) is needed for generic source recovery.

---

## 1. Four-edge extraction

Let

[
E_{U_*}
=
{(s,s'): S(s')-S(s)=U_*}
]

and similarly (E_{V_*}).

Because the exact strip score map is injective, each fixed exact translation
is a directed matching:

[
|E_{U_*}|, |E_{V_*}|le K.
	ag{3}
]

For every (finmathcal F),

[
|mathcal A_f(U_*)|
ge K^{1-arepsilon-o(1)},
]

so the number of ordered pairs of distinct left edges chosen from
(mathcal A_f(U_*)) is

[
K^{2-2arepsilon-o(1)}.
]

The same holds on the right.

Count tuples

[
(f,e_{L,1},e_{L,2},e_{R,1},e_{R,2})
]

with two distinct left and two distinct right selected edges.

The total number is at least

[
K^{delta+4-4arepsilon-o(1)}.
	ag{4}
]

The total number of possible literal four-edge choices is at most

[
|E_{U_*}|^2|E_{V_*}|^2
le K^4.
	ag{5}
]

Therefore one literal quadruple

[
e_{L,1}^*,e_{L,2}^*,
e_{R,1}^*,e_{R,2}^*
]

occurs for at least

[
K^{delta-4arepsilon-o(1)}
]

partners.

Since (arepsilon<delta/5), this is a fixed-power family.

This uses no new projector and no algebraic assumption.

---

## 2. Eliminate the popular shift

Write the fixed left edges as

[
(s_1,s_1'),qquad (s_2,s_2')
]

and the fixed right edges as

[
(u_1,u_1'),qquad (u_2,u_2').
]

For every retained partner (f),

[
ell_{e_0}(s_i)ell_f(s_i')^{-1}=a_f
qquad(i=1,2),
	ag{6}
]

and

[
ho_{e_0}(u_j)ho_f(u_j')^{-1}=a_f^{-1}
qquad(j=1,2).
	ag{7}
]

Hence the shift cancels within each shore:

[
oxed{
ell_f(s_2')ell_f(s_1')^{-1}
=
ell_{e_0}(s_2)ell_{e_0}(s_1)^{-1},
}
	ag{8}
]

[
oxed{
ho_f(u_2')ho_f(u_1')^{-1}
=
ho_{e_0}(u_2)ho_{e_0}(u_1)^{-1}.
}
	ag{9}
]

It also cancels across one left/right base pair:

[
oxed{
ell_f(s_1')ho_f(u_1')
=
ell_{e_0}(s_1)ho_{e_0}(u_1).
}
	ag{10}
]

Thus the moving source sees four **fixed physical target records** and fixed
shift-invariant target data.

This is categorically different from C04 checkpoint 82: there the partner
targets (s'_{f,i},u'_{f,j}) were still allowed to move with (f), leaving
the four-dimensional ((c,b)) parameterization.  Here all four literal
target records have been frozen before algebraic elimination.

---

## 3. Six-scalar physical map

Use the standard local center coordinates

[
x=(X,j_1,j_2),qquad
y=(Y,ell_1,ell_2),
]

with source ports

[
c_1(x)=(X,X-j_1),qquad
c_2(x)=(X,X-j_2),
]

and similarly for (y).

The fourth root of each center is recovered with bounded degree from the
already-fixed exact nonzero level.

For a fixed target chord (d=(z,w)), define the genuine one-port relative
label of the center pair by

[
L_f(d)
=
left(
zeta(c_1(y),d)-zeta(c_1(x),d),
rac{	heta(c_1(y),d)}{	heta(c_1(x),d)}
ight),
	ag{11}
]

and analogously

[
R_f(d)
=
left(
zeta(c_2(y),d)-zeta(c_2(x),d),
rac{	heta(c_2(y),d)}{	heta(c_2(x),d)}
ight).
	ag{12}
]

These are exactly the C01/C04 one-port group coordinates up to harmless
orientation/inversion.

Write

[
L_i=(Z_{L_i},Q_{L_i}),
qquad
R_i=(Z_{R_i},Q_{R_i}).
]

A six-scalar submap of the fixed-four-edge physical state is

[
oxed{
Phi_4(x,y)
=
left(
T, 
Z_{L_2}-Z_{L_1},Q_{L_2}/Q_{L_1},Z_{R_2}-Z_{R_1},Q_{R_2}/Q_{R_1},Z_{L_1}+Z_{R_1}
ight).
}
	ag{13}
]

The full constraints (8)--(10) additionally fix

[
Q_{L_1}Q_{R_1},
]

which is not needed for the rank proof.

The exact center translation is

[
T
=
C(y)-C(x),
qquad
C(x)=P_kappa(X-j_1)+P_kappa(X-j_2).
	ag{14}
]

The physical formulas are

[
zeta(c,d)
=
igl(G(c)-G(d)igr)
rac{r}{j-r},
	ag{15}
]

[
	heta(c,d)
=
lambda(c,d)/mu(c,d),
	ag{16}
]

with the already-integrated B04/B09 definitions.

Hence every coordinate in (13) is bounded-degree rational in the six center
variables.

---

## 4. Exact generic-rank regression

The companion exact symbolic regression is

[
	exttt{experiments/c08_fixed_four_edge_partner_rank.py}.
]

It uses exact forward-mode automatic differentiation over
(mathbf Q(kappa)).

### Witness I

Take center point

[
(X,j_1,j_2,Y,ell_1,ell_2)
=
(5,2,3,4,1,2)
]

and fixed targets

[
d_{L,1}=(11,7),quad
d_{L,2}=(9,6),quad
d_{R,1}=(13,9),quad
d_{R,2}=(12,8).
]

The Jacobian determinant of (13) is

[
mathfrak D_1(kappa)=N_1(kappa)/D_1(kappa)
]

with

[
deg N_1=25,qquad deg D_1=24,
]

and denominator roots

[
{-237,-229,-181,-151,33,42,165,195,288,311,756,989}.
	ag{17}
]

### Witness II

Take

[
(X,j_1,j_2,Y,ell_1,ell_2)
=
(4,1,2,7,2,3)
]

and

[
d_{L,1}=(9,5),quad
d_{L,2}=(10,7),quad
d_{R,1}=(12,7),quad
d_{R,2}=(14,9).
]

Then

[
mathfrak D_2(kappa)=N_2(kappa)/D_2(kappa),
]

with

[
deg N_2=23,qquad deg D_2=22,
]

and denominator roots

[
{-277,-268,-193,-156,-67,7,54,111,168,183,222,392}.
	ag{18}
]

Exact Euclidean division gives

[
oxed{
gcd_{mathbf Q[T]}(N_1,N_2)=1.
}
	ag{19}
]

The two denominator-root sets are disjoint.

Moreover:

- (N_2) is nonzero at every root in (17);
- (N_1) is nonzero at every root in (18).

Therefore for every rational (kappa_0), at least one witness is defined
and has nonzero determinant.

Hence

[
oxed{
operatorname{rank}dPhi_4=6
}
	ag{20}
]

on a Zariski-open set for every fixed rational depressed cubic.

The regression also exact-checks representative values

[
kappa=0,pm1,pm2,3,5,7,11.
]

---

## 5. Generic fibre theorem

Clear all fixed denominators in (13).

On the rank-six open set, fixing the six scalar values in (13) gives a
zero-dimensional bounded-degree algebraic system in the six center
variables.

Thus Bézout gives

[
oxed{
#{(x,y):Phi_4(x,y)=Phi_0}
=
O_P(1)
}
	ag{21}
]

at residue level, outside one bounded-degree critical/denominator locus.

Restoring:

- the two fourth center roots;
- exact-level provenance;
- physical roles;
- literal lifts;

costs only the already-integrated (M^{o(1)}).

Therefore the fixed-four-edge CP88 branch has

[
oxed{
M^{o(1)}
}
]

physical partner center-pairs per generic fixed state.

---

## 6. Why this improves the CP89 frontier

Checkpoint 89 fixed only one left and one right literal edge.

That leaves exactly the five-scalar map already analyzed by C01:

[
T+	ext{one left relative label}
+	ext{one right relative label},
]

whose generic fibre is one-dimensional.

The missing absolute score was one way to supply a sixth scalar.

The present theorem supplies the sixth scalar **without an absolute score**:
fixing one additional literal edge on each shore provides two extra
shift-invariant group coordinates, and one scalar component already kills
the final generic tangent direction.

Thus the corrected hierarchy is:

[
oxed{
egin{array}{c}
1L+1R	ext{ fixed edges}
Rightarrow
	ext{generic curve fibre};\
2L+2R	ext{ fixed edges}
Rightarrow
	ext{generic finite fibre}.
end{array}
}
	ag{22}
]

This does not contradict C04 checkpoint 82, because the target outputs in
that no-go moved with (f); here all target records are literal fixed
physical records.

---

## 7. Remaining branch

The generic source-recovery problem on CP88 Branch C1 is therefore paid up to
one bounded-degree critical locus.

The remaining arithmetic task is now narrower:

1. classify physical occupancy of the rank-drop / denominator locus of
   (Phi_4);
2. if a fixed-power partner family concentrates there, extract the resulting
   bounded-degree characteristic-zero carrier;
3. apply the already-integrated terminal cross-prime / Bombieri--Pila
   payment once one exact one-dimensional carrier carries power-rich mass.

The broad CP88 alternatives remain separate:

- one-port broad exact-shift overlap;
- exact-score low doubling;
- broad two-port translation-pair menu.

No new Fourier variable or auxiliary projector is used.

No global `STATUS.md` or `HANDOFF.md` edit is made.
