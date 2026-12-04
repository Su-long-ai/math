# C03 pair-state reflected--reflected terminal: rooted degree at most three

**Branch:** \`research/c03-r1-common-component-classification-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED. Together with the two R1 notes, all common-component branches from C03 checkpoint 50 are now rooted-bounded.

C03 checkpoint 50 leaves one final nontrivial positive-dimensional joint
\((H,\nu)\) pair-state mechanism after the regular--regular R1 branch:
both ports are on the reflected pole-cancelled lane
\[
E(c_i,z_i)=0.
\]

On the live chart this means
\[
\boxed{z_i=-y_i}
\tag{1}
\]
for
\[
c_i=(x_i,y_i),\qquad
j_i=x_i-y_i\ne0.
\]

The common-component voltage identity makes the companion change affine,
and checkpoint 50 records the coefficient condition
\[
3z_1j_1-3z_2j_2
=
2(j_1^2-j_2^2).
\tag{2}
\]

It also requires an exact translated quotient-phase identity.

The present note shows that no full classification of that phase identity is
needed:

> after fixing the first reflected port, every nontrivial reflected
> common-component partner has one of at most three possible gaps \(j_2\);
> the boundary/source center \(y_2\) is then uniquely determined.

Thus the reflected--reflected common-component graph has absolute rooted
degree.

---

## 1. Exact reflected phase

On the reflected lane \(z=-y\), checkpoint 50 gives the exact quotient phase,
up to one nonzero source-dependent scalar,
\[
\boxed{
\theta_{j,y}(v)
\sim
\frac{
jv+\kappa+jy+3y^2
}{
(j+2y)v+\kappa-jy+y^2
}.
}
\tag{3}
\]

Here
\[
x=y+j.
\]

The constant-phase critical reflection has already been separated in C03
checkpoint 50.  Work first on the nonconstant branch.

---

## 2. Voltage common-component relation

Substitute \(z_i=-y_i\) into (2):
\[
-3y_1j_1+3y_2j_2
=
2(j_1^2-j_2^2).
\]

Since the live gap \(j_2\ne0\),
\[
\boxed{
y_2
=
\frac{
2j_1^2+3j_1y_1-2j_2^2
}{
3j_2
}.
}
\tag{4}
\]

Thus once the first port and the second gap \(j_2\) are fixed, the entire
second reflected source/boundary geometry
\[
y_2,\quad
x_2=y_2+j_2,\quad
z_2=-y_2
\]
is fixed.

If
\[
j_2=j_1,
\]
equation (4) gives
\[
y_2=y_1,
\]
so the two reflected ports coincide.  This is the same-port diagonal already
listed separately in checkpoint 50.

Hence the only new case has
\[
j_2\ne j_1.
\tag{5}
\]

---

## 3. The translated phase identity already gives a cubic in \(j_2\)

Checkpoint 50 shows that the voltage identity has companion translation
\[
w=v+d,
\qquad
d=\frac{j_2-j_1}{3}.
\tag{6}
\]

The nonconstant phase identity is
\[
\theta_{j_2,y_2}(v+d)
\equiv
C\,\theta_{j_1,y_1}(v),
\qquad C\ne0.
\tag{7}
\]

A nonconstant rational identity must carry the zero of the numerator on the
left to the zero on the right.

The numerator lines from (3) are
\[
N_i(v)
=
j_iv+\kappa+j_iy_i+3y_i^2.
\]

Therefore (7) implies
\[
N_2(v+d)\propto N_1(v).
\tag{8}
\]

Compare the constant-to-leading ratios in (8), substitute (4) and (6), and
clear the live denominator \(3j_2^2\).

One obtains the exact cubic equation
\[
\boxed{
\begin{aligned}
0={}&
-3j_1j_2^3\\
&+
\bigl(
-2j_1^2+3j_1y_1+9y_1^2+3\kappa
\bigr)j_2^2\\
&+
j_1(2j_1+3y_1)^2j_2\\
&+
j_1^2(2j_1+3y_1)^2.
\end{aligned}
}
\tag{9}
\]

The leading coefficient is
\[
-3j_1.
\]

On every good bank prime,
\[
p>3,\qquad j_1\ne0,
\]
so (9) is a genuine cubic polynomial in \(j_2\).

Hence
\[
\boxed{
\#\{j_2:\text{reflected common-component partner}\}\le3.
}
\tag{10}
\]

Equation (4) then determines \(y_2,x_2,z_2\) uniquely.

The denominator/pole part of the phase identity can only delete candidates
from this list.

---

## 4. Constant-phase branch is already bounded

If one reflected phase in (3) is constant, C03 checkpoint 50 proves exactly
\[
z=-y,
\qquad
\kappa+x^2+2y^2=0.
\tag{11}
\]

For one fixed boundary \(z\), this leaves at most two source chords.

If a positive-dimensional common component has one constant phase and one
nonconstant phase, the multiplicative identity cannot hold as a nonconstant
rational identity.  Thus either both are constant or the fibre is
zero-dimensional.

Consequently the constant-phase reflected lane is already absolute
rooted-degree as well.

---

## 5. Reflected--reflected pair-state degree

Fix the complete first reflected port state.

- The identical second port is one diagonal candidate.
- On the nonconstant off-diagonal branch, (9) leaves at most three gaps
  \(j_2\), and (4) determines the rest of the second port.
- Constant-phase ports have the already-proved bounded boundary fibre.

Therefore
\[
\boxed{
\deg_{\rm rooted}
(\text{reflected--reflected common-component graph})
=
O(1).
}
\tag{12}
\]

Restoring the standard exact-level physical provenance costs only
\(M^{o(1)}\).

No positive-dimensional rooted degree survives.

---

## 6. Updated C03 checkpoint-50 exceptional list

The four branches from
\`c03-joint-pair-state-common-component-reduction.md\` are now:

1. constant-phase critical reflection — bounded per boundary;
2. identical same-gap/same-score/boundary port — diagonal;
3. nontrivial regular R1 — CLOSED by
   \`c03-r1-regular-common-component-elimination.md\` and
   \`c03-r1-phase-cancellation-terminal.md\`;
4. reflected--reflected — rooted degree \(O(1)\) by the present cubic
   terminal.

Hence on the full live joint voltage/character pair-state relation,
\[
\boxed{
\text{one fixed source pair + one joint }(H,\nu)
\Longrightarrow
M^{o(1)}
\text{ physical target companion pairs}.
}
\tag{13}
\]

There is no remaining \(n\)-sized pair-state common-component branch.

---

## 7. What this does and does not close

This result removes the **local pair-state degree** obstruction in the
genuine C08 joint spectral object.

It does not by itself close the global same-frequency two-port moment,
because the full spectral fourth moment contains non-HBL group
parallelograms whose four physical incidences may have several distinct
centers and outer states.

The next global use should therefore return to the corrected C03 frontier:

> classify the physical lift of an off-diagonal group parallelogram by
> center multiplicity, now with the knowledge that every fixed two-port
> joint pair-state fibre is \(M^{o(1)}\) on **all** live branches.

This is strictly stronger than checkpoint 50's former
“generic except a common-component locus” interface.

**Main scalar eighth remains OPEN.**
