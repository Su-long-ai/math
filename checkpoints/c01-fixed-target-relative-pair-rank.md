# C01 checkpoint — fixed-target relative two-port state has exactly one q-local freedom, killed by one absolute center score

**Status: PROVED generic rank theorem / operator-typing reduction after C04 checkpoint 83. Scalar eighth remains OPEN at the characteristic-zero use of the exact carry / absolute shift.**

C04 checkpoint 83 fixes a genuine partner-side physical outer pair while a polynomial family of partner center-pairs remains. This removes the moving target variables from the terminal source-recovery problem.

Let
[
P_kappa(U)=U^3+kappa U.
]
Write two center states, after the fixed finite role refinement, as
[
x=(X,j_1,j_2),qquad y=(Y,ell_1,ell_2),
]
with source ports
[
c_1(x)=(X,X-j_1),quad c_2(x)=(X,X-j_2),
]
and similarly for (y). The fourth root of each center record is recovered with bounded degree from the already-fixed exact nonzero level.

Fix two physical target chords
[
d_1=(A,V),qquad d_2=(B,W).
]
For a source chord (c=(u,u-j)) and fixed target (d=(z,w)), retain the actual one-port label
[
F_c(d)=(zeta(c,d),	heta(c,d))
in mathbf G_a	imesmathbf G_m,
]
where (zeta) is the genuine level-weighted B04 voltage and (	heta) is the actual B09 quotient phase.

Put
[
C(x)=P_kappa(X-j_1)+P_kappa(X-j_2).
]
Define the relative fixed-target pair map
[
Psi(x,y)=
left(
C(y)-C(x),
zeta(c_1(y),d_1)-zeta(c_1(x),d_1),
rac{	heta(c_1(y),d_1)}{	heta(c_1(x),d_1)},
zeta(c_2(y),d_2)-zeta(c_2(x),d_2),
rac{	heta(c_2(y),d_2)}{	heta(c_2(x),d_2)}
ight).
	ag{1}
]

Then for every fixed rational (kappa),
[
oxed{operatorname{rank} dPsi=5}
	ag{2}
]
on a Zariski-open set of center/target data.

More strongly, the augmented map
[
widetildePsi(x,y)=igl(C(x),Psi(x,y)igr)
	ag{3}
]
has generic rank six:
[
oxed{operatorname{rank} dwidetildePsi=6.}
	ag{4}
]

Consequently:

1. fixing the native difference and both physical one-port relative labels leaves generically a one-dimensional q-local family;
2. adding just one absolute native center score (C(x)) makes the center pair generically finite;
3. C04's relative-template no-go remains dimensionally sharp even after both target outer records are frozen;
4. the terminal problem is therefore exactly one absolute scalar, not another relative template.

---

## 1. Exact one-port functions

For
[
c=(u,u-j),qquad d=(z,w),qquad r=z-w,
]
write
[
G(c)=P_kappa(u)-P_kappa(u-j),
qquad
Q_kappa(a,b)=a^2+ab+b^2+kappa.
]
Use the integrated formulas
[
zeta(c,d)=igl(G(c)-G(d)igr)rac{r}{j-r},
	ag{5}
]
[
lambda(c,d)=rac{Q_kappa(z,w)}{Q_kappa(u,u-j)}-rac rj,
	ag{6}
]
[
mu(c,d)=rac{Q_kappa(w,u-j)}{Q_kappa(z,u)}-rac{w-u+j}{z-u},
	ag{7}
]
[
	heta(c,d)=lambda(c,d)/mu(c,d).
	ag{8}
]
Every coordinate in (1)--(3) is therefore bounded-degree rational in the six center variables and fixed target data. Reversing a port only negates an additive coordinate or inverts a multiplicative one, so it does not change generic rank.

---

## 2. It is enough to prove one augmented six-by-six determinant is nonzero

The target of (Psi) has dimension five, so (operatorname{rank}dPsile5).

If the augmented map (3) has rank six, deleting its first output row lowers rank by at most one. Hence at every full-rank point of (widetildePsi),
[
operatorname{rank}dPsi=5.
]

Thus it is enough to prove
[
mathfrak D=
det
rac{partial(C(x),Psi)}
{partial(X,j_1,j_2,Y,ell_1,ell_2)}
	ag{9}
]
is not identically zero for any fixed rational (kappa).

---

## 3. Two exact witnesses cover every rational cubic

The exact symbolic regression
[
	exttt{experiments/c01_fixed_target_relative_pair_rank.py}
]
computes (9) over (mathbf Q(kappa)).

### Witness I

Take
[
d_1=(11,7),qquad d_2=(13,9),
]
[
x=(5,2,3),qquad y=(4,1,2).
]
Then
[
mathfrak D_1(kappa)=N_1(kappa)/D_1(kappa),
qquad
deg N_1=18,
]
with possible denominator roots
[
oxed{945, 366, 149, 57, -28, -37, -201, -259.}
	ag{10}
]

### Witness II

Take
[
d_1=(9,6),qquad d_2=(12,8),
]
[
x=(4,1,2),qquad y=(7,2,3).
]
Then
[
mathfrak D_2(kappa)=N_2(kappa)/D_2(kappa),
qquad
deg N_2=18,
]
with denominator-root set
[
oxed{548, 248, 30, 11, -93, -109, -133, -208.}
	ag{11}
]

Exact Euclidean division gives
[
oxed{gcd_{mathbf Q[T]}(N_1,N_2)=1.}
	ag{12}
]
The denominator-root sets are disjoint, and the opposite numerator is nonzero at every root in (10)--(11).

Hence for every rational (kappa_0), at least one displayed specialization is defined with (mathfrak D_i(kappa_0)
e0). Therefore (9) is not identically zero for any fixed rational depressed cubic. This proves (4), hence (2).

As usual, finite-field reduction removes only a fixed finite exceptional prime set, at no exponent cost.

---

## 4. Generic fibre consequences

After clearing denominators all equations have fixed bounded degree. On the full-rank open set,
[
oxed{
C(x), Psi(x,y)	ext{ fixed}
Longrightarrow
O_P(1)	ext{ center residue pairs }(x,y).
}
	ag{13}
]
Restoring fourth roots, exact-level provenance, roles and literal lifts costs only the existing (M^{o(1)}).

By contrast, fixing only (Psi) gives a six-dimensional source, five-dimensional target and generic rank five:
[
oxed{
Psi(x,y)	ext{ fixed}
Longrightarrow
	ext{one q-local algebraic curve generically.}
}
	ag{14}
]

Thus another purely q-local relative-label theorem cannot make the fixed-target pair finite.

---

## 5. Exact relation to CP83 and repeated (T_*)

On checkpoint 83's fixed partner-side outer pair, the two relative one-port labels are exactly the two group coordinates in (1), up to fixed orientation/inversion.

The fixed native shift gives
[
C(y)-C(x)=	au.
]

Checkpoint 79/83 may additionally fix a literal exact translation
[
T_*=S_{j'}-S_j,
]
one CRT wrap and one lift jump. But modulo the active q-prime,
[
oxed{T_*mod q=	au=C(y)-C(x).}
	ag{15}
]

Therefore (T_*) is **not** a sixth independent q-residue equation. It can close (14) only through its characteristic-zero / second-prime content.

---

## 6. The missing datum is one absolute scalar

Equation (13) shows that one absolute native score (C(x)) is sufficient. The terminal source-recovery problem is therefore:

[
oxed{	ext{control }C(x)	ext{ along the generic CP83 relative-state curve.}}
	ag{16}
]

Two legal routes remain.

### A. Absolute-shift recovery

Show that the partner-dependent absolute one-port shift (a_f), with the fixed anchor/target data, determines (C(x)) with bounded/subpower fibre. Then (13) closes the generic repeated-(T_*) star.

### B. Exact-carry transversality

Use
[
T_*,eta_*,d_*
]
and fixed p-row / exact-(h) arithmetic to show the curve (14) contains only (M^{o(1)}) literal integer centers, or else lifts to a bounded-degree characteristic-zero carrier. The latter is exactly the kind of object paid by the existing cross-prime rich-carrier theorem once the lift is genuine.

What is not legal is to count (T_*) as a new q-projector; (15) would duplicate the native additive coordinate.

---

## 7. Updated P0

After CP83 the q-local geometry is fully typed:
[
oxed{
	ext{relative fixed-target data}
Rightarrow
	ext{one generic algebraic curve};
}
]
[
oxed{
	ext{relative fixed-target data}
+	ext{one absolute center score}
Rightarrow
	ext{bounded fibre}.
}
]

The highest-value next calculation is therefore one-dimensional: restrict the literal exact-carry/lift equations or the absolute one-port shift (a_f) to the generic fibre (14). Nonconstancy gives finite intersection; identity gives the explicit symmetry/carrier family that must be classified.

No global `STATUS.md` / `HANDOFF.md` edit is made.
