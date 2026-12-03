# C02 checkpoint — pole-cancelled two-port label curves have bounded source-pair alignment

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED cleanup of the pole-cancellation exceptional branch in the two-port joint label-curve theorem.

After
`c02-label-curve-birationality-no-exception.md`,
the only algebraic branches left by main's two-port voltage/phase curve
comparison were

1. pole cancellation (mathcal R(c,a)=0);
2. the explicit port-alignment branch.

This checkpoint shows that pole cancellation is already a bounded
source-pair relation.  It cannot support a generic high-codegree family.

---

## 1. Pole cancellation factors completely

Write the source chord as
[
c=(x,y),qquad j=x-y
e0,
]
so
[
x=y+j.
]

For the depressed cubic (P_kappa(X)=X^3+kappa X),
the source score is
[
g=P_kappa(x)-P_kappa(y).
]

Main's finite-pole coefficient is
[
mathcal R(c,a)
=
3a^2j-3aj^2-g+j^3+jkappa.
]

Substituting
[
g=(y+j)^3-y^3+kappa j
]
gives the exact factorization
[
oxed{
mathcal R(c,a)
=
3j(a-x)(a+y).
}
	ag{1}
]

The live crossed chart already excludes
[
a=x.
]

Therefore
[
oxed{
mathcal R(c,a)=0
quadLongrightarrowquad
a=-y
}
	ag{2}
]
over the residue field.

So a pole-cancelled source chord has only one live reflected boundary, not
an arbitrary quadratic boundary menu.

---

## 2. Exactly one pole-cancelled port cannot lie on a common label curve

If
[
mathcal R_1=0,qquad mathcal R_2
e0,
]
then

- (zeta_1) is a cubic polynomial with only the order-three pole at
  infinity;
- (zeta_2) has pole divisor
  [
  3[infty]+[a_2-j_2].
  ]

A positive-dimensional fixed-((Z,Q)) fibre would identify the two label
curves and hence, by the birationality theorem, induce a Möbius
reparametrization satisfying
[
zeta_2(phi(v))=H+szeta_1(v).
]

Möbius reparametrization preserves the pole divisor with multiplicity.
The right side has no finite pole, while the left side has one simple finite
pole.

Contradiction.

Thus
[
oxed{
mathcal R_1mathcal R_2=0, 
(mathcal R_1,mathcal R_2)
e(0,0)
Longrightarrow
	ext{no positive-dimensional joint-label fibre}.
}
	ag{3}
]

Only the double pole-cancelled branch remains.

---

## 3. Double cancellation makes each quotient phase Möbius

Assume
[
mathcal R_1=mathcal R_2=0.
]

By (2),
[
a_i=-y_i.
]

For one port, after deleting a nonzero constant depending only on the fixed
source/boundary data, the physical quotient phase becomes
[
oxed{

u_i(v)
sim
rac{
j_i v+j_i y_i+kappa+3y_i^2
}{
(j_i+2y_i)v+kappa-j_i y_i+y_i^2
}.
}
	ag{4}
]

Thus it is a genuine Möbius function on the nonconstant-phase live branch.

The voltage is a cubic polynomial
[
oxed{
zeta_i(v)
=
-v^3+j_i v^2
+
(-y_i j_i-j_i^2-kappa)v
+C_i.
}
	ag{5}
]

---

## 4. Physical orientation fixes the affine reparametrization

For the standard two-port orientation,
main has
[
s=1.
]

If a fixed-((Z,Q)) fibre were positive-dimensional, birationality gives an
affine automorphism
[
phi(v)=Av+B
]
with
[
zeta_2(phi(v))=H+zeta_1(v).
	ag{6}
]

Comparing cubic coefficients gives
[
A^3=1.
]

On the retained prime pool
[
pequiv11pmod{12},
]
hence (pequiv2pmod3), so the cube map is bijective and
[
oxed{A=1.}
	ag{7}
]

Comparing quadratic coefficients in (5) gives
[
oxed{
B=rac{j_2-j_1}{3}.
}
	ag{8}
]

Comparing linear coefficients gives the necessary source relation
[
oxed{
3y_2j_2+2j_2^2
=
3y_1j_1+2j_1^2.
}
	ag{9}
]

---

## 5. Phase-zero matching gives a second independent source equation

Because the physical multiplicative word relation has the same quotient
phase up to one fixed nonzero scaling, equality of the two Möbius label
curves forces their unique zeros to match under (phi).

From (4), the zero of (
u_i) is
[
r_i
=
-y_i-rac{kappa+3y_i^2}{j_i}.
	ag{10}
]

Using (8), zero matching is
[
r_2-B=r_1.
]

After clearing (3j_1j_2), this is
[
oxed{
j_1^2j_2-j_1j_2^2
+3j_1j_2(y_1-y_2)
-3j_1kappa-9j_1y_2^2
+3j_2kappa+9j_2y_1^2
=0.
}
	ag{11}
]

Any common-component source pair must satisfy both (9) and (11).

---

## 6. Fixed first source leaves only three distinct-gap second sources

Fix
[
(j_1,y_1).
]

Eliminate (y_2) between (9) and (11).  The exact resultant is
[
oxed{
-3(j_1-j_2),F_{j_1,y_1,kappa}(j_2),
}
	ag{12}
]
where
[
egin{aligned}
F(j_2)
={}&
4j_1^4
+4j_1^3j_2
+12j_1^3y_1
-2j_1^2j_2^2
+12j_1^2j_2y_1
+9j_1^2y_1^2\
&-3j_1j_2^3
+3j_1j_2^2y_1
+9j_1j_2y_1^2
+3j_2^2kappa
+9j_2^2y_1^2.
end{aligned}
	ag{13}
]

As a polynomial in (j_2), (F) has leading coefficient
[
-3j_1
e0.
]

Therefore
[
oxed{
F(j_2)=0
	ext{ has at most three }j_2	ext{ values}.
}
	ag{14}
]

For each nonzero (j_2), equation (9) is linear in (y_2), so (y_2)
is uniquely determined.

The remaining resultant factor
[
j_2=j_1
]
inserted into (9) gives
[
y_2=y_1.
]

Hence that branch is the identical oriented source chord
[
c_2=c_1,
]
which is absent on the distinct-source / endpoint-disjoint live branch.

Consequently:
[
oxed{
	ext{for one fixed live source chord }c_1,
	ext{ at most three distinct source chords }c_2
}
	ag{15}
]
can support a positive-dimensional **double pole-cancelled** joint label
fibre.

This is a genuine bounded source-pair codegree theorem.

---

## 7. Physical provenance

The first-prime root core is residue-injective, so one fixed residue source
chord has only bounded physical realization in its prescribed role.

If the full center record is also required, fixing one source chord and the
original exact nonzero level (t) leaves only (M^{o(1)}) companion
provenances by the standard binary cubic-difference divisor bound.

Thus (15) remains
[
M^{o(1)}
]
after restoring the original two-port center decorations.

---

## 8. Impact

The pole-cancellation exception from main's generic label-curve theorem is
now completely harmless at the pair-codegree level:

- one cancelled / one noncancelled: impossible common component;
- two cancelled: bounded source-pair degree;
- identical source chord: excluded by the live distinct-source branch.

Therefore pole cancellation cannot carry the missing polynomial
same-frequency collision mass.

After this checkpoint the only genuinely uncharged positive-dimensional
two-port label-curve branch is the explicit port alignment
[
oxed{
3(a_1-a_2)=4(j_1-j_2)
}
	ag{16}
]
(on the standard physical orientation), together with already-separated
constant/zero-phase lanes.

---

## 9. Successor

Attack (16) with the actual reciprocal-row boundary distributions.

For one fixed center record, (j_1-j_2) is fixed, so (16) is one exact
translation matching
[
a_2=a_1-rac43(j_1-j_2).
]

The natural next bound is therefore a shifted inner product of the two
port boundary-load vectors.  It should be charged by Cauchy/Plancherel
before the center coordinate is collapsed, rather than by an (n)-sized
boundary-pair count.
