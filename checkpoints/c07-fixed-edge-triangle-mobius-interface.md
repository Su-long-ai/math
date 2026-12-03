# C07 checkpoint 01 — fixed-edge B04 triangle carrier is a Möbius-incidence family, but constant-rich incidence bounds do not pay the harmonic-row load

**Status: PROVED exact external-theorem interface + proved obstruction to a black-box incidence closure.**  
Issue: #28. Branch: `research/c07-external-theorems`.

This note converts the current C01/C06 high-prefix-load fixed-edge return book into an exact family of Möbius transformations and checks the strongest directly relevant finite-field incidence theorems against the real normalization.

The geometric conversion is useful and exact. The black-box conclusion is negative but sharp:

> On one fixed closing row, the B04 triangle-voltage relation is an arbitrary-point / Möbius-transformation incidence problem. However the live carrier is already **constant-rich per transformation** (C01 gives at most six closing chords for fixed prefix, voltage and row), while the available arbitrary-family Möbius incidence theorems necessarily retain a linear `|T|` term. Therefore they do not improve the harmonic-row aggregation that remains in C01.

The correct external successor is not another positive incidence bound. It must be a **centered/signed spectral estimate** compatible with the actual B09 character/cofactor phase and the reciprocal row weights, or a special energy theorem for this two-parameter physical Möbius subfamily.

## 1. Exact fixed-edge normal form

Work over one good first-prime field (mathbf F_p), after the standard cubic depression. For an oriented physical chord (c=(X,Y)), put
[
J(c)=X-Y,qquad W(c)=P(X)-P(Y).
]

Fix the first boundary chord
[
c_1=(X_1,Y_1),qquad J_1=J(c_1),quad W_1=W(c_1).
]

Let the second prefix chord be
[
c_2=(X_2,Y_2),qquad J_2=J(c_2),quad W_2=W(c_2),
]
with
[
d:=J_2-J_1
e0.
]
Define its two secant slopes and inverse gap
[
a:=rac{X_2-X_1}{d},qquad
b:=rac{W_2-W_1}{d},qquad
r:=d^{-1}.
]

For a closing chord (c=(X,Y)), assume the clean gap condition
[
u:=J(c)-J_1
e0
]
and define the two slopes from the fixed boundary chord
[
s:=rac{X-X_1}{u},qquad
v:=rac{W-W_1}{u}.
]

C04's exact non-coboundary triangle voltage is
[
mathcal H(c_1,c_2,c)
=
rac{
det!egin{pmatrix}X_1&J_1&1\X_2&J_2&1\X&J&1end{pmatrix}
det!egin{pmatrix}J_1&W_1&1\J_2&W_2&1\J&W&1end{pmatrix}
}{
(J_1-J_2)(J_2-J)(J-J_1)
}.
]

The two determinants are exactly
[
Delta_{XJ}=du(a-s),qquad
Delta_{JW}=du(v-b),
]
and
[
(J_1-J_2)(J_2-J)(J-J_1)=-d(d-u)u.
]
Therefore
[
oxed{
(a-s)(b-v)=Hleft(rac1u-right)
}
	ag{1}
]
on the fixed-voltage slice (mathcal H=H).

This is the projective normal form hidden inside the B04 triangle invariant.

## 2. Fixing the genuine closing row gives a Möbius transformation

Now fix the genuine first-prime closing row
[
W(c)=g.
]
Set
[
C:=g-W_1.
]
Then
[
v=rac{C}{u}.
]
Substitute this in (1):
[
(a-s)left(b-rac Cuight)
=
Hleft(rac1u-right).
]
After multiplying by (u) and solving for (s),
[
oxed{
s=f_{c_2,g}(u)
=
a+rac{H(1-ru)}{C-bu}.
}
	ag{2}
]

Equivalently,
[
oxed{
f_{c_2,g}(u)
=
rac{(-ab-Hr)u+(aC+H)}{-bu+C}.
}
	ag{3}
]

Thus every variable prefix chord (c_2) defines a Möbius transformation from the closing gap coordinate (u) to the closing secant slope (s).

Its matrix may be taken as
[
M(c_2;g,H)=
egin{pmatrix}
-ab-Hr & aC+H\
-b & C
end{pmatrix},
]
with determinant
[
oxed{
det M
=
H(b-rC)
=
rac{H(W_2-g)}{J_2-J_1}.
}
	ag{4}
]

Hence on the clean nonzero-voltage, different-row chart
[
H
e0,qquad W_2
e g,
]
this is a genuine element of (mathrm{PGL}_2(mathbf F_p)).

The exceptional row (g=W_1), equal-row branch (W_2=g), zero voltage, pole points and equal-gap points are explicit lower-dimensional lanes and must stay on their existing C01/C06 branches; they are not hidden in the theorem application below.

## 3. The physical point map is injective

For the fixed boundary chord (c_1), map a clean closing chord to
[
clongmapsto (u,s).
]
This is injective:
[
J=J_1+u,qquad
X=X_1+su,qquad
Y=X-J.
]

Thus for one fixed row (g), the physical closing chords form an arbitrary point set
[
mathcal P_gsubseteqmathbf F_p^2
]
with no loss from the coordinate change.

Likewise, for fixed (g,H,c_1) with (C
e0), the map
[
c_2longmapsto f_{c_2,g}
]
is injective on the clean chart. Indeed the projective matrix can be uniquely normalized to lower-right entry (C); then the lower-left entry recovers (b), the upper-right entry recovers (a), and the upper-left entry recovers (r) because (H
e0). Finally
[
d=r^{-1},quad
J_2=J_1+d,quad
X_2=X_1+ad,quad
W_2=W_1+bd
]
recover the prefix chord invariants.

Therefore the number of clean fixed-((c_1,H,g)) prefix/closing realizations is exactly
[
oxed{
I(mathcal P_g,mathcal T_g)
}
	ag{5}
]
for a set (mathcal T_g) of distinct Möbius transformations.

## 4. Warren--Wheeler is structurally exact but exponent-irrelevant here

Warren--Wheeler, *Incidences of Möbius transformations in (mathbf F_p)*, arXiv:2107.12286, Theorem 2, proves for arbitrary point sets (mathcal P) and arbitrary Möbius sets (mathcal T), in its stated size range,
[
I(mathcal P,mathcal T)
ll
|mathcal P|^{15/19}|mathcal T|^{15/19}
+
|mathcal P|^{23/19}|mathcal T|^{4/19}
+
|mathcal T|.
	ag{6}
]

This theorem applies directly to (5) whenever its point-size hypothesis holds. At the current critical scale (p=n^{2+o(1)}), every physical chord row is far inside the formal (p^{15/13}) point-size ceiling.

However C01 already proves a stronger local fact on precisely this carrier:

> fixed clean prefix (c_1,c_2), fixed nonzero voltage (H), and fixed nonzero closing row (g) admit at most six geometric closing chords.

Therefore
[
oxed{
I(mathcal P_g,mathcal T_g)le 6M^{o(1)}|mathcal T_g|.
}
	ag{7}
]

The live difficulty is not a rich-transformation tail. It is that the linear baseline in (7), when summed over many original rows with reciprocal row weights, recreates the harmonic-row load.

The (|mathcal T|) term in (6) is therefore fatal for the desired use: (6) cannot improve (7) in the constant-rich regime.

## 5. The 2026 centered Möbius estimates still leave the same baseline

Yao Zhi, *Möbius expansion and pointwise energy transfer over arbitrary fields*, arXiv:2611.26661, gives a centered prime-field refinement for incidences of Möbius transformations with Cartesian grids. In Lemma 2.1, for a finite (Ssubsetmathbf F_p), (M=|S|), and a family (mathcal G),
[
sum_{ginmathcal G}
igl(i(g)-M^2/(p+1)igr)_+
ll
M^{3/2}|mathcal G|^{3/4}
+
|mathcal G|.
	ag{8}
]

This is a genuine centered improvement and is useful in energy-transfer problems, but two mismatches remain here:

1. our physical (mathcal P_g) is an arbitrary cubic-chord point set, not an (S	imes S) grid;
2. even in (8), constant-rich transformations retain the linear (|mathcal G|) baseline.

So the newest centered Möbius technology does not by itself pay the C01 harmonic-row sum.

## 6. Why Yao's 2026 spectral polynomial-family theorem does not directly type-check

Yao Zhi, *Spectral Incidence Bounds over Finite Fields*, arXiv:2610.03819, proves a Vinh-scale centered estimate
[
left|
I(mathcal P,Omega)-rac{|mathcal P||Omega|}{p}
ight|
ll
p^{1/2}sqrt{|mathcal P||Omega|}
	ag{9}
]
for the two-parameter family
[
t=J(x)+aF(x)+bG(x)+lambda ab
]
when the coefficient functions have intrinsic degree at most two (up to its finite-fibre factor).

This is much closer to the kind of signed/centered estimate C01 needs. But the fixed-edge triangle family (2) is not yet in that form.

The prefix is physically two-dimensional, but after the exact reduction its Möbius coefficients are
[
(a,b,r),qquad
r=(J_2-J_1)^{-1},
]
subject to the cubic-chord relation on (c_2). Eliminating that relation produces a two-dimensional **algebraic Möbius surface**, not presently a bilinearly coupled polynomial family
[
J(x)+aF(x)+bG(x)+lambda ab
]
with a coefficient curve of degree at most two.

Therefore (9) is a genuine candidate only after an additional theorem:

> **prefix compression target:** find two physical prefix coordinates ((A,B)), of bounded fibre with the original row/code decorations retained, such that the fixed-((c_1,H,g)) closing relation becomes a Yao-type bilinearly coupled polynomial family with intrinsic coefficient-curve degree (le2).

No such compression is currently proved.

## 7. Exponent interpretation

If such a centered two-parameter compression existed, (9) would be strong enough to matter.

At
[
p=n^{2+o(1)},
]
its error coefficient is
[
p^{1/2}=n^{1+o(1)}.
]
For a superlinear short-theta carrier with roughly (N^2) prefixes and (N) closing states, the error would be schematically
[
n,N^{3/2},
]
whereas a fully coherent triangle carrier has (N^3) realizations. Thus the centered spectral theorem would force a power contradiction once (N) is in the current superlinear regime.

So the obstruction is **typing/parametrization**, not an insufficient exponent.

By contrast, positive Möbius incidence theorems are already blocked at constant richness by their unavoidable linear baseline.

## 8. Impact on C01/C06

This checkpoint narrows the external route.

Do not spend more work on:
- generic rich-Möbius counting for the fixed-edge book;
- another fixed-prefix closing-fibre theorem;
- positive incidence estimates whose final term is linear in the number of prefixes.

The useful external successor is one of:

1. prove the two-coordinate prefix compression needed to invoke Yao's centered (p^{1/2}) spectral theorem;
2. obtain a **weighted centered spectral theorem for the actual algebraic Möbius surface** (2)--(4), with row weights built into the (ell^2) norm;
3. exploit the B09 multiplicative character / B04 cofactor chirp to replace the positive incidence baseline by a signed trace where the constant-rich (|mathcal T|) term cancels.

The exact Möbius normal form (1)--(4) should be reusable in C01/C05/C06 regardless of which successor wins.

## References

- A. Warren, J. Wheeler, *Incidences of Möbius transformations in (mathbf F_p)*, arXiv:2107.12286.
- Y. Zhi, *Spectral Incidence Bounds over Finite Fields*, arXiv:2610.03819 (2026).
- Y. Zhi, *Möbius expansion and pointwise energy transfer over arbitrary fields*, arXiv:2611.26661 (2026).
