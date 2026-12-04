# Adversarial verifier — isolate the exact PGL2 sign mode at the Ceva (p)-barrier

**Status:** proved explicit one-dimensional (p)-singular mode of the genuine Ceva operator and its physical triple-label formula. This gives a concrete mandatory subproblem for any proposed extra (n^{-1}) switch/hollow gain.

The label-only Ceva theorem proves
[
|mathcal A_{m Cev}^{circ}|_{2	o2}le p.
]
The (p)-scale is not merely an upper-bound artifact. One exact one-dimensional representation already attains it.

---

## 1. The determinant squareclass character of (PGL_2)

For odd (p), let
[
chi_2:mathbf F_p^	imes	o{pm1}
]
be the quadratic character.

For
[
g=[M]in PGL_2(mathbf F_p),
]
define
[
oxed{
arepsilon(g)=chi_2(det M).
}
	ag{1}
]

This is well-defined because replacing (M) by a scalar multiple multiplies its determinant by a square.

It is the unique nontrivial one-dimensional sign character of (PGL_2(mathbf F_p)).

---

## 2. Triple-label formula

Use the reference ordered triple
[
	au_0=(0,1,-1).
]

Let
[
g	au_0=(A,B,C)
]
with all three labels finite and distinct.

For a Möbius map
[
g(x)=rac{ax+b}{cx+d},
]
the difference identity is
[
g(x)-g(y)
=
rac{det(M)(x-y)}
     {(cx+d)(cy+d)}.
]

Multiply it over the three unordered pairs of the reference triple. Put
[
Delta(A,B,C)
=
(A-B)(B-C)(C-A).
]

Since
[
Delta(0,1,-1)=2,
]
we get
[
Delta(A,B,C)
=
2,det(M)^3
	imes(	ext{a square in }mathbf F_p^	imes).
]

Therefore
[
oxed{
arepsilon(g)
=
chi_2!left(
rac{Delta(A,B,C)}2
ight).
}
	ag{2}
]

If one label is at infinity, the same statement is written with projective brackets; the product of the three brackets transforms by (det(M)^3), while the projective rescalings contribute only squares. Thus (2) is a chart form of a global projective squareclass.

So the dangerous one-dimensional Ceva mode is a literal physical **triple Vandermonde squareclass**.

---

## 3. Exact eigenvalue magnitude (p)

The relative Ceva set is
[
mathcal K=N^{-1}mathcal C_0,
]
where
[
mathcal C_0
=
mathcal C_{m split}
sqcup
mathcal C_{m ns}
]
is the union of the two involution classes.

Their sizes are
[
|mathcal C_{m split}|=rac{p(p+1)}2,
qquad
|mathcal C_{m ns}|=rac{p(p-1)}2.
	ag{3}
]

The sign character takes opposite values on the two involution classes. Hence
[
left|
sum_{cinmathcal C_0}arepsilon(c)
ight|
=
left|
|mathcal C_{m split}|-|mathcal C_{m ns}|
ight|
=
p.
	ag{4}
]

Convolution by (1_{mathcal K}) therefore acts on the sign line by
[
oxed{
mathcal A_{m Cev}arepsilon
=
lambda_{m sgn}arepsilon,
qquad
|lambda_{m sgn}|=p.
}
	ag{5}
]

Because
[
sum_{gin G}arepsilon(g)=0,
]
the principal rank-one subtraction does nothing to this vector:
[
mathcal A_{m Cev}^{circ}arepsilon
=
lambda_{m sgn}arepsilon.
	ag{6}
]

Thus the centered (p)-barrier is exact.

---

## 4. Explicit sign-block of any Ceva contraction

Let
[
G=PGL_2(mathbf F_p),
qquad
|G|=p(p^2-1).
]

For arbitrary complex functions (F,G_0) on ordered distinct label triples, define
[
widehat F_{m sgn}
=
sum_{gin G}F(g)arepsilon(g),
]
[
widehat G_{m sgn}
=
sum_{gin G}G_0(g)arepsilon(g).
	ag{7}
]

The orthogonal projection onto the sign line is
[
P_{m sgn}f
=
rac{langle f,arepsilonangle}{|G|}arepsilon.
]

Hence the exact sign contribution to the centered Ceva pairing is
[
oxed{
langle F,mathcal A_{m Cev}^{circ}P_{m sgn}G_0angle
=
rac{lambda_{m sgn}}{|G|}
widehat F_{m sgn}
overline{widehat G_{m sgn}}.
}
	ag{8}
]

Its absolute size is
[
rac{p}{|G|}
|widehat F_{m sgn}|
|widehat G_{m sgn}|.
	ag{9}
]

Any fifth-scale proof for the full centered operator must, in particular, control (9).

---

## 5. Insert the exact switch-frequency factorization

In the current six-frequency C4 branch,
[
F_{alpha,eta}(A,B,C)
=
f_{01}(A)f_{02}(B)f_{03}(C),
]
and
[
G_{alpha,eta}(X,Y,Z)
=
g_{12}(X)g_{13}(Y)g_{23}(Z).
]

The sign coefficients become the explicit cubic Kummer sums
[
oxed{
mathfrak S_{star}(alpha,eta)
=
sum_{A,B,C {m distinct}}
f_{01}(A)f_{02}(B)f_{03}(C)
chi_2!left(rac{(A-B)(B-C)(C-A)}2ight),
}
	ag{10}
]

[
oxed{
mathfrak S_{m comp}(alpha,eta)
=
sum_{X,Y,Z {m distinct}}
g_{12}(X)g_{13}(Y)g_{23}(Z)
chi_2!left(rac{(X-Y)(Y-Z)(Z-X)}2ight).
}
	ag{11}
]

Therefore the sign block of the switch-weighted centered target is exactly
[
oxed{
rac{lambda_{m sgn}}{|G|U^3}
int_{mathbb T^6}
prod_{i=0}^2|S(alpha_i)|^4,
mathfrak S_{star}(alpha,eta)
overline{mathfrak S_{m comp}(alpha,eta)}
,dalpha,deta.
}
	ag{12}
]

No abstract representation theory remains in this lane.

---

## 6. Positivity alone cannot improve the (p)-scale

The sign eigenfunction itself changes sign, but even nonnegative functions can retain a constant fraction of this obstruction.

Write
[
arepsilon_+=1_{{arepsilon=+1}},
qquad
arepsilon_-=1_{{arepsilon=-1}}.
]

Since
[
arepsilon=arepsilon_+-arepsilon_-,
qquad
1=arepsilon_++arepsilon_-,
]
and the centered operator kills constants, one obtains
[
mathcal A_{m Cev}^{circ}arepsilon_+
=
rac{lambda_{m sgn}}2arepsilon,
]
up to the harmless choice of the sign-class orientation.

Consequently one of the pairings between two nonnegative sign-class indicators has normalized size (asymp p).

So **nonnegativity of the physical count, principal-mode removal, or positive switch majorization alone cannot lower the centered operator norm**.

The extra gain must use how the actual score/switch/hollow geometry distributes mass across the determinant squareclasses.

---

## 7. Exact verifier target

A proposed (n^{-1}) repair of the tangent-Ceva branch must prove at least one of:

### A. Sign-mode cancellation

Show that the weighted integral (12) is fifth-scale.

This is a concrete mixed integer-score / quadratic-character theorem.

### B. Sign-mode inverse

If either (10) or (11) is large on the switch-weighted mass, force a paid characteristic-zero carrier, a tangent collision lane, or another already-controlled switch-critical structure.

### C. Orthogonality from the three switches

Prove that the (alpha)-dependent switch weights make the sign coefficient square-summable with an extra (p^{-1}) compared with its raw (L^2) size.

The orthogonality must occur before taking absolute values; replacing the switch weights by positive support indicators cannot do it.

Even after the sign line is paid, the other principal-series/cuspidal (p)-eigenblocks remain, but the sign line is the simplest mandatory test.

---

## 8. Relation to the common-base copy gap

The sign-mode theorem does not fix the unweighted (h)-copy problem by itself.

Instead it shows why the six-frequency formulation is the right successor:

- the unweighted tensor lift loses the physical common base (h);
- the switch-weighted factorization keeps (h) coupled through the (alpha_i);
- on the exact (p)-singular sign block, the remaining question is the explicit scalar integral (12).

This is strictly sharper than asking for an unspecified “extra hollow (n^{-1})”.

---

## 9. Verdict

**PROVED**

- the centered Ceva operator has an exact one-dimensional singular mode of magnitude (p);
- that mode is the triple Vandermonde determinant squareclass;
- its contribution to the six-frequency switch contraction is the explicit integral (12).

**GUARDRAIL**

Do not claim a better-than-(p) centered Ceva bound from positivity, principal subtraction, or label expansion alone.

**NEXT**

Attack the switch-weighted Vandermonde-squareclass correlation before moving to higher-dimensional (p)-eigenblocks.


---

## 10. Finite projective regression

`experiments/adversarial_verifier_ceva_sign_mode.py` directly enumerates all ordered distinct triples of
[
mathbf P^1(mathbf F_p)
]
for (p=5,7), uses projective brackets for the Ceva relation, and defines the sign vector by the projective Vandermonde squareclass.

Exact replay gives:

- (p=5): (120) ordered triples, every star has degree (25), sign eigenvalue (+5);
- (p=7): (336) ordered triples, every star has degree (49), sign eigenvalue (+7).

So both the degree (p^2) and the exact sign eigenvalue magnitude (p) are mechanically verified on the full projective state space.
