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


---

## 12. The triangle measure defines a reversible positive Markov operator

Write
[
h(alpha)=widehat r(alpha)=|S(alpha)|^2
]
and
[
q(alpha)
=
int_{mathbb T}
h(eta)h(alpha-eta),deta.
	ag{26}
]
By Fourier convolution,
[
q=widehat{r^2}.
]
Since (r) is positive definite and (r^2) is its Schur square, (qge0).

The first marginal of (
u) is
[
oxed{
dpi(alpha)
=
rac{h(alpha)q(alpha)}{S_0},dalpha.
}
	ag{27}
]

On the support (q(alpha)>0), define
[
oxed{
(Pf)(alpha)
=
rac1{q(alpha)}
int_{mathbb T}
h(eta)h(alpha-eta)f(eta),deta.
}
	ag{28}
]
On the null set (q=0), define (P) arbitrarily.

Then
[
P1=1.
]
Moreover
[
pi(alpha)P(alpha,deta)
=
rac{
h(alpha)h(eta)h(alpha-eta)
}{S_0}
,dalpha,deta
=
d
u(alpha,eta),
	ag{29}
]
which is symmetric in (alpha,eta).

Hence
[
oxed{
P
	ext{ is a reversible self-adjoint Markov operator on }L^2(pi).
}
	ag{30}
]

---

## 13. Positivity and exact spectral normal form

Conjugate (P) from (L^2(pi)) to ordinary Haar (L^2).
Its symmetric kernel is
[
widetilde P(alpha,eta)
=
h(alpha-eta)
sqrt{
rac{h(alpha)h(eta)}
{q(alpha)q(eta)}
}.
	ag{31}
]

Let (C_h) be convolution by the kernel (h(alpha-eta)).
Its Fourier eigenvalues are exactly
[
r(d)ge0.
]
Therefore
[
C_hge0.
]

Equation (31) gives the operator factorization
[
oxed{
widetilde P
=
D_{sqrt{h/q}},
C_h,
D_{sqrt{h/q}}.
}
	ag{32}
]

Consequently
[
oxed{
Pge0.
}
	ag{33}
]

Since (P) is also Markov and self-adjoint,
[
oxed{
sigma(P)subset[0,1].
}
	ag{34}
]

The constant function is the principal eigenfunction:
[
P1=1.
]
Let
[
Pi f=left(int f,dpiight)1.
]
Then the centered Markov operator
[
oxed{
P^circ=P-Pi
}
	ag{35}
]
satisfies
[
oxed{
0le P^circle I
quad	ext{on }1^perp.
}
	ag{36}
]

No spectral-gap claim is made; the point is the exact normalization and positivity.

---

## 14. The centered two-star kernel is the character compression of (P^circ)

For
[
chi_t(alpha)=e(alpha t),
]
detailed balance gives
[
langlechi_t,Pchi_uangle_{L^2(pi)}
=
rac{C(t,u)}{S_0}
	ag{37}
]
with the fixed Fourier convention of (19).

Also
[
langlechi_t,1angle_pi=a_t.
]
Therefore
[
oxed{
leftlangle
chi_t-a_t,,
P^circ(chi_u-a_u)
ightangle_pi
=
rac{C^circ(t,u)}{S_0}.
}
	ag{38}
]

Thus (C^circ) is not merely some PSD matrix attached to the hard levels.
It is the compression, to the exact scalar characters, of one canonical positive contraction (P^circ).

This gives the sharp operator normalization
[
oxed{
|P^circ|_{2	o2}le1.
}
	ag{39}
]

---

## 15. Why this is the right partner for centered Ceva

Normalize the distinct-triple (PGL_2) Ceva adjacency by its degree (p^2).
Its principal eigenvalue is (1), while every nontrivial singular value is
[
le rac1p.
]

After removing the trivial representation, write the normalized label operator as
[
mathsf A_{m Ceva}^circ,
qquad
|mathsf A_{m Ceva}^circ|le p^{-1}.
	ag{40}
]

The scalar two-star side now has the equally canonical centered contraction
[
P^circ,
qquad
|P^circ|le1.
	ag{41}
]

Therefore, **if** the physical hollow/Ceva count can be routed without loss into the tensor/composed double-centered operator
[
P^circotimesmathsf A_{m Ceva}^circ
]
(or a compression thereof), its normalized nonprincipal norm is automatically
[
oxed{
|P^circotimesmathsf A_{m Ceva}^circ|
le
p^{-1}.
}
	ag{42}
]

At the root-scale measuring prime (pasymp n), (42) is exactly the missing one-power scale.

The remaining difficulty is therefore no longer a conjectural scalar spectral gap.  It is a **placement theorem**:

> route the true four-star, switch-weighted, hollow physical count into the product/compression of the already-normalized centered scalar operator (P^circ) and the already-normalized centered Ceva operator, while preserving the actual score and root-role masks.

This is strictly sharper than asking for an additional (n^{-1}) estimate on either side separately.


---

## 16. Double-centering has a four-term ledger; one cross term must not be skipped

The phrase “double-centered contraction” must be interpreted literally.

On the scalar two-star side,
[
C=C_{m prin}+C^circ,
qquad
C_{m prin}(t,u)=rac{S_tS_u}{S_0}.
	ag{43}
]

On the normalized label side,
[
mathsf A_{m Ceva}
=
Pi_{m lab}
+
mathsf A_{m Ceva}^circ,
	ag{44}
]
where (Pi_{m lab}) is the trivial-representation projector and
[
|mathsf A_{m Ceva}^circ|le p^{-1}.
]

Any exact physical placement of the product has four contributions:
[
oxed{
egin{array}{c|c}
	ext{scalar} & 	ext{label}\ hline
C_{m prin} & Pi_{m lab}\
C^circ & Pi_{m lab}\
C_{m prin} & mathsf A_{m Ceva}^circ\
C^circ & mathsf A_{m Ceva}^circ
end{array}
}
	ag{45}
]

The first two rows have **label-principal** output.  The existing exact
score--Ceva factorization already pays the whole label-principal physical
count at fifth scale before any scalar centering.  Therefore no new estimate
is required for those two pieces.

The last row is the desired genuinely double-centered term and is compatible
with the norm product (42), once the physical axes are correctly placed.

The third row,
[
oxed{
C_{m prin}	imesmathsf A_{m Ceva}^circ,
}
	ag{46}
]
is a distinct normalization-sensitive cross term.

It may be easier than the fully centered term because (C_{m prin}) is
rank one in the two switch variables, but it is **not** automatically zero
and is not paid merely by saying that the scalar principal direction has been
identified.

Thus a complete short-branch closure needs either:

1. a direct target-scale bound for (46); or
2. an operator placement in which the scalar rank-one projector commutes with
   / is orthogonal to the centered Ceva output; or
3. an exact physical inverse showing that a large (46) component lies on an
   already-paid characteristic-zero carrier.

This is the remaining principal/centered bookkeeping obligation.

---

## 17. Why the Singer diagnostic still supports this ledger

In the perfect-difference model,
[
C^circ
]
is essentially identity scale, while
[
C_{m prin}
]
contains almost the whole (N)-sized two-star mass.

Therefore a proof which controlled only
[
C^circ	imesmathsf A_{m Ceva}^circ
]
but ignored (46) could still leave the entire support-level Singer
obstruction in the scalar-principal direction.

The four-term ledger (45) is therefore not cosmetic: it is required by the
known adversarial model.


---

## 18. No-go: abstract character synthesis loses exactly the Ceva (p^{-1})

The norm bound
[
|P^circ|le1
]
does **not** allow one to replace the physical switch variables by an arbitrary
(ell^2) vector of exact levels and then tensor with the Ceva expander.

Let
[
E:ell^2(mathbf Z)	o L^2(pi)
]
be the formal character synthesis map
[
(Ea)(alpha)
=
sum_t a_t e(alpha t).
	ag{47}
]

Because (pi) has Haar density
[
w(alpha)
=
rac{h(alpha)q(alpha)}{S_0},
]
Fourier conjugation shows
[
oxed{
|E|_{2	o2}^2
=
|w|_{L^infty}.
}
	ag{48}
]

At the zero frequency,
[
h(0)=|S(0)|^2=n^2,
]
and
[
q(0)
=
int h(eta)^2,deta
=
R_0.
]
Hence
[
oxed{
w(0)
=
rac{n^2R_0}{S_0}.
}
	ag{49}
]

Using
[
R_0le S_0le LR_0,
qquad L=M^{o(1)},
]
we obtain
[
oxed{
M^{-o(1)}n^2
le
|E|^2
le
n^2.
}
	ag{50}
]

Thus
[
oxed{
|E|
=
n^{1-o(1)}.
}
	ag{51}
]

This is exactly the scale which would cancel the normalized Ceva gain
[
p^{-1}asymp n^{-1}
]
at a root-scale measuring prime.

Therefore the abstract composition
[
E^*P^circ Eotimesmathsf A_{m Ceva}^circ
]
is normalization-sharp and is **not** a proof of the missing one power.

The same warning applies to (P) with its principal direction included.

---

## 19. What must replace the abstract synthesis map

The physical six-root placement of
`c4-l2-switch-triangle-frequency-placement.md`
is stronger than (47): each of the three Fourier factors is generated by
two designated actual root roles, and the full state is completed with bounded
Schur multiplicity.

A valid closure must therefore keep the role-separated root Fourier maps
before collapsing them to the exact-level character family.

Equivalently, the missing theorem is now:

> prove that the **physical role Fourier analysis map**, after the appropriate
> principal scalar component is separated, has only (M^{o(1)}) loss into
> the triangle Markov space when coupled to the centered Ceva label operator.

The (n)-sized peak in (49) is the common zero-frequency/root-count mode.
Any successful proof must remove, cancel or route that mode physically; it
cannot be hidden inside the statement (|P^circ|le1).

This no-go explains exactly why the earlier six-frequency pointwise Ceva
estimate was normalization-sharp.
