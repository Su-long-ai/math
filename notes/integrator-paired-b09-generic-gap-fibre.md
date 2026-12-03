# Integrator — paired B09 phases generically kill the gap-scale rank-one fibre

**Status: PROVED generic bounded-fibre reduction with explicit resonance. Scalar eighth remains OPEN.**

C01 shows that one B09 cofactor phase alone has an exact coherent invariant
[
r=rac{g}{j^2},
]
and therefore a rank-one gap-scale factor. This note keeps the second B09 phase and proves that the resulting four-label map is generically finite on the fully four-distinct transition chart.

Work with the depressed cubic
[
P_kappa(X)=X^3+kappa X
]
over a good field of characteristic (>3). For one B09 transition
[
(x,y,z,w)
]
put
[
j=x-y,qquad k=z-w,qquad ell=z-x,qquad m=w-y.
]
On the live generic chart all four gaps are nonzero and the four roots are distinct. In particular
[
S:=j+ell=z-y=k+m
e0.
]

Let
[
g=P(x)-P(y),qquad
h=P(z)-P(w),qquad
ho=P(z)-P(x),
]
and define the two normalized secant invariants
[
r=rac{g}{j^2},qquad
r^	imes=rac{ho}{ell^2}.
]
The two B09 phases are
[
lambda
=
rac jkrac hg-rac kj,
]
and, since (P(w)-P(y)=ho+g-h),
[
mu
=
rac{ell}{m}rac{P(w)-P(y)}{ho}
-rac mell.
]

## 1. Four exact quadratic equations

Using (y=x-j), (z=x+ell), (w=z-k=y+m), the labels
[
(r,r^	imes,lambda,mu)
]
give the exact system
[
oxed{
j^2-(3x+r)j+3x^2+kappa=0,
}
	ag{1}
]
[
oxed{
ell^2+(3x-r^	imes)ell+3x^2+kappa=0,
}
	ag{2}
]
[
oxed{
k^2-(3z+r)k+3z^2+kappa-rlambda j=0,
}
	ag{3}
]
and
[
oxed{
m^2+(3y-r^	imes)m+3y^2+kappa-r^	imesmuell=0.
}
	ag{4}
]

Equations (1)--(2) are just
[
rac{P(x)-P(y)}{(x-y)^2}=r,qquad
rac{P(z)-P(x)}{(z-x)^2}=r^	imes.
]
Equations (3)--(4) are the two B09 phase identities rewritten as prescribed normalized secant values on the opposite two chords.

## 2. Four-distinctness solves the first anchor

Subtract (2) from (1). Since (S=j+ell
e0),
[
oxed{
x=
rac{j^2-ell^2-rj+r^	imesell}
{3(j+ell)}.
}
	ag{5}
]

Substituting (5) back into (1) and clearing (3S^2) gives a plane curve
[
F(j,ell)=0
]
of total degree (4), whose leading homogeneous form is
[
oxed{
F_4=(j+ell)^2(j^2+jell+ell^2).
}
	ag{6}
]

Thus the free absolute translation (x) has disappeared on the four-distinct chart.

## 3. The two phases solve the opposite gap except on one explicit denominator branch

Put
[
m=S-k.
]
Subtract (4) from (3). After using (5), the quadratic terms in (k) cancel and one gets
[
oxed{
-(S+r+r^	imes)k+Q(j,ell)=0,
}
	ag{7}
]
where
[
oxed{
Q
=
jell+ell^2
-jr(lambda+1)
+jr^	imes
+ell r^	imes(mu+2).
}
	ag{8}
]

Hence on
[
C:=S+r+r^	imes
e0,
]
[
oxed{
k=rac{Q(j,ell)}{C}.
}
	ag{9}
]

Substitute (5) and (9) into (3). After clearing denominators one obtains
[
G(j,ell)=0
]
with
[
deg Gle6.
]
Its leading homogeneous form is
[
oxed{
G_6=(j+ell)^4(j^2+jell+ell^2).
}
	ag{10}
]

Every physical record on the (C
e0) chart therefore maps injectively to an intersection point of the two bounded-degree curves
[
F=G=0;
]
once ((j,ell)) is fixed, equations (5) and (9) recover (x,k), hence all four roots.

## 4. The common-component locus is a proper algebraic exceptional set

The condition that the degree-(4) and degree-(6) curves (F,G) share a positive-dimensional component is algebraic in
[
(r,r^	imes,lambda,mu,kappa).
]
Equivalently, the univariate resultant
[
operatorname{Res}_j(F,G)
]
is identically zero as a polynomial in (ell); this is the simultaneous vanishing of finitely many polynomial coefficients in the label parameters.

This exceptional condition is **proper**. For the rational specialization
[
(r,r^	imes,lambda,mu,kappa)=(1,2,3,4,2),
]
direct exact polynomial gcd gives
[
oxed{gcd_{mathbf Q[j,ell]}(F,G)=1.}
	ag{11}
]
Therefore at least one of the resultant-coefficient polynomials is nonzero.

Consequently there exists a nonzero bounded-degree label polynomial
[
mathcal E(r,r^	imes,lambda,mu,kappa)
]
such that
[
mathcal E
e0,quad C
e0
]
implies (F,G) have no common component. Bézout then gives
[
oxed{
#{(x,y,z,w)	ext{ geometric records at fixed }
(r,r^	imes,lambda,mu)}
le 4cdot6=24
}
	ag{12}
]
on this generic chart.

The bound is geometric; physical root restrictions only thin it.

## 5. The denominator branch (C=0) is also finite except for one explicit paired-phase resonance

Now suppose
[
C=S+r+r^	imes=0.
]
Because (S
e0),
[
r+r^	imes
e0.
]

Equation (7) can have a solution only if (Q=0). Substituting
[
ell=-r-r^	imes-j
]
into (8) gives the exact linear expression
[
oxed{
Q
=
-j(lambda r+mu r^	imes)
+
(r+r^	imes)(r-r^	imes-mu r^	imes).
}
	ag{13}
]

If
[
lambda r+mu r^	imes
e0,
]
equation (13) fixes (j) uniquely. Then (ell) and (x) are fixed, and (3) is quadratic in (k). Hence
[
oxed{	ext{the }C=0	ext{ fibre has at most two geometric records}.}
	ag{14}
]

If the coefficient of (j) vanishes but the constant in (13) does not, the fibre is empty.

The only unresolved denominator resonance is therefore
[
lambda r+mu r^	imes=0,
qquad
r-r^	imes-mu r^	imes=0.
]
Since (r^	imes
e0), this is equivalently
[
oxed{
rac r{r^	imes}=1+mu,
qquad
lambda+mu+lambdamu=0.
}
	ag{15}
]

This is an explicit codimension-two paired-phase resonance, not an unknown gap-scale multiplicity.

## 6. Meaning

The one-phase C01 operator is blind to the absolute gap scale on a fixed
[
r=g/j^2
]
fibre. Keeping the second B09 phase changes the picture:

- off the proper algebraic label locus (mathcal E=0), the full
  [
  (r,r^	imes,lambda,mu)
  ]
  fibre is absolutely bounded by (24);
- the denominator failure is finite except for the explicit resonance (15).

Thus the coherent all-ones gap-scale factor of the one-phase complete operator is **not generic for the paired B09 geometry**.

The remaining task is now sharply localized: pay the proper algebraic exceptional label locus (mathcal E=0) and the explicit resonance (15) with the existing row/cofactor/path structure, rather than treating the entire paired operator as potentially rank one.

## 7. Successor

1. Pull the explicit resonance
   [
   lambda+mu+lambdamu=0,qquad r=(1+mu)r^	imes
   ]
   back to the physical B09/A01 rows and test whether it is a known matching/neutral lane.
2. For the proper common-component locus (mathcal E=0), use a bounded-degree elimination in the row/cofactor labels. A supercritical family trapped there must either:
   - occupy only (M^{o(1)}) row/phase fibres; or
   - produce a bounded-degree tracker suitable for B03/A03 hypersurface avoidance.
3. On the complement, the paired phase may be treated with an absolute (24)-state physical fibre; combine this with the row-to-cofactor Mellin square-function transfer before taking any positive endpoint norm.

No scalar-eighth closure is claimed.
