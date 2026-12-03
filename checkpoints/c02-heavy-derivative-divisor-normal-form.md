# C02 checkpoint — exact translated records admit four divisor coordinates with fixed-support pairwise gcd

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED arithmetic normal form for the new fixed physical derivative fibre. Scalar eighth remains OPEN at the final derivative-label elimination, but the two translated outer records now live in a rigid divisor coordinate system.

Let

\[
P(t)=at^3+bt^2+ct+d,\qquad a\ne0,
\]

be the fixed integral cubic.

For one physical four-root record at exact nonzero level \(h\), write the upper exact pair score as

\[
S.
\]

Thus the lower pair score is

\[
S-h.
\]

Apply the standard affine depression

\[
X=3au+b.
\]

Put

\[
\kappa=9ac-3b^2
\]

and

\[
c_0=27a^2d-9abc+2b^3.
\]

Then

\[
27a^2P(u)
=
X^3+\kappa X+c_0.
\]

Hence the transformed binary pair equation

\[
P(u)+P(v)=S
\]

is

\[
\boxed{
X^3+\kappa X+Y^3+\kappa Y
=
\Lambda(S),
}
\tag{1}
\]

where

\[
\boxed{
\Lambda(S)=27a^2S-2c_0.
}
\tag{2}
\]

In particular

\[
\boxed{
\Lambda(S+U)-\Lambda(S)
=
A\,U,
\qquad
A:=27a^2.
}
\tag{3}
\]

Now consider two translated exact-\(h\) records with upper scores

\[
S,\qquad S+U,
\qquad U\ne0.
\]

For the first record define the transformed pair sums

\[
\sigma=X_1+X_2,
\qquad
\tau=X_3+X_4,
\]

and for the translated record

\[
\sigma'=X_1'+X_2',
\qquad
\tau'=X_3'+X_4'.
\]

Then, away from the already-paid zero-\(\Lambda\) singleton score lanes,

\[
\boxed{
\sigma\mid \Lambda(S),\quad
\tau\mid \Lambda(S-h),\quad
\sigma'\mid \Lambda(S+U),\quad
\tau'\mid \Lambda(S+U-h).
}
\tag{4}
\]

Consequently every pairwise gcd among the four divisor coordinates is supported on one fixed exact translation difference:

\[
\boxed{
\begin{aligned}
\gcd(\sigma,\tau) &\mid A h,\\
\gcd(\sigma',\tau') &\mid A h,\\
\gcd(\sigma,\sigma') &\mid A U,\\
\gcd(\tau,\tau') &\mid A U,\\
\gcd(\sigma,\tau') &\mid A(U-h),\\
\gcd(\tau,\sigma') &\mid A(U+h).
\end{aligned}
}
\tag{5}
\]

Thus if

\[
U\notin\{0,\pm h\},
\]

the four divisor codes are pairwise coprime outside the fixed prime support of

\[
\boxed{
A\,h\,U\,(U-h)(U+h).
}
\tag{6}
\]

All possible common-gcd values form only an \(M^{o(1)}\) menu because the displayed integers have polynomial height.

The resonant cases

\[
U=h,\qquad U=-h
\]

are explicit score-swap lanes: one cross pair of binary equations has the same exact score. They should be treated separately, not hidden in the generic derivative fibre.

This checkpoint also gives an exact reconstruction formula. If

\[
q=XY
\]

and

\[
s=X+Y,
\]

then (1) becomes

\[
\Lambda=s(s^2-3q+\kappa).
\]

Hence, for a divisor coordinate \(s\ne0\),

\[
\boxed{
q=
\frac{s^2+\kappa-\Lambda/s}{3}.
}
\tag{7}
\]

The squared root separation is

\[
\boxed{
\Delta_s^2
:=
(X-Y)^2
=
\frac{4\Lambda/s-s^2-4\kappa}{3}.
}
\tag{8}
\]

Therefore one binary physical pair is recovered, up to orientation, from

\[
(\Lambda,s,\Delta_s),
\qquad
\Delta_s^2=
\frac{4\Lambda/s-s^2-4\kappa}{3},
\]

by

\[
\boxed{
X=\frac{s+\Delta_s}{2},
\qquad
Y=\frac{s-\Delta_s}{2}.
}
\tag{9}
\]

So a full translated pair of exact-\(h\) records is encoded by

\[
\boxed{
(S;\sigma,\tau,\sigma',\tau';
\Delta_\sigma,\Delta_\tau,\Delta_{\sigma'},\Delta_{\tau'})
}
\tag{10}
\]

with the four divisor conditions (4), four quadratic equations (8), and the fixed-support gcd ledger (5).

After a finite role refinement, every genuine crossed one-port target chord used in the derivative label

\[
\partial_dF_e(s)
=
F_e(s+d)F_e(s)^{-1}
\]

is obtained by choosing one sign from the upper binary pair and one sign from the lower binary pair. Hence its two transformed endpoints are explicitly

\[
\boxed{
Z=
\frac{\sigma+\epsilon\Delta_\sigma}{2},
\qquad
W=
\frac{\tau+\eta\Delta_\tau}{2},
\qquad
\epsilon,\eta\in\{\pm1\},
}
\tag{11}
\]

and similarly

\[
\boxed{
Z'=
\frac{\sigma'+\epsilon'\Delta_{\sigma'}}{2},
\qquad
W'=
\frac{\tau'+\eta'\Delta_{\tau'}}{2}.
}
\tag{12}
\]

There are only finitely many sign/role choices.

Thus the new P0 derivative fibre is no longer an opaque eight-root system. For fixed center \(e\), exact translation \(U\), and derivative value \(b\), it is a bounded-degree system in the divisor variables (10), with every nontrivial common divisor confined to the fixed support (6).

This is the correct integer coordinate system for the next elimination.

---

## 1. Depression identity

Substitute

\[
u=\frac{X-b}{3a}
\]

into \(P\). Direct expansion gives

\[
27a^2P(u)
=
X^3+(9ac-3b^2)X
+
27a^2d-9abc+2b^3.
\]

This proves (1)--(3).

---

## 2. Binary pair divisor coordinate

For one transformed pair satisfying

\[
X^3+\kappa X+Y^3+\kappa Y=\Lambda,
\]

put

\[
s=X+Y,\qquad q=XY.
\]

Use

\[
X^3+Y^3=s^3-3qs.
\]

Then

\[
\Lambda
=
s(s^2-3q+\kappa).
\tag{13}
\]

Therefore

\[
s\mid\Lambda
\]

for integer transformed roots.

If \(s\ne0\), solve (13) for \(q\) to obtain (7).

Then

\[
(X-Y)^2=s^2-4q
\]

gives (8).

So the divisor coordinate \(s\) plus the sign of the square root reconstructs the pair.

The only \(s=0\) possibility forces

\[
\Lambda=0.
\]

By the integrated C08 uniform exact pair-score theorem, this is one isolated exact score with only \(O_P(1)\) physical pairs on the positive interval. It cannot carry a near-linear derivative fibre and may be deleted at subpower cost.

---

## 3. Four divisor conditions for one translated exact-level pair

For the first record:

- upper pair score \(S\) gives
  \[
  \sigma\mid\Lambda(S);
  \]
- lower pair score \(S-h\) gives
  \[
  \tau\mid\Lambda(S-h).
  \]

For the translated record:

- upper pair score \(S+U\) gives
  \[
  \sigma'\mid\Lambda(S+U);
  \]
- lower pair score \(S+U-h\) gives
  \[
  \tau'\mid\Lambda(S+U-h).
  \]

This proves (4).

---

## 4. Pairwise gcd ledger

If an integer \(g\) divides both divisor codes \(s_1,s_2\), then it divides the corresponding two transformed scores \(\Lambda_1,\Lambda_2\), hence their difference.

Because \(\Lambda\) is affine with slope \(A=27a^2\),

\[
\Lambda(S_2)-\Lambda(S_1)=A(S_2-S_1).
\]

Apply this to each pair.

For \((\sigma,\tau)\), the score difference is \(h\).

For \((\sigma',\tau')\), it is again \(h\).

For \((\sigma,\sigma')\) and \((\tau,\tau')\), it is \(U\).

For \((\sigma,\tau')\), the score difference is \(U-h\).

For \((\tau,\sigma')\), it is \(U+h\).

This gives all six lines of (5).

---

## 5. Fixed-support coprimality

Assume

\[
U\ne0,\pm h.
\]

Let \(\ell\) be any prime not dividing

\[
A\,h\,U\,(U-h)(U+h).
\]

Then none of the six pairwise gcds in (5) is divisible by \(\ell\).

Therefore at most one of

\[
\sigma,\tau,\sigma',\tau'
\]

can be divisible by \(\ell\).

Equivalently:

\[
\boxed{
\text{outside one fixed polynomial-height mask, the four divisor codes have disjoint prime support.}
}
\tag{14}
\]

This is substantially stronger than merely saying each code has divisor-many possibilities at fixed \(S\).

---

## 6. Resonant translations

### \(U=h\)

Then

\[
S+U-h=S,
\]

so the first upper binary equation and the translated lower binary equation have the same exact score.

The bound

\[
\gcd(\sigma,\tau')\mid A(U-h)
\]

becomes vacuous because the right side is zero.

This is a literal upper-to-lower score-swap resonance.

### \(U=-h\)

Then

\[
S+U=S-h,
\]

so the first lower binary equation and translated upper binary equation have the same exact score.

Again one cross gcd bound becomes vacuous.

These two lanes are explicit and finite in type. They should be tested directly against root privacy / role orientation / derivative labels rather than included in the generic mask.

---

## 7. One-port derivative in divisor coordinates

Fix one physical center chord in transformed depressed coordinates.

After the finite port-role choice, the crossed target chord from the first outer record is one of the four choices

\[
(Z,W)
=
\left(
\frac{\sigma+\epsilon\Delta_\sigma}{2},
\frac{\tau+\eta\Delta_\tau}{2}
\right).
\]

The translated target chord is one of

\[
(Z',W')
=
\left(
\frac{\sigma'+\epsilon'\Delta_{\sigma'}}{2},
\frac{\tau'+\eta'\Delta_{\tau'}}{2}
\right).
\]

The genuine label coordinates

\[
\zeta_e(Z,W),
\qquad
\nu_e(Z,W)
\]

are bounded-degree rational functions of these endpoints.

Therefore prescribing one derivative value

\[
b=(b_{\rm add},b_{\rm mult})
\]

is exactly the pair of bounded-degree equations

\[
\boxed{
\zeta_e(Z',W')-\zeta_e(Z,W)=b_{\rm add},
}
\tag{15}
\]

\[
\boxed{
\nu_e(Z',W')=b_{\rm mult}\,\nu_e(Z,W).
}
\tag{16}
\]

Together with (4), (8), and the fixed-support coprimality (14), these are the complete arithmetic equations of the new strongest P0 branch.

No auxiliary Fourier coordinate or artificial row slice has been introduced.

---

## 8. Consequence for the next elimination

The integrator's heavy derivative theorem supplies one fixed

\[
(e,U,b)
\]

with \(K^{1-o(1)}\) physical solutions, and the same \((U,b)\) for a second distinct center.

On the generic nonresonant branch, every such solution produces four divisor codes whose outside-mask prime supports are pairwise disjoint.

Thus any positive-dimensional/symmetry mechanism for (15)--(16) must respect a much stronger arithmetic condition than an arbitrary algebraic correspondence:

> it must carry four independently supported divisor coordinates through one fixed pair of rational label-difference equations.

The highest-value next step is therefore to factor the numerators of (15)--(16) after the substitution (11)--(12), looking for:

1. a factor that forces one forbidden common divisor outside the mask;
2. a repeated/reflection/backtrack factor corresponding to \(U=\pm h\);
3. or one genuine bounded-degree characteristic-zero carrier in the divisor variables.

Any power-rich exact curve obtained in case 3 is already paid by the integrated terminal-curve / cross-prime theorem.

No global STATUS.md / HANDOFF.md edit is made.
