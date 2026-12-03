# C04 checkpoint 78 — one-parameter affine fixed-level models are maximally lift-dispersed, not exact-score low-doubling

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED route-killer for A08-type affine/taxicab controls in the exact-score structured branch. Scalar eighth remains OPEN.

The A08 critical affine/taxicab families are genuine sharp controls for many
local statements:

- one common nonzero exact four-root level;
- root-private/generic first-prime support;
- linear many active rows at critical height;
- matching-type exact carry structure.

They must therefore be kept as controls.

However they do **not** model the zero-cocycle / exact-score low-doubling
branch produced by the current CRT inverse.

The reason is elementary and exact.

Let one affine physical family have roots
\[
X_i(r)=A_i+B_i r
\]
with integer coefficients, and suppose the chosen upper binary-pair score is
\[
S(r)=P(X_a(r))+P(X_b(r))
\]
for a fixed cubic \(P\).

Whenever \(S(r)\) is a genuine cubic polynomial in \(r\),
\[
S(r)=\alpha r^3+\beta r^2+\gamma r+\delta,
\qquad
\alpha\ne0,
\tag{1}
\]
the integer difference map has divisor-subpower fibres:
for every nonzero integer \(T\),
\[
\boxed{
\#\{(r,s):S(s)-S(r)=T\}
\le
4\,\tau(|T|).
}
\tag{2}
\]

Hence on any interval \(R\) of \(K\) integer parameters of polynomial height,
\[
\boxed{
|S(R)-S(R)|
\ge
K^{2-o(1)}.
}
\tag{3}
\]

In particular its exact-score doubling constant is
\[
K^{1-o(1)},
\]
the opposite of the \(K^{o(1)}\) doubling forced by the critical zero-cocycle
branch.

Applied to A08.17 / the square-product taxicab direction, the upper score has
positive cubic leading coefficient
\[
v_x^3+v_w^3\ne0,
\]
so (1)--(3) apply verbatim.

Thus:

\[
\boxed{
\text{A08 affine fixed-level sharpness}
\Longrightarrow
\text{broad exact horizontal carries, not exact-score BSG structure}.
}
\tag{4}
\]

This cleanly separates the known matching controls from the current
structured branch.

---

## 1. Difference factorization

Let
\[
S(r)=\alpha r^3+\beta r^2+\gamma r+\delta,
\qquad
\alpha\ne0.
\]

Write
\[
s=r+d,
\qquad
d\ne0.
\]

Then
\[
\begin{aligned}
S(r+d)-S(r)
&=
d\Big(
3\alpha r^2
+
(3\alpha d+2\beta)r\\
&\qquad\qquad
+
\alpha d^2+\beta d+\gamma
\Big).
\end{aligned}
\tag{5}
\]

If this equals a fixed nonzero integer \(T\), then
\[
d\mid T.
\tag{6}
\]

For one fixed signed divisor \(d\mid T\), equation (5) is a genuine
quadratic equation in \(r\), with leading coefficient
\[
3\alpha\ne0.
\]

Therefore there are at most two integer \(r\)-solutions.

Counting signed divisors,
\[
\#\{(r,s):S(s)-S(r)=T\}
\le
2\cdot 2\tau(|T|)
=
4\tau(|T|).
\]

This proves (2).

---

## 2. Polynomial height gives subpower multiplicity

In the project every physical root has polynomial height in \(M\), so every
pair score and every difference \(T\) has height
\[
|T|\le M^{O(1)}.
\]

The standard divisor bound gives
\[
\tau(|T|)=M^{o(1)}.
\tag{7}
\]

Thus every nonzero exact difference of the affine score sequence has
representation multiplicity
\[
M^{o(1)}.
\]

---

## 3. Near-quadratic difference set

Let
\[
R=\{r_1,\ldots,r_K\}
\]
be any \(K\) distinct integer parameters.

Because a nonconstant cubic is at most three-to-one on integers, after an
absolute split one may assume the score values \(S(r)\) are distinct.
For the monotone positive-tail A08 families they are already distinct.

There are
\[
K(K-1)
\]
ordered unequal parameter pairs.

Every nonzero score difference is represented at most
\[
M^{o(1)}
\]
times by Section 2.

Therefore
\[
\boxed{
|S(R)-S(R)|
\ge
K^{2-o(1)}.
}
\tag{8}
\]

The same conclusion holds for any polynomial-size subfamily.

So no near-linear subset of an affine cubic-score sequence can have
subpower exact-score doubling.

---

## 4. A08 taxicab specialization

For A08.17,
\[
X_i(r)=pA_{0,i}+v_i r,
\]
with
\[
v=(289,78,2809,2808).
\]

On the \(+--+\) synchronous level, take the upper pair to be the positive
roles
\[
X_1(r),\ X_4(r).
\]

Its exact upper score is
\[
S(r)=X_1(r)^3+X_4(r)^3.
\]

The cubic coefficient is
\[
\boxed{
289^3+2808^3>0.
}
\tag{9}
\]

Hence \(S(r)\) is a genuine cubic polynomial in \(r\), and (2)--(8) apply.

The lower score is
\[
S(r)-h
\]
for the common exact level \(h\), so it has exactly the same difference set.

Thus the A08 fixed-level family lies on the **lift-dispersed / broad-carry**
side of the current inverse, never on the exact-score low-doubling side.

---

## 5. Relation to the current branches

### Zero-cocycle / exact-score BSG branch

Main now produces a physical subset for which the graph
\[
\{(C,S_C)\}\subset\mathbf F_q\times\mathbf Z
\]
has subpower doubling, and hence in particular
\[
|S'-S'|\le K^{1+o(1)}.
\]

Checkpoint 78 shows no genuine one-parameter affine cubic-score model can
realize this.

So A08 does not obstruct the structured exact-score branch.

### Broad-carry branch

A08 remains a legitimate warning here:
it naturally has near-quadratic exact-score difference support.

However it only gives matching/linear-scale fixed-level structure.  It does
not by itself realize

- the CP73 double-correspondence star;
- the CP77 fixed-outer-anchor constant-word substar;
- or C01's fixed \((\tau_*,H_*,\nu_*)\) multi-carry fan.

Thus it remains a control, not a counterexample to the current terminal
inverse.

---

## 6. Stronger generic route-killer

The proof used only that the relevant exact pair score along the physical
one-parameter family is a genuine degree-\(\ge2\) polynomial.

More generally, for any integer polynomial
\[
S(r)
\]
of fixed degree \(d\ge2\), fixed difference
\[
S(r+h)-S(r)=T
\]
has at most
\[
O_d(\tau(|T|))
\]
integer solutions after factoring the nonzero increment and solving a
degree-\((d-1)\) equation.

Hence polynomial one-parameter parametrizations are generically
incompatible with subpower exact-score doubling.

Any surviving exact-score structured countermodel must therefore be more
than a disguised one-parameter polynomial affine family.

---

## 7. Successor

Do not spend more work trying to adapt A08 affine/taxicab families to the
exact-score BSG branch.

For the broad-carry branch, the right stress test is stronger:

> can a non-affine physical family simultaneously realize one fixed
> \((\tau_*,H_*,\nu_*)\) cell across polynomially many exact horizontal
> carries, with \(K^{1-o(1)}\) outer words per selected center edge?

For the exact-score branch, continue with the joint
\[
(C,S_C)
\]
small-doubling graph and the CP73/77 correspondence star.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
