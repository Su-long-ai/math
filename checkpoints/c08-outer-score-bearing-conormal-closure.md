# C08 checkpoint — score-bearing exceptional normals of the CP94 outer-record conormal have no surface component

**Status: PROVED target-side analogue of the center CP96 fixed-normal theorem. Scalar eighth remains OPEN only on score-free one-port normal carriers and the already-routed global synthesis branches.**

C02's outer-record conormal theorem for CP94-A fixes one physical center \(e\)
with source ports

\[
c_1=(x,y_1),\qquad c_2=(x,y_2),
\]

and writes one outer record on the live chart as

\[
s=(A,q_1,q_2).
\]

Its target ports are

\[
d_1=(A,A-q_1),\qquad d_2=(A,A-q_2).
\]

The absolute outer map is

\[
\Phi_e(s)
=
\bigl(
C(s),F_1(s),F_2(s)
\bigr)
\in\mathbf A^5,
\]

where

\[
C(s)=P_\kappa(A-q_1)+P_\kappa(A-q_2),
\qquad
F_i=(\zeta_i,\theta_i).
\]

An exceptional conormal normal with nonzero exact-score coefficient may be
normalized to

\[
\lambda=(1,\beta_1,\beta_2,\beta_3,\beta_4).
\]

The corresponding scalar critical function is

\[
\mathcal F
=
C
+\beta_1\zeta_1+\beta_2\theta_1
+\beta_3\zeta_2+\beta_4\theta_2.
\tag{1}
\]

This checkpoint proves

\[
\boxed{
\dim\operatorname{Crit}(\mathcal F)\le1
}
\tag{2}
\]

on every clean fixed-center chart.

Hence every score-bearing exceptional normal from the C02 conormal ledger is
already curve-scale and is paid by the terminal exact-curve / cross-prime
theorem if it is power-rich.

The proof is again port-separated, but the target-side asymptotics differ
from the center-side CP96 calculation.  In particular the target voltage has
cubic rather than quadratic growth; the cubic term cancels the exact pair
score only at one coefficient, and the next term is forced by the live source
gap.

---

## 1. Port separation

For one source chord

\[
c=(x,y),\qquad j=x-y\ne0,
\]

and moving target

\[
d=(A,A-q),
\]

put

\[
U(A,q)
=
P_\kappa(A-q)
+\beta\,\zeta(c,d)
+\gamma\,\theta(c,d).
\tag{3}
\]

Then

\[
\mathcal F(A,q_1,q_2)
=
U_1(A,q_1)+U_2(A,q_2),
\]

with the obvious source-port-dependent coefficients.

Every critical point satisfies

\[
\partial_{q_1}U_1=0,
\qquad
\partial_{q_2}U_2=0.
\tag{4}
\]

The \(A\)-derivative is a third equation and can only lower dimension.

Thus it suffices to prove that the two equations in (4), after clearing
denominators, have no common hypersurface component.

---

## 2. Exact target-side voltage asymptotic

For

\[
P_\kappa(T)=T^3+\kappa T
\]

write the fixed source score

\[
g=P_\kappa(x)-P_\kappa(y),
\]

and target chord score

\[
h_d=P_\kappa(A)-P_\kappa(A-q).
\]

The genuine B04 voltage is

\[
\zeta(c,d)
=
(g-h_d)\frac{q}{j-q}.
\tag{5}
\]

As \(q\to\infty\) with \(A\) and the source chord fixed,

\[
P_\kappa(A-q)
=
-q^3+3Aq^2+O(q),
\tag{6}
\]

\[
h_d
=
q^3-3Aq^2+O(q),
\]

hence

\[
\boxed{
\zeta(c,d)
=
q^3+(j-3A)q^2+O(q).
}
\tag{7}
\]

Therefore

\[
\partial_qP_\kappa(A-q)
=
-3q^2+6Aq+O(1),
\tag{8}
\]

\[
\boxed{
\partial_q\zeta
=
3q^2+2(j-3A)q+O(1).
}
\tag{9}
\]

---

## 3. The target-side quotient is bounded at infinity

Let

\[
C_c
=
P_\kappa[x,y]
=
x^2+xy+y^2+\kappa.
\]

On the standard live phase chart,

\[
jC_c\ne0.
\]

For the first B09 phase, the integrated formula gives

\[
\lambda(c,d)
=
\frac{Q_d}{C_c}-\frac qj,
\tag{10}
\]

where

\[
Q_d
=
P_\kappa[A,A-q]
=
q^2-3Aq+3A^2+\kappa.
\]

For the second phase put

\[
R=P_\kappa[A,x]
=A^2+Ax+x^2+\kappa.
\]

Then

\[
\mu(c,d)
=
\frac{
(A-x)P_\kappa[A-q,y]
-(A-q-y)R
}{
(A-x)R
}.
\tag{11}
\]

Both numerator phases are quadratic in \(q\), with nonzero leading
coefficients on the live chart.  Consequently

\[
\boxed{
\theta(c,d)
=
\frac{\lambda}{\mu}
=
\frac{R}{C_c}
+O(q^{-1}),
}
\tag{12}
\]

and

\[
\boxed{
\partial_q\theta=O(q^{-2}).
}
\tag{13}
\]

The exact first correction is

\[
\boxed{
\theta
=
\frac{R}{C_c}
-
\frac{
(A-y)R
\bigl(2A(x-y)+\kappa+x^2+2xy\bigr)
}{
(A-x)(x-y)C_c
}
\frac1q
+O(q^{-2}).
}
\tag{14}
\]

The companion exact symbolic regression verifies (10)--(14).

---

## 4. Score-bearing one-port derivative cannot vanish identically

Differentiate (3).  Using (8), (9), and (13),

\[
\partial_qU
=
3(\beta-1)q^2
+
\bigl(
6A+2\beta(j-3A)
\bigr)q
+
O(1).
\tag{15}
\]

Suppose

\[
\partial_qU(A,q)\equiv0
\]

as a rational function of \(q\) for one live fixed \(A\).

The \(q^2\) coefficient forces

\[
\beta=1.
\]

Then the \(q\) coefficient becomes

\[
6A+2(j-3A)
=
2j.
\]

Since the live source gap satisfies

\[
j\ne0,
\]

this is impossible.

Therefore

\[
\boxed{
\partial_qU(A,q)\not\equiv0
}
\tag{16}
\]

for every live fixed \(A\), uniformly in \(\gamma\).

This is the target-side replacement for CP96's source-gap leading-term
argument.

---

## 5. No common hypersurface factor across the two ports

Clear all live denominators in (4).  Let

\[
A_1(A,q_1)
\]

and

\[
A_2(A,q_2)
\]

be the resulting numerators.

Any irreducible common divisor of \(A_1\) and \(A_2\) lies in

\[
K[A,q_1]\cap K[A,q_2]
=
K[A].
\]

Thus a common hypersurface factor would be one polynomial

\[
r(A).
\]

At a live root \(A=A_0\) of \(r\),

\[
A_1(A_0,q_1)\equiv0
\]

as a polynomial in \(q_1\), contradicting (16).

Hence

\[
\boxed{
\gcd(A_1(A,q_1),A_2(A,q_2))=1
}
\tag{17}
\]

on the clean chart.

The ambient outer state has dimension three.  Therefore

\[
\dim V(A_1,A_2)\le1.
\]

Since

\[
\operatorname{Crit}(\mathcal F)
\subseteq
V(A_1,A_2),
\]

equation (2) follows.

---

## 6. Exact quotient-constant exception for score-free labels

Although not needed for the score-bearing theorem, the target-side quotient
admits a useful exact classification.

For fixed source \(c=(x,y)\), the rational function

\[
q\longmapsto\theta(c,(A,A-q))
\]

is constant in \(q\) only if the coefficient triples of the two quadratics
\(\lambda,\mu\) are proportional.

After clearing the live denominators, the two non-leading proportionality
conditions factor as

\[
(A-y)
\bigl(
2A(x-y)+\kappa+x^2+2xy
\bigr)
=0,
\tag{18}
\]

\[
(A-y)
\bigl(
3A^2-Ax+Ay+\kappa+x^2-xy
\bigr)
=0.
\tag{19}
\]

The two nontrivial factors have resultant

\[
\boxed{
3(\kappa+3x^2)(\kappa+x^2+2y^2).
}
\tag{20}
\]

Thus, for any fixed live source chord, the quotient can be gap-constant only
at a bounded list of target first-endpoint values \(A\).

The universal solution

\[
A=y
\]

is a repeated-root lane and is already excluded on the root-private carrier.

Any additional value is confined to the explicit source-exceptional factors
in (20) and, in any case, is one fixed physical root value.  Such a vertical
\(A=A_0\) lane cannot support a power-rich root-private outer family.

This will be useful if the remaining score-free conormal normals must be
classified separately.

---

## 7. Consequence for the CP94-A conormal ledger

C02 proves that every oversized CP94-A rank-drop component is supported over
a fixed projective normal \(\lambda\) for which

\[
\lambda\cdot\Phi_e
\]

has a positive-dimensional critical locus.

If the exact-score coefficient of \(\lambda\) is nonzero, normalize it to
one and apply this checkpoint.

Then the critical locus is zero-dimensional or a bounded-degree curve.

Therefore

\[
\boxed{
\text{every score-bearing exceptional outer normal is paid.}
}
\tag{21}
\]

The only fixed-normal residue is score-free:

\[
\lambda_0=0.
\]

For score-free normals with a nonzero voltage coefficient on both active
ports, the same leading-term argument already prevents a surface component.

The only delicate score-free subcase is a normal supported purely on one or
both multiplicative quotient coordinates.  Equations (18)--(20) show that
any gap-constant degeneration is confined to bounded vertical root lanes;
a full classification of mixed quotient-only critical curves is left to the
existing one-port reflection/ramification ledger.

No global STATUS.md or HANDOFF.md edit is made.
