# C4 / ℓ=2: canonical centering of the exact two-star kernel

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact principal/centered Hilbert decomposition for the two-star triple correlation in the four-star factorization. The centered kernel is positive semidefinite and has total hard-dyad trace (M^{o(1)}n^4). This does not yet justify subtracting the principal part inside the positive hollow count.

This checkpoint connects the private-(C_4) four-star factorization to the new canonical centered hard-level philosophy on main.

The exact first-two-star identity is
[
C(t,u)
:=
sum_d r(d)r(d-t)r(d-u),
]
where
[
r(d)=#{(s,s')in S^2:s-s'=d},
qquad S=P(A).
]
Previously this was bounded by
[
C(t,u)le M^{o(1)}min(R_t,R_u,R_{t-u}).
]

The new point is that (C(t,u)) itself is a Gram kernel.  It therefore has one canonical rank-one principal direction and one exact positive-semidefinite centered remainder, with no guess about which subtraction is legal.

---

## 1. Weighted chord Hilbert space

Let
[
mathcal H_r=ell^2(mathbf Z,r(d)),
]
meaning the inner product
[
langle f,gangle_r
=
sum_d r(d)f(d)overline{g(d)}.
]

For each shift (t), define
[
v_t(d)=r(d-t).
]
Then
[
oxed{
langle v_t,v_uangle_r
=
sum_d r(d)r(d-t)r(d-u)
=
C(t,u).
}
	ag{1}
]

In particular,
[
v_0=r,
]
and
[
oxed{
S_0:=|v_0|_r^2
=
sum_d r(d)^3.
}
	ag{2}
]

Also define
[
oxed{
S_t
:=
langle v_t,v_0angle_r
=
sum_d r(d)^2r(d-t).
}
	ag{3}
]

Thus (S_t) is the exact projection of the shifted chord vector onto the original chord vector in the **two-star weighted geometry**.

---

## 2. Canonical principal subtraction

Put
[
a_t=rac{S_t}{S_0},
qquad
v_t^circ=v_t-a_t v_0.
	ag{4}
]
Then
[
langle v_t^circ,v_0angle_r=0.
]

Define
[
oxed{
C^circ(t,u)
=
C(t,u)-rac{S_tS_u}{S_0}.
}
	ag{5}
]

A direct expansion gives
[
oxed{
C^circ(t,u)
=
langle v_t^circ,v_u^circangle_r.
}
	ag{6}
]

Therefore for every finite level set (T),
[
oxed{
(C^circ(t,u))_{t,uin T}
	ext{ is positive semidefinite.}
}
	ag{7}
]

The exact two-star kernel decomposes as
[
oxed{
C(t,u)
=
rac{S_tS_u}{S_0}
+
C^circ(t,u).
}
	ag{8}
]

This is the unique orthogonal rank-one subtraction along the original chord vector in the weighted space naturally produced by the four-star formula.

---

## 3. The weighted principal coefficient tracks the original hard level

Let
[
L=max_{d
e0}r(d)=M^{o(1)}
]
on the usual nonzero cubic chord support.

Since (r(d)) is a nonnegative integer, on its support
[
r(d)le r(d)^2le Lr(d).
]
Hence
[
oxed{
R_t
le
S_t
le
L R_t,
}
	ag{9}
]
up to the already-separated zero-difference terms.

Similarly,
[
oxed{
R_0
le
S_0
le
L R_0.
}
	ag{10}
]

Consequently
[
oxed{
L^{-1}rac{R_t}{R_0}
le
a_t
le
Lrac{R_t}{R_0}.
}
	ag{11}
]

Thus on a hard dyad (R_tasymp U), the weighted two-star principal projection has exactly the same polynomial scale as the original hard-level projection.  The difference is only subpower.

So the principal term in (8) is not an artificial new component; it is the normalization-forced high-level direction in the literal two-star geometry.

---

## 4. Diagonal centered mass on a hard dyad

The diagonal is
[
C^circ(t,t)
=
|v_t^circ|_r^2
le
|v_t|_r^2
=
sum_d r(d)r(d-t)^2.
]
Using
[
r(d-t)^2le Lr(d-t),
]
we obtain
[
oxed{
C^circ(t,t)
le
L R_t.
}
	ag{12}
]

For a hard dyad
[
mathcal T_U={t:R_tasymp U},
]
therefore
[
sum_{tinmathcal T_U}C^circ(t,t)
le
Lsum_{tinmathcal T_U}R_t
le
Lsum_tR_t.
]
Since
[
sum_tR_tle n^4
]
in the original scalar bookkeeping,
[
oxed{
operatorname{tr}
(C^circ|_{mathcal T_U})
le
M^{o(1)}n^4.
}
	ag{13}
]

This bound is uniform in (U).

It is a genuine centered-energy statement: no lower bound analogous to the hard-level rank-one Cauchy obstruction is built into (13).

---

## 5. Exact relation to the four-star factorization

For fixed switch levels ((t_0,t_1,t_2)), the first two star factors satisfy
[
sum_{x,y}
T(x,y)T(y+t_2,x+t_1)
=
C(t_1,t_2).
	ag{14}
]

Hence (8) gives the exact decomposition
[
oxed{
sum_{x,y}
T(x,y)T(y+t_2,x+t_1)
=
rac{S_{t_1}S_{t_2}}{S_0}
+
C^circ(t_1,t_2).
}
	ag{15}
]

The remaining two star factors still contain (t_0).  Therefore (15) is not by itself a decomposition of the entire positive hollow count.

The subtraction becomes legal only after the four-star count has been routed into a Hilbert/operator expression in which the first-two-star kernel appears as the Gram factor (1).  Replacing the positive summand in (14) pointwise by (C^circ) would be the same normalization error already ruled out on the long branch.

---

## 6. Perfect-difference diagnostic

The Singer perfect-difference no-go is especially informative here.

Let (G) have size (N) and
[
r(d)=1_{d
e0}.
]
Then
[
S_0=N-1,
qquad
S_t=N-2
quad(t
e0).
]

For distinct nonzero (t,u) with (t
e u),
[
C(t,u)=N-3.
]
Therefore
[
oxed{
C^circ(t,u)
=
N-3-rac{(N-2)^2}{N-1}
=
-rac1{N-1}.
}
	ag{16}
]

On the diagonal,
[
oxed{
C^circ(t,t)
=
N-2-rac{(N-2)^2}{N-1}
=
rac{N-2}{N-1}.
}
	ag{17}
]

Thus the support-level countermodel which has
[
asymp n^6
]
hollow (C_4)'s and maximally high scalar levels has a centered two-star kernel of only identity-matrix scale:
[
C^circ
=
I+O(N^{-1})
]
on the nonzero shifts, up to the harmless exact constants above.

So the full factor-(n) Singer obstruction lives almost entirely in the rank-one principal term of (8).

This is strong evidence that the correct cubic short-branch theorem should be formulated after principal subtraction, not as another positive support incidence estimate.

---

## 7. Comparison with the main centered hard-level kernel

Main now uses
[
K^circ(t,u)
=
R_{u-t}-rac{R_tR_u}{R_0},
]
the Gram kernel obtained by centering translated chord vectors in ordinary (ell^2).

The kernel here is different:
[
C^circ(t,u)
=
C(t,u)-rac{S_tS_u}{S_0},
]
because the four-star factorization inserts one extra factor (r(d)).

The distinction is necessary.  (C^circ) is the canonical centered kernel for the **actual C4 two-star measure**, while (K^circ) is canonical for the long two-center common-level measure.

They agree in the perfect-difference model up to the expected normalization, but neither should be substituted for the other in the real proof.

---

## 8. New short-branch target

The switch-closed private-(C_4) residual now has two independently centered structures:

1. the label side:
   [
   mathcal A_{m Ceva}
   =
   delta_p,mathbf1otimesmathbf1
   +
   mathcal A_{m Ceva}^circ,
   ]
   with the principal (PGL_2) mode already fifth-scale;

2. the literal two-star scalar side:
   [
   C(t,u)
   =
   rac{S_tS_u}{S_0}
   +
   C^circ(t,u),
   ]
   with (C^circ) positive semidefinite and hard-dyad trace bounded by (13).

The highest-value next theorem is therefore a **double-centered C4 contraction**: route the four-star/Ceva count to an operator expression in which

- the (PGL_2) principal mode is paid separately;
- the two-star rank-one scalar direction is paid/routed separately;
- the surviving term couples
  [
  mathcal A_{m Ceva}^circ
  quad	ext{to}quad
  C^circ.
  ]

A proof that centers only one side still permits the other normalization-forced principal geometry.

This target is compatible with the latest unified centered main frontier and, unlike an abstract score-support estimate, it already destroys the Singer no-go at the correct Hilbert level.

**Main scalar theorem remains OPEN.**


---

## 9. Fourier form: the centered two-star kernel is a covariance on a triangle measure

Let
[
widehat r(alpha)
=
sum_d r(d)e(alpha d)
=
|S(alpha)|^2,
qquad
S(alpha)=sum_{xin A}e(alpha P(x)).
	ag{18}
]

Because (r(d)=r(-d)), (widehat r) is real and nonnegative.

Fourier inversion in (1) gives
[
oxed{
C(t,u)
=
int_{mathbb T^2}
widehat r(alpha)
widehat r(eta)
widehat r(alpha-eta),
e(-alpha t),
e(+eta u),
dalpha,deta.
}
	ag{19}
]

At (t=u=0), the right side is
[
S_0=sum_d r(d)^3.
]
Hence define the probability measure
[
oxed{
d
u(alpha,eta)
=
rac{
|S(alpha)|^2
|S(eta)|^2
|S(alpha-eta)|^2
}{S_0}
,dalpha,deta.
}
	ag{20}
]

Then
[
oxed{
rac{C(t,u)}{S_0}
=
mathbb E_
u
left[
e(-alpha t),
overline{e(-eta u)}
ight].
}
	ag{21}
]

By symmetry of (
u) in (alpha,eta),
[
a_t=rac{S_t}{S_0}
=
mathbb E_
u e(-alpha t)
=
mathbb E_
u e(-eta t).
	ag{22}
]

Define the centered coordinate characters
[
psi_t^{(1)}(alpha,eta)
=
e(-alpha t)-a_t,
]
[
psi_t^{(2)}(alpha,eta)
=
e(-eta t)-a_t.
	ag{23}
]

Equation (5) is therefore exactly
[
oxed{
rac{C^circ(t,u)}{S_0}
=
mathbb E_
u
left[
psi_t^{(1)}
overline{psi_u^{(2)}}
ight].
}
	ag{24}
]

So the literal C4 two-star centered kernel is a centered cross-covariance under the **triangle spectral measure** (20).

The positivity in (7) is already guaranteed by the physical Gram representation. Equivalently, the integral kernel
[
widehat r(alpha)^{1/2}
widehat r(eta)^{1/2}
widehat r(alpha-eta)
]
is positive in the required paired Fourier geometry because its Fourier coefficients are the nonnegative multiplicities (r(d)).

---

## 10. Relation to the main (mu)-measure

Main's centered hard-level kernel uses
[
dmu(alpha)
=
rac{|S(alpha)|^4}{R_0},dalpha.
]

The C4 measure here is genuinely different:
[
d
u(alpha,eta)
propto
|S(alpha)|^2|S(eta)|^2|S(alpha-eta)|^2,dalpha deta.
]

This is not a defect.  It records one extra physical chord multiplicity in the two-star factorization.

The two measures are linked by the same basic cubic exponential sum and should be viewed as the one-edge and triangle-level spectral measures:

- (mu) controls one translated chord vector against itself;
- (
u) controls two translated chord vectors with one common physical chord.

Thus a unified centered proof should not force (C^circ) into the (mu)-covariance formula.  It should retain the natural triangle measure (
u) on the short branch.

---

## 11. Operator target in triangle-frequency form

The double-centered C4 successor can now be stated more concretely.

After paying the principal (PGL_2) label mode and the weighted scalar rank-one mode, seek a contraction in which the remaining switch variables enter through
[
psi_{t_i}^{(1)},qquad
psi_{t_j}^{(2)}
]
in (L^2(
u)), while the Cayley labels are acted on by
[
mathcal A_{m Ceva}^circ.
]

The target is therefore a **triangle-frequency / centered-Ceva bilinear estimate**, not an independent finite-field incidence theorem:
[
oxed{
	ext{centered scalar covariance under }
u
quad	imesquad
	ext{centered }PGL_2	ext{ Ceva operator}.
}
	ag{25}
]

This formulation simultaneously keeps

- the exact cubic score provenance through (|S|^2);
- the common physical chord through the (|S(alpha-eta)|^2) factor;
- the scalar principal subtraction;
- the nonprincipal Ceva label geometry.

It is the first centered formulation in which the Singer support model is already small on the scalar side and the (PGL_2) trivial representation is already removed on the label side.
