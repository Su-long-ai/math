# C03 checkpoint 132 — retract CP94 use of the complementary-voltage identity; correct role is shared-root, not complementary

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED role-typing correction. This checkpoint supersedes the CP94 application claimed in C03 checkpoint 130.

C03 checkpoint 130 derived a correct algebraic identity for a **complementary**
two-port decomposition of two same-level four-root records:

\[
p_1=(x_1,y_1),\quad p_2=(x_2,y_2),
\]
\[
q_1=(a,c),\quad q_2=(b,d).
\]

In that artificial/complementary role choice,
\[
g_1+g_2=h,\qquad t_1+t_2=h,
\]
so the two B04 score defects are opposite and the two voltages share one
defect scalar.

That identity is mathematically correct for that role geometry.

It is **not the CP94 role geometry currently used by the live heavy-derivative branch**.

C01's CP94 companion-complete generic-rank theorem fixes the actual live role
refinement for a center record
\[
r=(x,w,y,z)
\]
and an outer record
\[
s=(a,b,c,d)
\]
as

\[
\boxed{
L(r)=(x,y),\qquad
R(r)=(x,z),
}
\tag{1}
\]
and
\[
\boxed{
L_{\rm targ}(s)=(a,c),\qquad
R_{\rm targ}(s)=(a,d).
}
\tag{2}
\]

Thus the two source ports share the positive center root \(x\), and the two
target ports share the positive outer root \(a\).

They are **not complementary binary pairs** of the four-root records.

Consequently one cannot write
\[
g_L+g_R=h
\]
or
\[
t_L+t_R=h
\]
for these port chord scores, and the CP94 companion voltage does not satisfy
checkpoint 130's opposite-defect identity.

Therefore:

\[
\boxed{
\text{C03 checkpoint 130 must not be used as a CP94-B reduction.}
}
\tag{3}
\]

Its complementary-port algebra may remain as a separate identity for any
future branch that genuinely uses complementary chords, but the claimed
CP94 consequence
\[
\text{companion dispersion}
\Rightarrow
\text{gap-ratio/B09 split via the shared defect}
\]
is RETRACTED.

The correct CP94 arithmetic problem must be rebuilt using the shared-root
role (1)--(2).

---

## 1. Actual CP94 one-port labels

For a source chord
\[
c=(u,v)
\]
and target chord
\[
d=(z,w),
\]
the live physical label is
\[
F(c,d)
=
(\zeta(c,d),\nu(c,d)),
\]
with
\[
\zeta(c,d)
=
\frac{
(P(u)-P(v)-P(z)+P(w))(z-w)
}{
(u-v)-(z-w)
}.
\]

For a center pair
\[
e=(r_0,r_1),
\]
C01 defines the left relative label of one outer record \(s\) by
\[
\ell_e(s)
=
F(L(r_1),L_{\rm targ}(s))
F(L(r_0),L_{\rm targ}(s))^{-1},
\tag{4}
\]
and the right one by
\[
\rho_e(s)
=
F(R(r_1),R_{\rm targ}(s))
F(R(r_0),R_{\rm targ}(s))^{-1}.
\tag{5}
\]

Equations (1)--(2) show the companion relation is a **shared-root relation**.

The outer record contributes the three target roots
\[
a,\ c,\ d
\]
to the two labels; the fourth outer root \(b\) enters through the exact-level
and exact-score-translation constraints, not directly as the second target
endpoint of the companion port.

That is the correct divisor/role interface.

---

## 2. Correct transformed-root coordinates

In C02's divisor normal form the outer record
\[
(a,b;c,d)
\]
is reconstructed from

\[
A=\frac{\sigma+\epsilon\Delta_\sigma}{2},
\qquad
B=\frac{\sigma-\epsilon\Delta_\sigma}{2},
\]
\[
C=\frac{\tau+\eta\Delta_\tau}{2},
\qquad
D=\frac{\tau-\eta\Delta_\tau}{2},
\]
up to the fixed affine inverse transform.

After fixing the CP94 role orientation, the two target chords are

\[
\boxed{
q_L=(A,C),
\qquad
q_R=(A,D).
}
\tag{6}
\]

So their target gaps are
\[
r_L=A-C,
\qquad
r_R=A-D.
\tag{7}
\]

They share \(A\), and
\[
r_L-r_R=D-C=-\eta\Delta_\tau.
\tag{8}
\]

The companion arithmetic should therefore be expressed in the variables
\[
A,\ C,\ D
\]
or equivalently
\[
\sigma,\tau,\Delta_\sigma,\Delta_\tau,
\]
with the shared-root relation (8).

The translated record uses the primed analogue.

---

## 3. What remains valid from checkpoint 130

The general facts remain valid:

- CP94-B has square-root effective companion support after C03 checkpoint
  129;
- \(U=0,\pm h\) is already paid;
- the four-divisor exact reconstruction is valid;
- any valid same-record relation must be written in those divisor
  coordinates.

What is invalid is only the **specific complementary-port voltage coupling**
claimed for CP94.

So the canonical surviving Branch-B target is again:

\[
\boxed{
e,U,b\text{ fixed},\quad
U\ne0,\pm h,\quad
K^{1-o(1)}\text{ four-divisor solutions},
}
\]
with
\[
\boxed{
R_{\rm comp}^{\rm eff}\ge K^{1/2-o(1)}
}
\]
for the actual shared-root companion map
\[
\rho_e.
\]

---

## 4. Correct successor

Use the actual shared-root formulas (4)--(7).

The next algebraic step is to simplify the pair
\[
F(L(r), (A,C)),
\qquad
F(R(r), (A,D))
\]
as rational functions of

\[
A,\quad C,\quad D
\]
and the fixed center roots.

Because both targets share \(A\), there may still be a useful exact
coupling, but it is a different identity from the complementary-defect
formula.

Any future relation must be checked against the CP94 rank witness role
dictionary before being inserted into the heavy-derivative branch.

---

## 5. Verdict

**RETRACTED FOR CP94:** checkpoint 130's opposite-score-defect voltage
coupling.

**CORRECT CP94 ROLE:** shared source root and shared target root,
equations (1)--(2).

**NEXT:** derive the shared-root companion rational relation in
four-divisor coordinates.
