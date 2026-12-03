# C02 checkpoint — the explicit port-alignment branch also has bounded source-pair degree

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED completion of the two-port joint label-curve exceptional analysis.

Together with

- `c02-label-curve-birationality-no-exception.md`, and
- `c02-pole-cancelled-two-port-source-codegree.md`,

this checkpoint removes the last positive-dimensional branch in main's
two-port voltage/quotient-phase label-curve theorem.

On the live nonconstant-phase chart:

[
oxed{
	ext{fixed center/boundaries and fixed }(Z,Q)
Longrightarrow
M^{o(1)}	ext{ two-port walk fibre}
}
]

with no remaining generic algebraic exception.

The only omitted lanes are the already-separated zero/constant-phase and
denominator degeneracies.

---

## 1. Start from main's explicit alignment

Assume both port voltages have their generic pole divisors
[
mathcal R_1mathcal R_2
e0.
]

A positive-dimensional fixed-((Z,Q)) fibre induces a Möbius
reparametrization
[
phi(v)=Av+B.
]

For the physical two-port orientation,
[
s=1.
]

The retained primes satisfy
[
pequiv11pmod{12},
]
so the cube map is bijective and the cubic leading term gives
[
A=1.
]

Matching the finite voltage poles gives
[
B
=
(a_2-j_2)-(a_1-j_1).
	ag{1}
]

Main's quadratic-coefficient comparison is exactly
[
oxed{
3(a_1-a_2)=4(j_1-j_2).
}
	ag{2}
]

Consequently
[
oxed{
B=rac{j_2-j_1}{3}.
}
	ag{3}
]

---

## 2. The next voltage coefficient collapses the distinct-gap alignment

Write the polynomial part of one voltage as
[
zeta_i(v)
=
-v^3+j_iv^2
+
(a_ij_i-j_i^2-kappa)v
+C_i
-
rac{j_imathcal R_i}{v-a_i+j_i}.
	ag{4}
]

The equality
[
zeta_2(v+B)=H+zeta_1(v)
]
requires equality of the linear coefficients.

Using (2)--(3), that equality reduces exactly to
[
oxed{
(j_1-j_2)
igl(3a_1-2j_1+2j_2igr)=0.
}
	ag{5}
]

### Distinct source gaps

If
[
j_1
e j_2,
]
then (5) gives
[
oxed{
j_1-j_2=rac32a_1.
}
	ag{6}
]

Insert this into (2):
[
oxed{
a_2=-a_1.
}
	ag{7}
]

Thus for one fixed first source/boundary port ((c_1,a_1)), the second
source gap and boundary are no longer free:
[
oxed{
j_2=j_1-rac32a_1,
qquad
a_2=-a_1.
}
	ag{8}
]

---

## 3. Pole-residue equality leaves at most two second source chords

Because (A=1), the finite simple pole residue is unchanged by the affine
reparametrization.

The pole residue of (4) is
[
-j_imathcal R_i.
]

Hence curve equality requires
[
oxed{
j_2mathcal R_2
=
j_1mathcal R_1.
}
	ag{9}
]

Use the exact factorization from the previous checkpoint:
[
mathcal R_i
=
3j_i(a_i-x_i)(a_i+y_i),
qquad
x_i=y_i+j_i.
	ag{10}
]

After (8), every parameter in the right side of (9) is fixed except the
second source coordinate (y_2).

The left side is
[
3j_2^2
(a_2-y_2-j_2)(a_2+y_2),
]
a genuine quadratic polynomial in (y_2) with leading coefficient
[
-3j_2^2
e0.
]

Therefore:
[
oxed{
	ext{for fixed }(c_1,a_1)
	ext{ there are at most two distinct-gap }c_2
}
	ag{11}
]
that can support the aligned common component.

The quotient-phase equation can only delete these candidates.

Restoring exact-(t) center provenance costs only (M^{o(1)}).

---

## 4. Equal-gap alignment forces equal boundary and equal score

Now suppose
[
j_1=j_2=j.
]

Equation (2) gives
[
a_1=a_2=a,
]
and (1) gives
[
B=0.
]

All polynomial coefficients in (4) already match except the additive
constant and the pole residue.

Residue equality gives
[
mathcal R_1=mathcal R_2.
]

For fixed (a,j), the definition of (mathcal R) differs between the two
sources only through the source score (g).  Hence
[
oxed{g_1=g_2.}
	ag{12}
]

For the depressed cubic, write the source midpoint as
[
m=y+rac j2.
]

Then
[
rac gj
=
rac{j^2}{4}+3m^2+kappa.
]

Thus (12) implies
[
m_2=pm m_1.
]

If
[
m_2=m_1,
]
the oriented source chords are identical and are excluded on the
distinct-source live branch.

The only possible distinct source is
[
m_2=-m_1,
]
equivalently
[
oxed{
c_2=(-y_1,-x_1).
}
	ag{13}
]

---

## 5. The reflected equal-gap source has nonconstant quotient-phase ratio

Keep
[
c_1=(x,y),qquad x=y+j,
]
and
[
c_2=(-y,-x),
]
with the common boundary (a).

Let
[
	heta_1(v),	heta_2(v)
]
be their physical B09 quotient phases.

A direct differentiation of
[
	heta_2(v)/	heta_1(v)
]
has numerator, up to a nonzero scalar, equal to
[
egin{aligned}
&(a+y)(j+2y)(x-a)
Q(a,y)Q(a,x)
,P_2(v),
end{aligned}
	ag{14}
]
where (P_2(v)) is a quadratic polynomial.

The live chart excludes:

- (a=-y): this is the pole-cancelled branch already paid;
- (a=x): source/boundary collision;
- (Q(a,y)=0) and (Q(a,x)=0): zero/denominator phase lanes.

If
[
j+2y=0,
]
then (x=-y), and (13) gives
[
c_2=c_1,
]
again excluded.

It remains only to show that (P_2) cannot vanish identically on the live
chart.

Write its coefficients as
[
P_2(v)=c_2v^2+c_1v+c_0.
]

Eliminating (kappa) gives the exact resultants
[
oxed{
operatorname{Res}_kappa(c_2,c_1)
=
-6j(a+y)(x-a),
}
	ag{15}
]
and
[
oxed{
operatorname{Res}_kappa(c_2,c_0)
=
-3j^2(a+y)(x-a).
}
	ag{16}
]

Since
[
j(a+y)(x-a)
e0
]
on the present branch, the three coefficients cannot vanish
simultaneously.

Therefore
[
oxed{
	heta_2(v)/	heta_1(v)
	ext{ is nonconstant.}
}
	ag{17}
]

So the reflected equal-gap source pair cannot support a
positive-dimensional fixed quotient-phase fibre.

This removes the last equal-gap alignment.

---

## 6. Completed exceptional classification

Combining the previous checkpoints:

### Non-birational single-port locus
Impossible on the nonconstant-phase live chart.

### Exactly one pole-cancelled port
Impossible common component.

### Two pole-cancelled ports
At most three distinct second source chords for one fixed first source.

### Generic-pole alignment, distinct gaps
At most two second source chords for one fixed first source/boundary port.

### Generic-pole alignment, equal gaps
Only identical source chord or reflected source; the former is excluded and
the latter has nonconstant quotient-phase ratio.

Hence:
[
oxed{
	ext{every live positive-dimensional two-port label-curve alignment
has bounded source-pair degree.}
}
	ag{18}
]

After the first-prime injective root core and fixed-(t) provenance are
restored, the degree is (M^{o(1)}).

---

## 7. Global consequence for the C08 joint pair-state graph

For fixed two full centers and a prescribed physical joint word cell
[
(H,
u),
]
the C07 pair-state adjacency graph now has
[
oxed{
L_+,L_-le M^{o(1)}
}
	ag{19}
]
on the entire live nonconstant-phase carrier, not only a generic open
subset.

Therefore the preceding C02 estimate
[
mathcal E^{m gen}_{H,
u}
ll
M^{o(1)}B_t^2J_t^6
]
extends to the full live joint carrier:
[
oxed{
mathcal E^{m live}_{H,
u}
ll
M^{o(1)}B_t^2J_t^6.
}
	ag{20}
]

Only the already-separated zero/constant-phase/denominator lanes remain to
be added from their existing paid branches.

No abstract alignment or pole exceptional family remains.

---

## 8. Successor

The two-port arithmetic/codegree side of the genuine C08 joint collision is
now closed at
[
B_t^2J_t^6.
]

The remaining task is quantitative/global:

1. insert all already-paid zero/constant-phase lanes and verify they stay
   below (20) or the target;
2. compare (20) with C08's hard joint-collision lower;
3. if the power ledger still leaves a gap, the missing saving is no longer
   local two-port incidence.  It must come from an additional global
   selection/budget in (B_t,J_t,D_t), or from the same-frequency
   center-state operator beyond pair codegree.

Do not reopen voltage/phase fibre geometry.
