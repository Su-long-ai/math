# C07 checkpoint 02 — prefix really has a two-coordinate compression; the direct Yao spectral import fails at a moving-pole obstruction

**Status: PROVED correction/refinement of checkpoint 01.**  
Issue: #28. Branch: `research/c07-external-theorems`.

Checkpoint 01 correctly identified the fixed-edge B04 triangle carrier as a Möbius-incidence family, but its first pass was too pessimistic about prefix dimension. On the live prime pool
[
pequiv 11pmod{12},
]
the physical prefix chord has a genuine **two-coordinate bounded-fibre compression**
[
c_2longmapsto (a,b)
]
with fibre at most two.

Thus the obstruction to importing Yao's 2026 centered spectral theorem is **not parameter dimension**.

The actual obstruction is projective and sharper:

> on a fixed closing row, the Möbius graph attached to a prefix has pole
> [
> u=C/b,
> ]
> which moves with the physical prefix coordinate (b). A polynomial graph family such as
> [
> t=J(x)+A F(x)+B G(x)+lambda AB
> ]
> has a common projective pole (in the displayed coordinates, infinity). No fixed source/target projective coordinate change can turn a family with two distinct physical (b)-values into such a common-pole polynomial family.

So a direct black-box application of Yao's polynomial-family theorem is ruled out on every broad-(b) prefix carrier. A successful import needs either a new spectral theorem for the actual algebraic Möbius surface, or a proof that the live inverse concentrates on only a small menu of (b)-values.

## 1. Recall the fixed-edge coordinates

Fix
[
c_1=(X_1,Y_1),qquad
J_1=X_1-Y_1,qquad
W_1=P_kappa(X_1)-P_kappa(Y_1),
]
with
[
P_kappa(X)=X^3+kappa X.
]

For the second prefix chord (c_2), set
[
d:=J_2-J_1
e0,
qquad
a:=rac{X_2-X_1}{d},
qquad
b:=rac{W_2-W_1}{d}.
]
Then
[
X_2=X_1+ad,
qquad
Y_2=Y_1+(a-1)d.
]

For a clean closing chord on row (g), checkpoint 01 proved
[
s=f_{c_2,g}(u)
=
a+rac{H(1-d^{-1}u)}{C-bu},
qquad
C:=g-W_1,
	ag{1}
]
on the fixed nonzero triangle-voltage slice (H
e0).

## 2. The physical cubic chord relation is quadratic in the prefix gap

By definition,
[
b
=
rac{
P_kappa(X_1+ad)-P_kappa(Y_1+(a-1)d)-W_1
}{d}.
]

Expanding the depressed cubic gives the exact identity
[
oxed{
egin{aligned}
b={}&
3X_1^2a-3Y_1^2(a-1)+kappa\
&+3digl(X_1a^2-Y_1(a-1)^2igr)\
&+d^2igl(3a^2-3a+1igr).
end{aligned}
}
	ag{2}
]

For fixed ((a,b)), equation (2) is quadratic in (d). Its leading coefficient is
[
3a^2-3a+1,
]
whose discriminant is
[
-3.
]

On
[
pequiv11pmod{12}
]
we have (pequiv2pmod3), hence (-3) is a quadratic nonresidue. Therefore
[
oxed{
3a^2-3a+1
e0
quad	ext{for every }ainmathbf F_p.
}
	ag{3}
]

Consequently,
[
oxed{
#{d:	ext{one physical prefix has prescribed }(a,b)}le2.
}
	ag{4}
]

Once (d) is chosen,
[
J_2=J_1+d,qquad
X_2=X_1+ad,qquad
Y_2=Y_1+(a-1)d
]
are determined.

Thus
[
oxed{
c_2mapsto(a,b)
	ext{ has geometric fibre at most }2
}
	ag{5}
]
on the actual prime pool. Physical lifting and the retained exact record decorations cost only the already-existing (M^{o(1)}).

This corrects the dimensional concern in checkpoint 01.

## 3. The two branches are algebraic, but not polynomial-graph branches

The two possible values of (d) solve the quadratic (2). Put
[
r=d^{-1}.
]

For each chosen branch, (1) becomes
[
oxed{
f_{a,b}^{(pm)}(u)
=
rac{(-ab-Hr_pm(a,b))u+(aC+H)}
{-bu+C}.
}
	ag{6}
]

The branch function (r_pm(a,b)) is algebraic of degree at most two over (mathbf F_p(a,b)). No power-sized multiplicity is hidden here.

However the denominator in (6) is
[
C-bu.
]

Hence, whenever (bC
e0), the source pole is
[
oxed{
u_{m pole}(a,b)=C/b.
}
	ag{7}
]

It depends on the physical prefix coordinate (b), independently of which quadratic (d)-branch is chosen.

## 4. Common-pole obstruction to a direct polynomial-family conjugation

Yao Zhi's 2026 spectral theorem applies to the two-parameter polynomial graph family
[
t
=
J(x)+A F(x)+B G(x)+lambda AB.
	ag{8}
]

Every graph in (8), viewed projectively in the source variable, has no finite source pole. Equivalently, all members have the same projective source pole
[
x=infty.
]

Apply any **fixed** source projective coordinate change
[
x=phi(u)inmathrm{PGL}_2(mathbf F_p)
]
and any fixed target projective coordinate change. The common pole remains common: it is simply moved from infinity to the single point
[
u=phi^{-1}(infty).
]

By contrast, the physical family (6) has pole set
[
{C/b: b	ext{ occurs among the prefixes}}.
]

A fixed projective map is injective on the projective line. Therefore two distinct nonzero prefix values
[
b_1
e b_2
]
give two distinct poles which remain distinct after every fixed coordinate conjugation.

Hence:

[
oxed{
	ext{if the live prefix carrier contains two distinct nonzero }b	ext{-values,}
}
]
[
oxed{
	ext{no fixed source/target projective coordinate change turns (6) into a polynomial graph family.}
}
	ag{9}
]

This rules out the natural direct import of (8) on a broad-(b) carrier.

The statement is deliberately scoped to fixed product/projective coordinate changes. It does not rule out a more elaborate birational incidence equivalence, but such an equivalence would be a new theorem rather than a black-box application of Yao's result.

## 5. Why the bounded-fibre ((a,b)) compression still matters

Equation (5) is useful even though (9) blocks the immediate spectral import.

It reduces the remaining external problem to a very concrete two-parameter family:
[
mathscr F_{H,C}
=
left{
umapsto
rac{(-ab-Hr)u+(aC+H)}{-bu+C}
:
(a,b,r)	ext{ satisfy (2)}
ight}.
	ag{10}
]

Thus a custom centered spectral theorem only needs to treat a two-sheeted algebraic surface in (mathrm{PGL}_2), not an arbitrary three-parameter Möbius family.

Moreover the pole coordinate is simply (C/b). This gives the correct dichotomy:

1. **small (b)-menu:** the family has only a small pole menu and may be attacked after fixing the pole, where affine/line-type spectral tools become available;
2. **broad (b)-menu:** the carrier has genuine projective pole dispersion, which must itself be exploited by a centered Möbius/representation-theoretic estimate.

This is a much sharper external target than generic rich-transformation counting.

## 6. Interface with the current C01/C06 inverse

C06's current high-load branch is a true fixed-edge return book. Checkpoint 01 showed positive Möbius incidence bounds do not help because the fixed-row carrier is already constant-rich and the harmonic-row problem survives in the linear baseline.

The new calculation shows that the high-load book nevertheless has strong hidden structure:

- fixed boundary chord (c_1);
- fixed physical voltage (H);
- two prefix coordinates ((a,b)) with fibre at most two;
- a moving pole exactly indexed by (b);
- no uncontrolled third parameter.

Therefore the next useful external theorem should be formulated as a **centered weighted incidence/spectral bound for the two-sheeted family (10)**.

The target must allow arbitrary physical subsets and reciprocal row amplitudes. A theorem that only counts positive incidences with a linear (|mathcal T|) remainder cannot close the scalar residual.

## 7. Consequence for C07 search strategy

Supersede checkpoint 01's statement that a two-coordinate compression itself is missing.

The live external alternatives are now:

1. find a centered spectral theorem for an algebraic two-parameter subfamily of (mathrm{PGL}_2(mathbf F_p)) with moving poles;
2. prove that after fixing one pole (b), the physical signed B09/cofactor kernel becomes one of the known bilinear/quadrilinear character forms;
3. use representation theory of (mathrm{PGL}_2(mathbf F_p)) to obtain an (ell^2) discrepancy for (10) that removes the constant-rich positive baseline;
4. show the live inverse necessarily has a small (b)-menu, reducing to the common-pole branch.

The exponent in Yao's (p^{1/2}) spectral theorem is ample. The remaining problem is now precisely **moving-pole spectral typing**, not parameter count and not local geometric fibre size.

## References

- Y. Zhi, *Spectral Incidence Bounds over Finite Fields*, arXiv:2610.03819 (2026).
- A. Warren, J. Wheeler, *Incidences of Möbius transformations in (mathbf F_p)*, arXiv:2107.12286.
- Y. Zhi, *Möbius expansion and pointwise energy transfer over arbitrary fields*, arXiv:2611.26661 (2026).
