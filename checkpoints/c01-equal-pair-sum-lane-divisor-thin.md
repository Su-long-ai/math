# C01 checkpoint — equal upper/lower pair-sum lane is globally divisor-thin at nonzero exact level

**Status: PROVED exact arithmetic closure of the only positive-dimensional degeneracy in the complementary-voltage projective recovery.  For fixed nonzero literal level \(h\), records whose transformed upper and lower binary pair sums are equal have only \(M^{o(1)}\) physical realizations globally.  Scalar eighth remains OPEN on the generic synchronized derivative carrier.**

The complementary-port voltage bridge shows that, for one fixed center and
one outer record, the projective voltage ratio together with the target
pair-sum gap recovers the two cross gaps with fibre at most two, except when

\[
\mathcal R=1,\qquad
r_1+r_2=0.
\]

But

\[
r_1+r_2=\sigma-\tau,
\]

where \(\sigma\) and \(\tau\) are the transformed sums of the outer record's
upper and lower binary pairs.

Thus the exceptional lane is exactly

\[
\boxed{\sigma=\tau.}
\tag{1}
\]

This checkpoint pays that lane absolutely.

Let the fixed integral cubic be

\[
P(t)=at^3+bt^2+ct+d,\qquad a\ne0,
\]

and use the standard depression

\[
X=3au+b,
\]

so

\[
27a^2P(u)
=
P_\kappa(X)+c_0,
\qquad
P_\kappa(X)=X^3+\kappa X.
\]

For one four-root record at exact nonzero level \(h\), write the transformed
upper pair as

\[
(X,\sigma-X)
\]

and the lower pair as

\[
(Z,\sigma-Z)
\]

on the equal-sum lane.

Then the exact level equation becomes

\[
\boxed{
3\sigma(X-Z)(X+Z-\sigma)
=
27a^2h.
}
\tag{2}
\]

Hence

\[
\boxed{
\sigma(X-Z)(X+Z-\sigma)=9a^2h.
}
\tag{3}
\]

Since \(h\ne0\), necessarily \(\sigma\ne0\).

Therefore

\[
\boxed{
\sigma\mid 9a^2h.
}
\tag{4}
\]

For each divisor \(\sigma\), put

\[
u=X-Z,
\qquad
v=X+Z-\sigma.
\]

Equation (3) becomes

\[
uv=\frac{9a^2h}{\sigma}.
\tag{5}
\]

Thus \(u,v\) have only divisor-many possibilities, and

\[
X=\frac{\sigma+u+v}{2},
\qquad
Z=\frac{\sigma-u+v}{2}
\tag{6}
\]

are then determined.

Consequently the whole equal-pair-sum lane has

\[
\boxed{M^{o(1)}}
\]

integer four-root records, before any restriction to the physical support
\(A\).

This is stronger than a fibre bound on one exact score: it is a global count
over **all** exact pair scores \(S\).

---

## 1. Exact factorization

For fixed \(\sigma\), define

\[
H_\sigma(T)
=
P_\kappa(T)+P_\kappa(\sigma-T).
\]

Expand:

\[
\begin{aligned}
H_\sigma(T)
&=
T^3+(\sigma-T)^3+\kappa\sigma\\
&=
3\sigma T^2-3\sigma^2T+\sigma^3+\kappa\sigma.
\end{aligned}
\]

Therefore

\[
\begin{aligned}
H_\sigma(X)-H_\sigma(Z)
&=
3\sigma(X^2-Z^2)
-
3\sigma^2(X-Z)\\
&=
3\sigma(X-Z)(X+Z-\sigma).
\end{aligned}
\tag{7}
\]

The original exact level is

\[
P(u_1)+P(u_2)-P(v_1)-P(v_2)=h.
\]

Multiplying by \(27a^2\), the constants \(c_0\) cancel between the two
binary pairs, so

\[
H_\sigma(X)-H_\sigma(Z)
=
27a^2h.
\]

This proves (2)--(3).

---

## 2. Divisor count

Equation (4) gives only

\[
\tau(9a^2h)=M^{o(1)}
\]

possible \(\sigma\)'s, since \(h\) has polynomial height.

For one fixed \(\sigma\), equation (5) gives

\[
\tau\!\left(\frac{9a^2h}{\sigma}\right)=M^{o(1)}
\]

ordered factor pairs \((u,v)\).

Equation (6) determines \(X,Z\), and then the complementary roots are

\[
\sigma-X,\qquad \sigma-Z.
\]

Hence the total number of transformed integer quadruples is

\[
M^{o(1)}.
\]

The affine inverse depression map only changes the finite congruence
admissibility; it does not increase the count.

---

## 3. Consequence for the complementary-voltage bridge

The projective recovery equation was

\[
R_0\,r_1(j_2-s+r_1)
-
(s-r_1)(j_1-r_1)
=0,
\]

with

\[
s=r_1+r_2.
\]

Its only positive-dimensional degeneration on the live \(j_1\ne0\) chart is

\[
R_0=1,\qquad
s=0,\qquad
j_1+j_2=0.
\]

The target condition \(s=0\) alone puts the outer record on

\[
\sigma=\tau.
\]

By the present theorem, there are only

\[
M^{o(1)}
\]

such physical outer records globally.

So no separate source-side analysis of

\[
j_1+j_2=0
\]

is needed for a power-family bound.

Thus the complementary-voltage projective coordinate has a genuinely
absolute-degree physical inverse on every exponent-relevant branch.

---

## 4. Reusable form

The theorem may be stated independently of the voltage application:

> For any fixed integral cubic \(P\) and nonzero exact level \(h\), the
> number of integer four-root records
> \[
> P(x_1)+P(x_2)-P(y_1)-P(y_2)=h
> \]
> whose depressed upper and lower pair sums coincide is \(M^{o(1)}\).

This can be used anywhere a same-sum / opposite-cross-gap degeneration
appears.

No global STATUS.md / HANDOFF.md edit is made.
