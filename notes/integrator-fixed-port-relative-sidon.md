# Integrator checkpoint — a generic fixed physical port curve is uniformly relative-Sidon

**Status: PROVED generic physical anti-anti-Sidon theorem. Scalar eighth remains OPEN.**

C02's critical-line sharpness checkpoint asks whether the genuine physical
joint-label image
[
(zeta,
u)in mathbf F_p	imesmathbf F_p^	imes
]
might satisfy an *anti-Sidon* lower
[
E_G(A)ge p^eta |A|^2
]
merely because it comes from cubic physical geometry.

For one genuine fixed source/boundary port, the opposite is true on the
generic B09/B04 chart:

> every subset of the physical label curve has relative-label energy
> [
> O_P(|A|^2).
> ]

Thus cubic algebraicity by itself does **not** force extra relative
collisions.  Any successful anti-Sidon theorem must use additional
multi-port / exact-level / row coupling which is absent from one fixed port.

## 1. Reuse the exact physical port curve

Work over a retained good prime
[
pequiv 11pmod{12}.
]
In particular
[
pequiv2pmod3.
]

Fix one physical source chord
[
c=(x,y),qquad j=x-y
e0,
]
and one crossed target boundary root (a).

The existing two-port label-curve theorem defines, for target companion
(v),
[
zeta(v)=zeta_{c,a}(v),
qquad

u(v)=
u_{c,a}(v),
]
and the projective label curve
[
Gamma_{c,a}
=
overline{{(zeta(v),
u(v)):vinmathbf P^1}}
subsetmathbf P^1	imesmathbf P^1.
]

On the generic chart:

1. the map
   [
   vlongmapsto(zeta(v),
u(v))
   ]
   is birational onto (Gamma_{c,a});
2. (zeta) has exactly one pole of order (3) at (v=infty);
3. (zeta) has exactly one finite pole of order (1) at
   [
   v_0=a-j;
   ]
4. (degzeta=4), (deg
ule2).

The exceptional pole-cancellation / non-birational loci are the already
explicit bounded-degree conditions
[
mathcal R(c,a)mathcal B(c,a)=0.
]

We work off those loci.

## 2. The group action

Let
[
G=mathbf F_p	imesmathbf F_p^	imes
]
with law
[
(H,Q)cdot(z,u)=(z+H,Qu).
]

For
[
h=(H,Q)in G,
]
write
[
hGamma
=
{(z+H,Qu):(z,u)inGamma}.
]

A relative-label equality
[
(zeta(v_1)-zeta(v_2),,
 
u(v_1)/
u(v_2))
=
(H,Q)
	ag{1}
]
is exactly an intersection point
[
(zeta(v_1),
u(v_1))
in
Gammacap hGamma
]
with the orientation convention adjusted by (h^{-1}), which is immaterial
for the count.

Thus a power-large relative fibre can occur only if a nontrivial translate
shares a curve component with (Gamma).

## 3. The physical port curve has trivial (G(mathbf F_p))-stabilizer

Suppose
[
hGamma=Gamma.
	ag{2}
]

Because the port parametrization is birational over (mathbf F_p),
translation by (h) induces an (mathbf F_p)-rational automorphism
[
phi:mathbf P^1	omathbf P^1
]
such that
[
zeta(phi(v))=zeta(v)+H,
qquad

u(phi(v))=Q
u(v).
	ag{3}
]

The right side of the first identity has exactly the same poles, with the
same orders, as (zeta).  Therefore (phi) must preserve separately

- the unique order-(3) pole (infty);
- the unique finite order-(1) pole (v_0).

Hence
[
phi(v)=Av+B,
qquad
B=(1-A)v_0,
qquad
Ainmathbf F_p^	imes.
	ag{4}
]

The leading term of the exact voltage expansion is
[
zeta(v)=-v^3+O(v^2).
]
Comparing cubic coefficients in (3) gives
[
A^3=1.
	ag{5}
]

But
[
pequiv2pmod3,
]
so the cube map on (mathbf F_p^	imes) is bijective.  Thus
[
A=1.
]
Equation (4) then gives
[
B=0,
]
so
[
phi=mathrm{id}.
]

The first identity in (3) now implies
[
H=0,
]
because (zeta) is nonconstant.  The second gives
[
Q=1
]
on the live nonzero-(
u) chart.

Therefore
[
oxed{
operatorname{Stab}_{G(mathbf F_p)}(Gamma)={(0,1)}.
}
	ag{6}
]

This uses the actual active prime class.  No genericity in (h) is needed.

## 4. Uniform bounded nontrivial relative fibres

For
[
h
e(0,1),
]
equation (6) says
[
Gamma
e hGamma.
]
The two curves therefore have no common irreducible component.

The normalization maps have bounded degrees
[
degzeta=4,qquad deg
ule2,
]
so the bidegree of (Gamma) in
[
mathbf P^1	imesmathbf P^1
]
is bounded absolutely.  Bézout on this fixed surface gives
[
oxed{
|Gammacap hGamma|
le C_P
}
	ag{7}
]
for an absolute constant depending only on the fixed cubic/chart.  One may
take a crude constant such as (C_P=O(1)); no power of (p,n,M) occurs.

Birationality then gives the same (O_P(1)) bound for physical residue
parameters (v_1,v_2), and the standard critical-scale physical lift
multiplicity changes this only by (M^{o(1)}).

## 5. Every subset of one port curve has Sidon-scale energy

Let
[
Asubset Gamma(mathbf F_p)cap G
]
be any finite live subset and put
[
K=|A|.
]

For (hin G), define
[
r_A(h)
=
#{(u,v)in A^2:uv^{-1}=h}.
]

At the identity,
[
r_A(e)=K.
]
For every nonidentity (h), (7) gives
[
r_A(h)le C_P.
]

Therefore
[
egin{aligned}
E_G(A)
&=
sum_h r_A(h)^2\
&le
K^2
+
C_Psum_{h
e e}r_A(h)\
&le
oxed{
(1+C_P)K^2.
}
end{aligned}
	ag{8}
]

The universal diagonal lower is
[
E_G(A)ge K^2.
]
Hence
[
oxed{
E_G(A)asymp_P K^2
}
	ag{9}
]
uniformly for **every** subset of one generic physical port curve.

This is stronger than constructing one near-Sidon sample: the whole generic
port geometry is uniformly relative-Sidon.

## 6. Consequence for the critical-line inverse

C02's proposed physical anti-Sidon target cannot be proved from any
hypothesis which only says that the critical leaves lie on one generic
fixed-source/fixed-boundary cubic label curve.

Indeed that geometry forces the opposite inequality (8).

A power-larger energy lower must therefore come from additional simultaneous
physical constraints, for example:

1. a leaf is coupled to a second port with the same exact original level;
2. many fixed-port curves are forced to align under one common row/code
   relation;
3. the common-boundary book imposes a nontrivial relation between the two
   port parameters;
4. a positive fraction is forced onto one of the exceptional loci
   [
   mathcal Rmathcal B=0
   ]
   or onto an explicit cross-port alignment.

Thus the exact next falsifiable question is not

> “can a cubic label curve be near-Sidon?”

It can, uniformly.

The correct question is

> “does the **synchronized two-port / exact-level coupling** force many
> relative collisions between otherwise Sidon port curves?”

This narrows the critical-line route and gives C06 a sharp negative control.
