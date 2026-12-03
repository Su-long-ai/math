# Integrator — single-character paired-B09 quotient holonomy is nonconstant

**Status: PROVED exact nonproportionality for distinct source chords. Scalar eighth remains OPEN.**

C04 checkpoint 23 audits the physical character quantifier correctly: the scalar A03/B09 branch carries one multiplicative character, so the physical fourth trace keeps rectangles with
[
H_lambda=H_mu,
]
not separately (H_lambda=H_mu=1).

Equivalently, for two fixed source chords (c_1,c_2), define
[
mathcal F_{c_1,c_2}(d)
=
rac{lambda(c_2,d)/lambda(c_1,d)}
     {mu(c_2,d)/mu(c_1,d)}.
]
The physical single-character holonomy condition is
[
mathcal F_{c_1,c_2}(d_2)=
mathcal F_{c_1,c_2}(d_1).
]

This note proves that for distinct live source chords, (mathcal F) is never constant as a rational function of the target chord.

## 1. Polynomial form

Work with
[
P_kappa(X)=X^3+kappa X.
]
Let
[
c_i=(x_i,y_i),qquad j_i=x_i-y_i
e0,
]
and
[
r_i=rac{P(x_i)-P(y_i)}{j_i^2}
=rac{P[x_i,y_i]}{j_i}.
]

For the target
[
d=(z,w),qquad q=z-w,
]
put
[
Q_d=P[z,w]=z^2+zw+w^2+kappa,
qquad
s(d)=rac{Q_d}{q}.
]

The first B09 phase has the exact form, up to source/target units,
[
lambda(c_i,d)
=
rac{q}{r_i j_i}igl(s(d)-r_iigr).
]
Hence
[
rac{lambda(c_2,d)}{lambda(c_1,d)}
=
rac{r_1j_1}{r_2j_2}
rac{Q_d-r_2q}{Q_d-r_1q}.
]
The source scalar is irrelevant to constancy.

For the second phase write
[
D_i(z)=P(z)-P(x_i),
]
[
N_i(z,w)
=
(z-x_i)P[w,y_i]-(w-y_i)P[z,x_i],
]
so
[
mu(c_i,d)=rac{N_i(z,w)}{D_i(z)}.
]

Thus constancy of (mathcal F) would give, for some nonzero scalar (C),
[
oxed{
H_C(z,w)
=
(Q_d-r_2q)N_1D_2
-
C(Q_d-r_1q)N_2D_1
equiv0.
}
	ag{1}
]
After clearing the harmless source denominators (j_1j_2), this is a polynomial of total degree at most eight.

## 2. The top target-gap coefficient forces the first source endpoints to coincide

Substitute
[
r_i=rac{P[x_i,y_i]}{x_i-y_i}
]
into (1) and clear (j_1j_2).

The coefficient of (w^4) factors exactly as
[
oxed{
-(x_1-y_1)(x_1-z)(x_2-y_2)(x_2-z)
left(
C,P[z,x_1]-P[z,x_2]
ight).
}
	ag{2}
]

On the live source chart
[
x_i-y_i
e0.
]
Therefore (H_Cequiv0) would imply
[
C,P[z,x_1]=P[z,x_2]
]
as polynomials in (z).

Both divided differences are monic quadratics:
[
P[z,x]=z^2+xz+x^2+kappa.
]
Comparing the (z^2) coefficient gives
[
C=1,
]
and then comparing the (z) coefficient gives
[
oxed{x_1=x_2=:x.}
	ag{3}
]

## 3. The next coefficient forces the second source endpoints to coincide

Now impose
[
C=1,qquad x_1=x_2=x.
]
The polynomial (1), after clearing source denominators, factors as
[
H_1
=
(x-z)(y_1-y_2)P[z,x],
mathcal R(z,w;x,y_1,y_2,kappa).
	ag{4}
]

The coefficient of (z^4) in the (w^0) part of the residual polynomial is
[
oxed{
[z^4w^0]mathcal R
=
-(x-y_1)(x-y_2).
}
	ag{5}
]

Both source chords are live, so
[
x-y_1
e0,qquad x-y_2
e0.
]
Hence (mathcal R
otequiv0). Therefore (H_1equiv0) can hold only if
[
oxed{y_1=y_2.}
	ag{6}
]

Combining (3) and (6),
[
H_Cequiv0
quadLongrightarrowquad
c_1=c_2.
]

Thus:

[
oxed{
c_1
e c_2
Longrightarrow
mathcal F_{c_1,c_2}(d)
	ext{ is nonconstant}.
}
	ag{7}
]

## 4. Rooted single-character holonomy fibre

Fix distinct source chords (c_1,c_2) and one live target chord (d_1).
The equation
[
mathcal F_{c_1,c_2}(d_2)
=
mathcal F_{c_1,c_2}(d_1)
]
is a nonzero polynomial equation
[
H_C(z_2,w_2)=0
]
of total degree at most eight after denominators are cleared.

Therefore, on an arbitrary Cartesian physical root set (A	imes A), the standard Cartesian Schwartz--Zippel bound gives
[
oxed{
#{d_2in A^2:
H_lambda=H_mu}
le 8n
}
	ag{8}
]
for fixed (c_1
e c_2,d_1), up to the already-separated denominator/zero-phase lanes.

The reverse statement holds by the same source/target symmetry.

## 5. Exact impact and remaining exponent

Equation (8) closes the **structural** gap in C04 checkpoint 23: the physical diagonal-character holonomy is a genuine bounded-degree target curve, not an identity relation.

A naive unweighted rectangle count would now give
[
n^4cdot n^2cdot O(n)=O(n^7),
]
which at atom scale (n^{-2}) yields only an (n^{-1}) fourth-trace bound. So nonconstancy alone is still one factor (n) short of the natural (n^{-2}) target.

The missing factor must come from structure already present but not used in this raw Cartesian count:
- original reciprocal row weights;
- C02's voltage-frequency (p^{-1}) Parseval saving;
- C05's (n^{-1}) weighted cap on a fixed normalized row-gap ratio;
- or the new uniform paired-label (16)-fibre theorem.

Thus the next theorem is no longer algebraic nonproportionality. It is a **weighted single-character quotient-holonomy trace**, keeping at least one of those exact normalizations before the (O(n)) curve bound is spent.

## 6. Successor

Combine (8) with C02 checkpoint 36. The promising scale match is exact:
- quotient-holonomy geometry costs one Cartesian (n);
- the normalized voltage Fourier family contributes (p^{-1/2}=n^{-1+o(1)}) at operator scale, or (p^{-1}=n^{-2+o(1)}) in squared energy.

The target is to represent the physical single-character trace with the voltage frequency retained until after the quotient-holonomy curve count, so the missing Cartesian factor is cancelled by the genuine Fourier normalization rather than by an invented second character.

No scalar-eighth closure is claimed.
