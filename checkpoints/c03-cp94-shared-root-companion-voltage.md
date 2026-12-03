# C03 checkpoint 133 — correct shared-root companion B04 coupling in four-divisor coordinates

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED exact CP94 shared-root voltage coupling, replacing the retracted CP94 use of checkpoint 130. Scalar eighth remains OPEN.

C03 checkpoint 132 corrects the CP94 role geometry.

For one fixed center record, the two source ports are
\[
p_L=(x,y),
\qquad
p_R=(x,z),
\]
sharing the positive root \(x\).

For one outer record, the two target ports are
\[
q_L=(a,c),
\qquad
q_R=(a,d),
\]
sharing the positive root \(a\).

Define the directed cubic score defects
\[
D_L
=
P(x)-P(y)-P(a)+P(c),
\tag{1}
\]
\[
D_R
=
P(x)-P(z)-P(a)+P(d).
\tag{2}
\]

Then the exact shared-root identity is
\[
\boxed{
D_L-D_R
=
\bigl(P(z)-P(y)\bigr)
-
\bigl(P(d)-P(c)\bigr).
}
\tag{3}
\]

Put the fixed center lower-chord score
\[
\Omega_e
=
P(z)-P(y).
\tag{4}
\]

For the outer lower binary pair define its oriented odd score
\[
\Omega_{\rm low}(R)
=
P(d)-P(c).
\tag{5}
\]

Then
\[
\boxed{
D_R
=
D_L-\Omega_e+\Omega_{\rm low}(R).
}
\tag{6}
\]

Thus the two port score defects are not independent: the entire difference
between them is carried by one fixed center scalar and one explicit
lower-pair odd score.

Now write the source gaps
\[
j_L=x-y,
\qquad
j_R=x-z,
\]
and target gaps
\[
r_L=a-c,
\qquad
r_R=a-d.
\]

The physical B04 voltages satisfy
\[
\zeta_L
=
D_L\frac{r_L}{j_L-r_L},
\tag{7}
\]
\[
\zeta_R
=
D_R\frac{r_R}{j_R-r_R}.
\tag{8}
\]

Recover
\[
D_L
=
\zeta_L\frac{j_L-r_L}{r_L}
\]
from (7) and insert it into (6)--(8).  This gives the exact companion formula
\[
\boxed{
\zeta_R
=
\left(
\zeta_L\frac{j_L-r_L}{r_L}
-\Omega_e
+\Omega_{\rm low}(R)
\right)
\frac{r_R}{j_R-r_R}.
}
\tag{9}
\]

Equation (9) is the correct CP94 same-record B04 coupling.

It uses the actual shared-root role dictionary and replaces checkpoint
130's invalid complementary-defect identity.

---

## 1. Explicit divisor form of the target gaps

Work in the depressed cubic coordinate
\[
P_\kappa(T)=T^3+\kappa T.
\]

For one outer record the transformed upper binary pair is
\[
A=\frac{\sigma+\epsilon\Delta_\sigma}{2},
\qquad
B=\frac{\sigma-\epsilon\Delta_\sigma}{2},
\]
and the lower pair is
\[
C=\frac{\tau+\eta\Delta_\tau}{2},
\qquad
D=\frac{\tau-\eta\Delta_\tau}{2},
\]
with fixed role signs
\[
\epsilon,\eta\in\{\pm1\}.
\]

The CP94 target chords are
\[
q_L=(A,C),
\qquad
q_R=(A,D).
\]

Hence
\[
\boxed{
r_L
=
\frac{
\sigma-\tau
+\epsilon\Delta_\sigma
-\eta\Delta_\tau
}{2},
}
\tag{10}
\]
\[
\boxed{
r_R
=
\frac{
\sigma-\tau
+\epsilon\Delta_\sigma
+\eta\Delta_\tau
}{2}.
}
\tag{11}
\]

In particular,
\[
r_R-r_L=\eta\Delta_\tau.
\tag{12}
\]

The translated outer record has the primed analogues.

---

## 2. Explicit lower-pair odd score

Let
\[
\delta_\tau=\eta\Delta_\tau.
\]

Then
\[
C=\frac{\tau+\delta_\tau}{2},
\qquad
D=\frac{\tau-\delta_\tau}{2}.
\]

For
\[
P_\kappa(T)=T^3+\kappa T,
\]
\[
P_\kappa(D)-P_\kappa(C)
=
(D-C)
\left(
D^2+DC+C^2+\kappa
\right).
\]

Now
\[
D-C=-\delta_\tau,
\]
and
\[
D^2+DC+C^2
=
\frac{3\tau^2+\delta_\tau^2}{4}.
\]

Therefore
\[
\boxed{
\Omega_{\rm low}(R)
=
-\eta\Delta_\tau
\left(
\frac{3\tau^2+\Delta_\tau^2}{4}
+\kappa
\right).
}
\tag{13}
\]

Since
\[
\Delta_\tau^2=\Lambda(S-h),
\]
this is an explicit bounded-degree expression in the four-divisor normal
form.

For a general original cubic, use the fixed inverse affine change of
variables; only fixed nonzero scaling/translation constants are introduced.

---

## 3. Companion additive derivative across a translated record pair

Take one fixed nonresonant exact translation
\[
R\longmapsto R',
\qquad
U\ne0,\pm h.
\]

Write
\[
B
=
\zeta_L(R')-\zeta_L(R)
\tag{14}
\]
for the fixed additive coordinate of the heavy first-port derivative.

Define
\[
A_L(R)
=
\frac{j_L-r_L}{r_L},
\qquad
A_R(R)
=
\frac{r_R}{j_R-r_R}.
\tag{15}
\]

Then (9) becomes
\[
\zeta_R(R)
=
A_R(R)
\left(
A_L(R)\zeta_L(R)
-\Omega_e
+\Omega_{\rm low}(R)
\right).
\tag{16}
\]

For the translated record,
\[
\zeta_L(R')=\zeta_L(R)+B.
\]

Therefore the companion additive derivative
\[
C
=
\zeta_R(R')-\zeta_R(R)
\]
is
\[
\boxed{
\begin{aligned}
C
={}&
\bigl(
A_R'A_L'
-
A_RA_L
\bigr)\zeta_L
+
A_R'A_L' B
\\
&+
\bigl(A_R-A_R'\bigr)\Omega_e
+
A_R'\Omega_{\rm low}'
-
A_R\Omega_{\rm low}.
\end{aligned}
}
\tag{17}
\]

Every coefficient in (17), except the first-record absolute voltage
\(\zeta_L\), is an explicit bounded-degree rational function of
\[
S,\sigma,\tau,\sigma',\tau',
\Delta_\sigma,\Delta_\tau,
\Delta_{\sigma'},\Delta_{\tau'}
\]
and the fixed center data.

Thus the CP94 companion additive coordinate is no longer an independent
black-box observable.

---

## 4. Restore the scalar coordinate split

C03 checkpoint 129 gives
\[
R_{\rm comp}^{\rm eff}
\ge
K^{1/2-o(1)}
\]
for the full companion group derivative
\[
c=(C,\Xi)
\in
\mathbf F_q\times\mathbf F_q^\times.
\]

Hence
\[
|\operatorname{supp}c|
\ge
K^{1/2-o(1)}.
\]

Let
\[
\mathcal C_{\rm add}
=
\{C\},
\qquad
\mathcal C_{\rm mult}
=
\{\Xi\}.
\]

Since
\[
|\operatorname{supp}c|
\le
|\mathcal C_{\rm add}|
|\mathcal C_{\rm mult}|,
\]
every surviving Branch-B block satisfies
\[
\boxed{
|\mathcal C_{\rm add}|
\ge
K^{1/4-o(1)}
\quad\text{or}\quad
|\mathcal C_{\rm mult}|
\ge
K^{1/4-o(1)}.
}
\tag{18}
\]

Unlike checkpoint 130, this split now uses the correct CP94 role geometry.

---

## 5. Additive branch is an explicit lower-pair/divisor problem

If
\[
|\mathcal C_{\rm add}|
\ge
K^{1/4-o(1)},
\]
then the integer four-divisor solutions realize polynomially many values of
the scalar in (17).

The only non-divisor quantity still appearing is the first-record absolute
voltage
\[
\zeta_L(R).
\]

But \(\zeta_L(R)\) itself is a bounded-degree rational function of

- the fixed center source chord;
- the target common upper root \(A\);
- the lower root \(C\),

hence also of the same divisor square-root coordinates.

So after substitution, (17) is a single explicit bounded-degree rational
function on the nonresonant four-divisor solution set.

This is the cleanest arithmetic target in CP94-B.

---

## 6. Multiplicative branch

If instead
\[
|\mathcal C_{\rm mult}|
\ge
K^{1/4-o(1)},
\]
the complementary B09 quotient-phase derivative has polynomial support.

The same shared-root target parametrization
\[
q_L=(A,C),
\qquad
q_R=(A,D)
\]
must be used when expanding it.

This branch should be tested against the existing paired-B09 finite-fibre
and fixed-source ratio theorems, but only with the exact four-divisor
provenance retained.

---

## 7. What this removes from the abstract sharpness model

The abstract model of C03 checkpoint 127 allowed arbitrary left/right port
maps
\[
L(s),R(s).
\]

The physical CP94 maps cannot be arbitrary:

their B04 additive coordinates obey the same-record shared-root identity
(9), with the lower-pair odd score fixed by (13).

Therefore any literal cubic countermodel for Branch B must realize the
abstract saturation while also satisfying (9), (13), and the four-divisor
system.

That is the new arithmetic rigidity.

---

## 8. Verdict

**PROVED:** the correct CP94 shared-root companion B04 voltage is explicitly
determined by the first-port voltage, the target gaps, and the lower-pair
odd score.

**PROVED:** all target terms are explicit in the four-divisor normal form.

**PROVED:** the square-root companion branch reduces to a
\(K^{1/4-o(1)}\) additive-support or multiplicative-support subbranch.

**NEXT:** expand/factor the rational function (17) on the nonresonant
four-divisor system, or classify a literal cubic counterfamily.
