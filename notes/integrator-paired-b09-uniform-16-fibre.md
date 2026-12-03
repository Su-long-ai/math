# Integrator — uniform 16-fibre theorem for the paired B09 phase labels

**Status: PROVED on the live four-distinct nonzero-crossed-level branch for the (pequiv11pmod{12}) prime pool. Scalar eighth remains OPEN.**

This strengthens `notes/integrator-paired-b09-generic-gap-fibre.md`. The proper common-component exceptional locus left there is actually empty on the live B09 branch.

Use the same notation:
[
j=x-y,quad k=z-w,quad ell=z-x,quad m=w-y,
]
[
r=rac{P(x)-P(y)}{j^2},qquad
r^	imes=rac{P(z)-P(x)}{ell^2},
]
with paired B09 phases ((lambda,mu)). All four roots are distinct and the crossed level is nonzero, so
[
S:=j+ell=z-y
e0,qquad delta=g-h
e0.
]

## 1. Symmetric gap coordinates make both equations quadratic

Put
[
S=j+ell,qquad D=j-ell,
]
so
[
j=rac{S+D}{2},qquad ell=rac{S-D}{2}.
]

After eliminating (x) from the two normalized secant equations, the first curve is
[
F(S,D)=A_2(S)D^2+A_1(S)D+A_0(S)=0,
]
where
[
A_2=S^2-S(r+r^	imes)+(r+r^	imes)^2,
]
[
A_1=2S(r-r^	imes)igl(-2S+r+r^	imesigr),
]
and
[
A_0=S^2Bigl(
3S^2-3S(r+r^	imes)+12kappa+(r-r^	imes)^2
Bigr).
]
Thus (F) is quadratic in (D).

On the branch
[
C:=S+r+r^	imes
e0,
]
the difference of the two phase equations fixes the opposite gap (k) rationally. Substituting that value into one phase equation and clearing (C^2) gives
[
G(S,D)=B_2(S)D^2+B_1(S)D+B_0(S)=0.
]
Although (G) has total degree six in ((S,D)), it is also only quadratic in (D).

## 2. Exact quadratic resultant

For quadratics
[
aD^2+bD+c,qquad dD^2+eD+f,
]
use
[
operatorname{Res}_D
=
(af-cd)^2-(ae-bd)(bf-ce).
]
Direct substitution of the coefficients of (F,G) gives
[
oxed{
operatorname{Res}_D(F,G)
=
144,S^6,H_8(S),
}
	ag{1}
]
where (H_8) has degree at most eight.

Since (S
e0), every physical common solution on (C
e0) has
[
H_8(S)=0.
]

The leading coefficient is
[
oxed{
[S^8]H_8
=
(lambda r+mu r^	imes)^2
+
3(r-r^	imes)^2.
}
	ag{2}
]

## 3. The resultant cannot vanish identically on the chosen prime pool

The live first-prime pool has
[
pequiv11pmod{12},
]
hence
[
pequiv2pmod3
]
and (-3) is a quadratic nonresidue modulo (p).

If (H_8) were identically zero, (2) would force
[
r=r^	imes,qquad
lambda+mu=0,
	ag{3}
]
because (r,r^	imes
e0).

Now substitute
[
r^	imes=r,qquad mu=-lambda.
]
The exact resultant factor becomes
[
oxed{
H_8(S)
=
-lambda^2r^4
(S^2-2Sr+4r^2),Q_4(S),
}
	ag{4}
]
where
[
egin{aligned}
Q_4(S)=&
-(lambda^2+12)S^4
+2r(lambda^2-12)S^3\
&+igl(-48kappa-4lambda^2r^2+48r^2igr)S^2\
&+igl(-192kappa r+96r^3igr)S
-192kappa r^2.
end{aligned}
	ag{5}
]

If (lambda
e0), (4) is not the zero polynomial. Indeed (Q_4) cannot vanish identically: its (S^4) and (S^3) coefficients would require simultaneously
[
lambda^2=-12,qquad lambda^2=12,
]
impossible in characteristic (>3).

Therefore
[
H_8equiv0
quadLongrightarrowquad
oxed{
r=r^	imes,qquad lambda=mu=0.
}
	ag{6}
]

## 4. The only algebraic common-component label is outside the live B09 branch

Condition (6) says the four oriented chords
[
(x,y),quad(z,w),quad(z,x),quad(w,y)
]
all have the same normalized secant value (r):
[
R(u,v):=
rac{P(u)-P(v)}{(u-v)^2}=r.
]

For the depressed cubic this means
[
F_r(u,v):=
u^2+uv+v^2+kappa-r(u-v)=0.
]

Use
[
F_r(x,y)=F_r(w,y)=0.
]
Because (x
e w),
[
x+w+y=r.
	ag{7}
]
Likewise
[
F_r(z,x)=F_r(z,w)=0
]
gives
[
z+x+w+r=0.
	ag{8}
]

Thus
[
y=r-x-w,qquad z=-r-x-w.
]
Substitute into (F_r(x,y)=F_r(z,w)=0) and subtract. One gets
[
6r(x+w)=0.
]
Since (r
e0) and (p>3),
[
w=-x,qquad y=r,qquad z=-r.
]

Therefore
[
j=x-r,qquad k=z-w=x-r=j.
]
Because both original chords also have normalized secant (r),
[
g=rj^2=h.
]
Hence
[
oxed{delta=g-h=0,}
	ag{9}
]
contradicting the live nonzero crossed-level B09 branch.

So the only label configuration on which the quadratic resultant could vanish identically contains **no live four-distinct B09 records**.

## 5. Uniform fibre bound

Therefore on every live (C
e0) label,
[
H_8
]
is a nonzero polynomial of degree at most eight. Hence there are at most eight values of (S), and for each (S), the quadratic (F(S,D)) gives at most two values of (D).

Thus
[
oxed{
#{	ext{geometric four-root records at fixed }
(r,r^	imes,lambda,mu)}
le16
}
	ag{10}
]
on (C
e0).

The previously proved (C=0) denominator branch has fibre at most four. Consequently the same uniform bound
[
oxed{le16}
	ag{11}
]
holds on the entire four-distinct live B09 chart.

Physical interval/root-set restrictions only thin this geometric fibre.

## 6. Impact

The one-phase B09 operator has a genuine all-ones gap-scale direction. The **paired** B09 labels remove it completely on the live branch:

[
(r,r^	imes,lambda,mu)
quadLongrightarrowquad
O(1)	ext{ physical records}.
]

There is no remaining positive-dimensional paired-phase label locus to be charged by a new incidence theorem.

The next operator step may therefore retain the paired phase as a constant-fibre physical code, together with the row-to-cofactor Mellin square-function transfer, before applying Bessel/character orthogonality.

This is stronger than the earlier generic bounded-fibre reduction and supersedes its unresolved common-component caveat.
