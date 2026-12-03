# C02 checkpoint — every Q-rational k=4 native-Mellin quotient is divisor-sparse at fixed exact row shift

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED arithmetic payment for the Q-rational (k=4) quotient lane. Scalar eighth remains OPEN on (kle3), finite-field-only, or genuinely higher-genus carriers.

Let

[
A_Lambda(s)
=
s^2-2kappa+rac{2Lambda}{s},
qquad
kappainmathbf Q,
]

and let the two exact pair-score rows have nonzero integer parameters

[
Lambda_+,Lambda_-inmathbf Zsetminus{0},
qquad
H:=Lambda_+-Lambda_-
e0.
]

Suppose a (k=4) native-Mellin quotient relation is carried by a Möbius map

[
Minoperatorname{PGL}_2(mathbf Q)
]

which maps the full branch set of (A_{Lambda_+}) onto that of (A_{Lambda_-}).

Then, for fixed nonzero (H),

[
oxed{
#{(Lambda_+,Lambda_-):Lambda_+-Lambda_-=H, exists Minoperatorname{PGL}_2(mathbf Q)	ext{ with }k=4}
le |H|^{o(1)}.
}
]

More precisely:

1. if (M(infty)=infty), then
   [
   oxed{Lambda_-/Lambda_+in(mathbf Q^	imes)^3;}
   ]
2. if (M(infty)
einfty), then
   [
   oxed{Lambda_+=A^3,qquad Lambda_-=B^3}
   ]
   for integers (A,B).

Both cases are divisor-sparse at fixed (H).

Thus every **Q-rational** (k=4) characteristic-zero quotient carrier is already paid by the literal exact row shift. Any remaining (k=4) obstruction must be genuinely non-rational/finite-field-only, or must fail to lift the quotient Möbius relation itself to characteristic zero.

---

## 1. Exact branch set

Choose cube roots

[
u^3=Lambda_+,
qquad
v^3=Lambda_-.
]

The finite branch values of

[
A_Lambda(s)
=
s^2-2kappa+rac{2Lambda}{s}
]

are

[
-2kappa+3u^2zeta,
qquad
zetainmu_3,
]

because the critical points satisfy (s^3=Lambda).

Hence

[
oxed{
B_+
=
{infty}
cup
{-2kappa+3u^2zeta:zeta^3=1},
}
	ag{1}
]

[
oxed{
B_-
=
{infty}
cup
{-2kappa+3v^2zeta:zeta^3=1}.
}
	ag{2}
]

Assume

[
M(B_+)=B_-.
]

---

## 2. Affine case: (M(infty)=infty)

Then

[
M(z)=alpha z+eta,
qquad
alpha,etainmathbf Q,
quad
alpha
e0.
]

The centroid of the three finite points in either branch set is

[
-2kappa
]

because

[
1+omega+omega^2=0.
]

Therefore the affine map must send this centroid to itself:

[
-2kappa
=
alpha(-2kappa)+eta.
]

So in the shifted coordinate

[
Z=z+2kappa
]

the map is pure scaling:

[
Zlongmapsto alpha Z.
]

It maps

[
3u^2mu_3
]

onto

[
3v^2mu_3.
]

Hence for some (zeta_0inmu_3),

[
alpha u^2=v^2zeta_0.
]

Cube:

[
alpha^3u^6=v^6.
]

Since

[
u^6=Lambda_+^2,
qquad
v^6=Lambda_-^2,
]

we get

[
oxed{
alpha^3
=
left(rac{Lambda_-}{Lambda_+}ight)^2.
}
	ag{3}
]

The left side is a rational cube. Therefore the rational square on the right is a rational cube.

Prime valuations show:

> if (Rinmathbf Q^	imes) and (R^2in(mathbf Q^	imes)^3), then (Rin(mathbf Q^	imes)^3).

Indeed

[
3mid 2v_ell(R)
]

for every prime (ell), and (gcd(2,3)=1), so

[
3mid v_ell(R).
]

Thus

[
oxed{
rac{Lambda_-}{Lambda_+}
=
left(rac abight)^3
}
	ag{4}
]

for coprime integers (a,b), (b>0).

---

## 3. Fixed exact (H) makes the affine case divisor-sparse

From (4),

[
Lambda_-b^3=Lambda_+a^3.
]

Because ((a,b)=1) and both (Lambda_pm) are integers,

[
b^3midLambda_+,
qquad
a^3midLambda_-.
]

Hence for some integer (m),

[
Lambda_+=mb^3,
qquad
Lambda_-=ma^3.
]

Therefore

[
oxed{
H
=
m(b^3-a^3).
}
	ag{5}
]

So

[
d:=b^3-a^3
]

is a nonzero divisor of (H).

For fixed (d),

[
d=(b-a)(b^2+ab+a^2).
]

Choose

[
r=b-a.
]

Then (rmid d), and with (b=a+r),

[
rac dr
=
b^2+ab+a^2
=
3a^2+3ar+r^2.
]

For each divisor (rmid d), this is a quadratic equation in (a), hence has at most two integer solutions.

Thus

[
#{(a,b):b^3-a^3=d}
ll 	au(|d|).
]

Summing over (dmid H),

[
oxed{
#	ext{ affine }k=4	ext{ row pairs at fixed }H
ll
sum_{dmid H}	au(|d|)
=
|H|^{o(1)}.
}
	ag{6}
]

No height-uniform Mordell input is used.

---

## 4. Non-affine case: (M(infty)) is a finite rational branch value

Assume

[
M(infty)
einfty.
]

Because

[
Minoperatorname{PGL}_2(mathbf Q),
]

we have

[
M(infty)inmathbf P^1(mathbf Q).
]

It must be one of the finite branch points of (B_-). Therefore for some (zetainmu_3),

[
-2kappa+3v^2zeta
inmathbf Q.
]

Since (kappainmathbf Q),

[
c:=v^2zetainmathbf Q.
]

Cube:

[
c^3=v^6zeta^3=Lambda_-^2.
]

Thus the integer square (Lambda_-^2) is a rational cube. Prime valuations again give

[
3mid v_ell(Lambda_-)
]

for every prime (ell). Hence

[
oxed{
Lambda_-=B^3
}
	ag{7}
]

for some (Binmathbf Z).

Now (M^{-1}inoperatorname{PGL}_2(mathbf Q)). Since (M(infty)) is finite, (M^{-1}(infty)) is also a finite rational point. It belongs to (B_+). The same argument gives

[
oxed{
Lambda_+=A^3
}
	ag{8}
]

for some (Ainmathbf Z).

So every non-affine Q-rational (k=4) alignment forces both row parameters themselves to be integral cubes.

---

## 5. Fixed exact (H) makes the non-affine case divisor-sparse

Now

[
H
=
A^3-B^3
=
(A-B)(A^2+AB+B^2).
]

Let

[
r=A-B.
]

Then (rmid H), and with (B=A-r),

[
rac Hr
=
A^2+A(A-r)+(A-r)^2
=
3A^2-3Ar+r^2.
]

For each divisor (rmid H), this is quadratic in (A), hence has at most two integer solutions.

Therefore

[
oxed{
#{(A,B)inmathbf Z^2:A^3-B^3=H}
ll
	au(|H|)
=
|H|^{o(1)}.
}
	ag{9}
]

Thus the non-affine Q-rational (k=4) lane is also divisor-sparse.

---

## 6. Consequence for characteristic-zero carrier extraction

The entire Q-rational (k=4) quotient lane is now paid **before** any generic high-genus point-count theorem is invoked.

At one fixed literal nonzero row shift (H),

[
oxed{
	ext{Q-rational }k=4
Longrightarrow
|H|^{o(1)}
	ext{ possible exact row pairs.}
}
	ag{10}
]

In the canonical heavy strip, such a bounded/subpower row menu cannot support a fixed-power excess beyond the existing baseline ledger.

This also sharpens the current absolute-shift / multicarry successor:

> if fixing an absolute one-port shift produces a characteristic-zero bounded-degree carrier and that carrier is (k=4) at the pair-potential quotient level, then it is already paid by (10).

So a genuinely new carrier obstruction must be one of:

1. (kle3), hence connected at the quotient level and already known to have full physical genus at least (3,5,7,9) by overlap type;
2. (k=4) but not Q-rational as a quotient Möbius carrier;
3. finite-field-only structure with no characteristic-zero lift.

This note does not claim that every finite-field (k=4) alignment has a rational lift.

No global `STATUS.md` / `HANDOFF.md` edit is made.
