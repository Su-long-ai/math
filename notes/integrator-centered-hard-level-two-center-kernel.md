# Main integrator — canonical principal subtraction for the hard-level two-center kernel

**Status: PROVED exact Hilbert decomposition / corrected two-center target. The unrestricted scalar eighth and long-necklace startup remain OPEN.**

The positive two-center TT* checkpoint
`notes/integrator-long-startup-two-center-ttstar.md`
reduces common hard-level paths to the scalar kernel
[
R_{t'-t}.
]
Its normalization correction shows that the bare positive correlation
[
sum_{t,t'inmathcal T_U}R_{t'-t}
]
is forced to be large by the definition (R_tasymp U), so it cannot be the
missing saving.

There is, however, a canonical exact subtraction: project the translates of
the original chord multiplicity vector away from the original vector itself.
This removes **exactly** the normalization-forced rank-one component and
nothing else.

The resulting kernel
[
oxed{
K^circ(t,t')
=
R_{t'-t}-rac{R_tR_{t'}}{R_0}
}
]
is the correct centered hard-level covariance.  It is the scalar-layer analogue
of the already-paid principal mode in the C4 PGL2/Ceva decomposition.

---

## 1. Original chord multiplicity as a Hilbert vector

Let
[
r(s)=#{(x,y)in A^2:P(x)-P(y)=s},
]
with the usual nonzero/live-role convention where needed, and put
[
R_Delta
=
sum_s r(s)r(s-Delta).
]

Work in
[
mathcal H=ell^2(mathbf Z).
]
For an integer shift (t), define
[
(v_t)(s)=r(s-t).
]
Then
[
oxed{
langle v_t,v_{t'}angle
=
R_{t'-t}.
}
	ag{1}
]

In particular
[
v_0=r,qquad
|r|_2^2=R_0,
]
and
[
oxed{
langle v_t,rangle=R_t.
}
	ag{2}
]

Thus the fact that (t) is a hard scalar level is literally a large projection
of the translated chord vector (v_t) onto the original chord vector (r).

---

## 2. Remove the forced principal direction exactly

Define
[
oxed{
v_t^circ
=
v_t-rac{R_t}{R_0}r.
}
	ag{3}
]
Then
[
langle v_t^circ,rangle=0.
]

Its Gram kernel is
[
egin{aligned}
langle v_t^circ,v_{t'}^circangle
&=
R_{t'-t}
-rac{R_tR_{t'}}{R_0}
-rac{R_tR_{t'}}{R_0}
+rac{R_tR_{t'}}{R_0}\
&=
oxed{
R_{t'-t}-rac{R_tR_{t'}}{R_0}.
}
end{aligned}
	ag{4}
]

Put
[
oxed{
K^circ(t,t')
:=
R_{t'-t}-rac{R_tR_{t'}}{R_0}.
}
	ag{5}
]

This kernel is not pointwise positive, but the matrix
[
(K^circ(t,t'))_{t,t'in T}
]
is positive semidefinite for every finite level set (T), because it is a
Gram matrix.

---

## 3. Exact decomposition of the hard-level correlation

For any finite (T),
[
sum_{t,t'in T}R_{t'-t}
=
left|sum_{tin T}v_tight|_2^2.
]
Using (3) and orthogonality to (r),
[
oxed{
sum_{t,t'in T}R_{t'-t}
=
rac{left(sum_{tin T}R_tight)^2}{R_0}
+
left|sum_{tin T}v_t^circight|_2^2.
}
	ag{6}
]

Equivalently,
[
oxed{
sum_{t,t'in T}K^circ(t,t')
=
left|sum_{tin T}v_t^circight|_2^2
=
sum_{t,t'in T}R_{t'-t}
-rac{(sum_{tin T}R_t)^2}{R_0}.
}
	ag{7}
]

The Cauchy lower bound from the TT* correction is exactly the first term in
(6).  No additional mysterious positive obstruction is hidden there.

For a hard dyad (T=mathcal T_U), (R_tasymp U), so the forced term is
[
asymp
rac{U^2|mathcal T_U|^2}{R_0}.
	ag{8}
]

---

## 4. Why this is the correct analogue of the C4/Ceva principal subtraction

On the private C4 tangent-critical branch, A1 proves
[
mathcal A_{m Ceva}
=
delta_p,mathbf 1otimesmathbf 1
+
mathcal A_{m Ceva}^circ,
]
and the principal term is already fifth-scale.  The only surviving C4 problem
is the centered score-label contraction.

Equation (6) gives the exact scalar-layer analogue:

[
oxed{
	ext{hard-level common-path Gram}
=
	ext{forced rank-one scalar projection}
+
	ext{centered two-center Gram}.
}
]

Therefore the repeated “exactly one (n)” gap on the C4 and long-necklace
branches is not merely numerology.  Both frontiers have now been reduced to
a centered Gram after an explicit rank-one principal mode has been isolated.

This does **not** identify the two kernels or prove a common operator theorem.
It identifies the correct normalization on both sides.

---

## 5. Centered hard-level target

Define
[
oxed{
mathcal C_U^circ
=
sum_{t,t'inmathcal T_U}
K^circ(t,t')
=
left|
sum_{tinmathcal T_U}v_t^circ
ight|_2^2.
}
	ag{9}
]

Unlike the bare
[
mathcal C_U=sum R_{t'-t},
]
there is no hard-level Cauchy lower forcing
(mathcal C_U^circ) to contain
(U^2|mathcal T_U|^2/R_0): that entire contribution has been removed
exactly.

Thus a meaningful two-center saving theorem may now aim at a centered
quantity comparable to (9), **provided the positive startup count is first
routed through a transform in which the principal piece is separately paid**.

One must not simply replace (R_{t'-t}) by (K^circ(t,t')) inside a
positive path count; the latter is signed entrywise.  The subtraction is legal
only at the Hilbert/operator stage.

---

## 6. Physical interpretation on parallel private chains

Take two hard levels (t,t') supporting the same actual startup shore path.
The corresponding parallel witness chains generate the genuine S4 ladder from
`notes/integrator-parallel-ladder-s4-b09-holonomy.md`,
at common vertical scalar
[
Delta=t'-t.
]

The positive common-edge multiplicity is controlled by (R_Delta).
Equation (5) says that its canonical centered counterpart is
[
R_Delta-rac{R_tR_{t'}}{R_0}.
]

Hence the live two-center signed question is:

> after the real holes, broad ordinary-defect labels and nonlinear ladder
> holonomy are retained, can the common-path transform see the centered
> covariance (K^circ(t,t')) rather than the rank-one hard-level
> projection?

This is exactly where B09/Kummer or switch-weighted score-Ceva cancellation
can matter.  A purely positive Cauchy step cannot.

---

## 7. Spectral inverse alternative

If
[
mathcal C_U^circ
]
is itself very large, then the centered translated vectors
[
{v_t^circ:tinmathcal T_U}
]
have a large coherent sum inside (r^perp).

This is a precise effective-rank / coherent-mode inverse statement, not the
old tautology that every hard (v_t) correlates with (r).

So the next dichotomy can be typed as:

1. **centered-small:** use a two-center Hilbert contraction before positive
   synthesis;
2. **centered-large:** extract a nonprincipal coherent direction in
   (r^perp), then test it against the actual full-label / B09 / Ceva
   physical coordinates.

This is the same form of inverse needed by the signed branch after the
principal Fourier/Mellin modes are removed.

---

## 8. Guardrail

Do not infer
[
mathfrak S_U
ll
(mathcal C_U^circ)^{1/2}
]
from the positive TT* count.  Such a replacement would be an illegal
subtraction inside a nonnegative path count.

The value of (5)--(9) is to identify the only centered two-center object worth
feeding into a **signed/operator** proof.

**Main scalar theorem remains OPEN.**


---

## 9. Fourier form: the centered kernel is covariance under the exact switch measure

Let
[
S(alpha)=sum_{xin A}e(alpha P(x)).
]
The chord multiplicity sequence has Fourier transform
[
widehat r(alpha)=|S(alpha)|^2,
]
and hence
[
R_t
=
int_{mathbb T}|S(alpha)|^4e(-alpha t),dalpha.
	ag{10}
]

Since
[
R_0=int_{mathbb T}|S(alpha)|^4,dalpha,
]
define the probability measure
[
oxed{
dmu(alpha)
=
rac{|S(alpha)|^4}{R_0},dalpha.
}
	ag{11}
]

Then for every exact scalar (t),
[
oxed{
m_t:=rac{R_t}{R_0}
=
mathbb E_mu e(-alpha t).
}
	ag{12}
]

Moreover
[
egin{aligned}
rac{K^circ(t,t')}{R_0}
&=
rac{R_{t'-t}}{R_0}
-rac{R_tR_{t'}}{R_0^2}\
&=
mathbb E_mu
left[
e(-alpha t)overline{e(-alpha t')}
ight]
-
m_toverline{m_{t'}}.
end{aligned}
]
Thus
[
oxed{
rac{K^circ(t,t')}{R_0}
=
operatorname{Cov}_mu
left(
e(-alpha t),e(-alpha t')
ight).
}
	ag{13}
]

For a hard level set (T),
[
oxed{
rac1{R_0}sum_{t,t'in T}K^circ(t,t')
=
operatorname{Var}_mu
left(
sum_{tin T}e(-alpha t)
ight).
}
	ag{14}
]

So the centered two-center problem is literally a weighted Fourier variance,
not merely an abstract Gram subtraction.

---

## 10. Exact match with the A1 switch-weighted Ceva measure

The current private-C4 switch-weighted score--Ceva checkpoint inserts
[
W_i(t)=R_t/U.
]
Its Fourier transform is
[
widehat W_i(alpha)
=
rac{|S(alpha)|^4}{U}.
]

Using (11),
[
oxed{
widehat W_i(alpha),dalpha
=
rac{R_0}{U},dmu(alpha).
}
	ag{15}
]

Therefore the three switch-frequency integrations in A1's centered
(PGL_2) contraction are three copies of **exactly the same measure (mu)**
whose covariance kernel is (13).

This gives a precise A1/A2 identification:

* A1's three real switch weights sample phases under (mu);
* A2's hard-level principal component is the (mu)-mean (m_t);
* A2's corrected two-center kernel is the (mu)-covariance after that mean
  is removed.

Thus the repeated one-power gap on the two branches is governed by the same
weighted Fourier probability space.

No equality between the remaining physical operators is claimed, but any
unified theorem should now be formulated over ((mathbb T,mu)), not with
independent ad hoc scalar frequencies.

---

## 11. Centered phase variables

For each exact scalar (t), define
[
oxed{
psi_t(alpha)
=
e(-alpha t)-m_t.
}
	ag{16}
]
Then
[
mathbb E_mupsi_t=0
]
and
[
oxed{
K^circ(t,t')
=
R_0,
mathbb E_mu
left[
psi_t(alpha)overline{psi_{t'}(alpha)}
ight].
}
	ag{17}
]

This is the canonical phase to retain when a hard-level/switch weight is fed
into a centered physical operator.

The raw phase (e(-alpha t)) contains the already-forced principal
projection.  Counting that principal part a second time is precisely the
normalization error exposed by the positive TT* correction.

---

## 12. Updated unified target

The most economical common formulation of the A1/A2 residual is now:

> keep the physical score/Ceva or parallel-ladder operator intact, replace
> the scalar switch factors by the centered variables (psi_t) only after
> the corresponding principal contribution has been separately paid, and
> prove the missing one-power contraction in (L^2(mu)).

On the C4 branch the principal (PGL_2) mode is already fifth-scale.
On the long branch the positive principal scalar projection is known to be
large and cannot be discarded; it must be routed to a separately paid
positive/principal term before (17) can be used.

This is a normalization-correct bridge between the two P0s.
