# A05 — superlinear active rows concentrate on one primitive conductor

**Status.** This is a lossless arithmetic normalization of the superlinear
active-row cell.  It does not by itself close the active-row theorem.

Keep the exact cell ((p_0,t_0)) with
[
R:=R_{p_0}(t_0)ge n^{1+delta/2-o(1)}
]
active score rows.

From every active row choose one retained first-prime record (r_g).  Let
[
Omega(r)=jq'-j'q
]
be A01's Type-II determinant coordinate.  The retained sector satisfies
[
p_0mid t_0,qquad
p_0
mid Omega(r),
qquad
Omega(r)
epm t_0.
]

## 1. Determinant support remains superlinear

A01's exact determinant fibre theorem gives
[
m(t_0,Omega)ll M^eta.
]
Therefore the (R) chosen row representatives realize at least
[
oxed{
M^{-eta}R
ge n^{1+delta/2-o(1)}
}
	ag{1}
]
different exact nonzero determinant values.

## 2. Pigeonhole the common content

For one record put
[
d(r)=gcd(t_0,Omega(r)).
]
Since (d(r)mid t_0), the number of possible positive values of (d) is
[
	au(|t_0|)=M^{o(1)}.
]
Hence there is one fixed
[
dmid t_0
]
and a subfamily (mathcal F) supported on
[
n^{1+delta/2-o(1)}
]
different active score rows for which
[
gcd(t_0,Omega)=d
]
identically.

Write
[
t_0=dT,qquad
Omega=dD,qquad
gcd(T,D)=1.
	ag{2}
]

Because (p_0mid t_0) but (p_0
midOmega),
[
oxed{
p_0mid T,qquad p_0
mid dD.
}
	ag{3}
]

The determinant values in (1) remain distinct after division by the common
(d), so (mathcal F) realizes
[
oxed{
n^{1+delta/2-o(1)}
}
	ag{4}
]
different primitive determinant values (D), all units modulo (p_0).

Thus both the true first prime and the primitive scalar conductor
[
T=t_0/d
]
are common across a superlinear row family.

## 3. Common light-cone form

For every record in (mathcal F), A01's exact light-cone factorization is
[
t_0+Omega
=
(j-j')(q+q'),
]
[
t_0-Omega
=
(j+j')(q-q').
]
Using (2),
[
oxed{
d(T+D)=h_-q_+,qquad
d(T-D)=h_+q_-.
}
	ag{5}
]

At the genuine first prime,
[
T+Dequiv D,qquad
T-Dequiv-Dpmod{p_0},
]
so
[
p_0
mid h_-h_+q_-q_+.
	ag{6}
]

Therefore the remaining superlinear active-row object is not a mixture of
unrelated scalar conductors.  It is a single primitive conductor (T),
divisible by the same real first prime, together with a superlinear set of
primitive determinants (D) and their two exact divisor factorizations
(5).

## 4. Exact row formula on the primitive family

Let
[
v=jq
]
be the exact score of the first chord, so
[
vequiv gpmod{p_0}.
]
Modulo (p_0), put
[
r=rac{h_+}{h_-}.
]
All denominators are units by (6).  Since
[
j=rac{h_++h_-}{2},
qquad
j'=rac{h_+-h_-}{2},
]
and (t_0equiv0), (Omegaequiv dD), direct substitution gives
[
oxed{
4g
equiv
dDleft(r-r^{-1}ight)
pmod{p_0}.
}
	ag{7}
]

Hence for fixed primitive determinant (D) and row (g), the modular
light-cone slope (r) satisfies one quadratic equation
[
r^2-rac{4g}{dD}r-1=0,
	ag{8}
]
so there are at most two modular slope values.

This does not bound the number of pairs ((g,D)); rather it identifies the
precise remaining two-dimensional parameterization.

## 5. Relation to the existing fixed-ratio cut

A fixed value of (r=h_+/h_-) is equivalent to a fixed modular ratio between
the two original chord gaps.  A02's exceptional-gap-direction theorem gives
a one-power sparse bound for every fixed modular ratio, and in particular
pays the explicit scaled-Gram exceptional directions
[
rin{	ext{the values corresponding to }j=pm j',
 j=pmsqrt{-1},j'}.
]

However the general fixed-ratio bound is not strong enough by itself to
control a superlinear collection of many different (r)'s.  Thus no
closure is claimed here.

## 6. Next

The active-row theorem may now be attacked in the normalized variables
[
(g,D,r)
]
subject to (7), with:

* (T) fixed;
* (p_0mid T);
* (D) ranging over (n^{1+delta/2-o(1)}) distinct units;
* each ((g,D)) admitting at most two modular light-cone slopes (r);
* fixed exceptional (r)-directions already target-sized.

The useful next input must therefore be a **many-slope** incidence or signed
estimate, not another fixed-slope theorem.
