# Fixed-outer joint center transform: generic \((C,Z,Q)\) rank gives a true \(p^{-1}\) two-port Bessel bound

**Status: PROVED generic fixed-outer Hilbert-valued operator bound. The rank-drop / degenerate center locus remains the only local obstruction. Scalar eighth remains OPEN.**

The repository already proves the algebraic theorem

\[
\Phi_{d_1,d_2}:
(X,j_1,j_2)
\longmapsto
(C,Z,Q)
\]

has generic rank three for the genuine fixed-outer two-port geometry, where

- \(C\) is the real native center score;
- \(Z\) is the genuine two-port additive voltage;
- \(Q\) is the literal B09 quotient half-label.

That theorem has so far been used mainly as a fibre statement.

This note turns it into the operator statement needed by the current signed
frontier.

The key is to transform the **center variable jointly through both physical
ports**.  Do not apply one-port Bessel on the left and right separately.

For one fixed actual outer pair and one fixed role cell, define

\[
T_{\gamma,\xi,\chi}
=
\sum_r
a_r
\,e_p(\gamma C_r+\xi Z_r)\chi(Q_r),
\]

with arbitrary Hilbert-valued coefficients \(a_r\) carrying every remaining
physical decoration and the original reciprocal-row measure.

Off the bounded-degree rank-drop / denominator / role-degenerate carrier, a
fixed triple \((C,Z,Q)\) has only \(M^{o(1)}\) physical centers.  Therefore

\[
\boxed{
\frac1p
\sum_{\gamma\in\mathbf F_p}
\sum_{\xi\in\mathbf F_p}
\sum_{\chi}
\left\|
\frac{T_{\gamma,\xi,\chi}}
{p\sqrt{p-1}}
\right\|^2
\le
\frac{M^{o(1)}}p
\sum_r\|a_r\|^2.
}
\]

This is a genuine \(p^{-1}\) **joint two-port** Bessel estimate.

The native score frequency \(\gamma\) is not a new projector: \(C\) is
already the legal native additive coordinate on the synchronized physical
source.  The factor \(1/p\) outside the \(\gamma\)-sum is only normalized
frequency averaging.

Most importantly, the two outer ports have already been combined into
\((Z,Q)\) before the norm is taken.  Hence this is not the shared-projector
argument in which a one-port \(p^{-1}\) is later canceled by the inverse
frequency energy of the complementary port.

No scalar closure is claimed because the physical source still has to be
placed into this generic fixed-outer transform before outer-anchor squaring,
and the critical center locus still needs a separate weighted treatment.

---

## 1. Real fixed-outer center state

Fix

- one genuine prime \(p\);
- one exact nonzero level;
- one ordered pair of actual outer records \((s,u)\);
- one of the finitely many deterministic port-role cells.

After this finite refinement the two literal target chords are fixed:

\[
d_1=(A,V),
\qquad
d_2=(B,W).
\]

Write the center source ports as

\[
c_1=(X,X-j_1),
\qquad
c_2=(X,X-j_2).
\]

The fourth center root is recovered with bounded multiplicity from the fixed
exact level.

The genuine center state is

\[
\boxed{
\Phi(r)
=
(C_r,Z_r,Q_r)
\in
\mathbf F_p\times\mathbf F_p\times\mathbf F_p^\times.
}
\tag{1}
\]

Here

\[
C_r
=
P(X-j_1)+P(X-j_2),
\]

\[
Z_r
=
-\zeta(c_1,d_1)+\zeta(c_2,d_2),
\]

and

\[
Q_r
=
\theta(c_2,d_2)\theta(c_1,d_1)^{-1},
\]

with the repository's fixed orientation convention.

The generic-rank theorem proves that, outside the physical critical set,

\[
\boxed{
\#\{r:\Phi(r)=(c,z,q)\}
\le
D,
\qquad
D=M^{o(1)}.
}
\tag{2}
\]

The excluded set is exactly the union of

- the cleared Jacobian rank-drop carrier;
- the standard denominator / zero-phase charts;
- finitely many role-degenerate polynomial charts;
- the identically-critical outer specializations already separated in the
  fixed-outer rank-drop ledger.

---

## 2. Arbitrary Hilbert-valued coefficients

Let \(\mathcal H\) be any Hilbert space.

For every retained generic physical center record \(r\), choose

\[
a_r\in\mathcal H.
\]

The coefficient may retain, without summation or flattening,

- exact lifts;
- original p/q row provenance;
- A02/B03 path labels;
- opposite B09 data;
- exact carry;
- endpoint provenance;
- the original reciprocal-row factors;
- any other deterministic physical restriction.

No assumption is made that the coefficient factors across the two ports.

Define

\[
\boxed{
T_{\gamma,\xi,\chi}
=
\sum_r
a_r
e_p(\gamma C_r+\xi Z_r)
\chi(Q_r).
}
\tag{3}
\]

The transform is genuinely nonseparable in the two ports because \(Z_r\)
and \(Q_r\) are the physical **two-port** labels of the same center.

---

## 3. Exact joint Parseval

Orthogonality on

\[
G
=
\mathbf F_p\times\mathbf F_p\times\mathbf F_p^\times
\]

gives

\[
\begin{aligned}
&
\sum_{\gamma,\xi,\chi}
\|T_{\gamma,\xi,\chi}\|_{\mathcal H}^2
\\
&\qquad =
p^2(p-1)
\sum_{c,z,q}
\left\|
\sum_{\substack{r:\\
(C_r,Z_r,Q_r)=(c,z,q)}}
a_r
\right\|_{\mathcal H}^2.
\end{aligned}
\tag{4}
\]

For every label cell, (2) and vector-valued Cauchy give

\[
\left\|
\sum_{r\in{\rm cell}}a_r
\right\|^2
\le
D
\sum_{r\in{\rm cell}}\|a_r\|^2.
\tag{5}
\]

Therefore

\[
\boxed{
\sum_{\gamma,\xi,\chi}
\|T_{\gamma,\xi,\chi}\|^2
\le
D\,p^2(p-1)
\sum_r\|a_r\|^2.
}
\tag{6}
\]

No positivity of the coefficients is used.

---

## 4. Put the transform in the real B09 / graph-gap normalization

The genuine shared additive--Mellin synthesis normalization is

\[
\frac1{p\sqrt{p-1}}
\]

for the \((\xi,\chi)\) transform.

Average the already-legal native score frequency with probability measure

\[
\frac1p\sum_\gamma.
\]

From (6),

\[
\begin{aligned}
&
\frac1p
\sum_\gamma
\sum_{\xi,\chi}
\left\|
\frac{
T_{\gamma,\xi,\chi}
}{
p\sqrt{p-1}
}
\right\|^2
\\
&\qquad\le
\frac1p
\cdot
\frac1{p^2(p-1)}
\cdot
D\,p^2(p-1)
\sum_r\|a_r\|^2.
\end{aligned}
\]

Hence

\[
\boxed{
\frac1p
\sum_\gamma
\sum_{\xi,\chi}
\left\|
\frac{
T_{\gamma,\xi,\chi}
}{
p\sqrt{p-1}
}
\right\|^2
\le
\frac{D}{p}
\sum_r\|a_r\|^2.
}
\tag{7}
\]

With \(D=M^{o(1)}\),

\[
\boxed{
\text{generic fixed-outer joint center transform}
\quad\ll\quad
M^{o(1)}p^{-1}.
}
\tag{8}
\]

This is the same normalized power scale as the all-target-row literal B09
five-fibre theorem, but it acts on the **center through both ports at once**.

---

## 5. Why \(\gamma\) is legal and is not being counted as a second saving

On the synchronized fixed-outer source, one actual outer record gives

\[
\tau
=
C_{\rm outer}-C_r.
\]

Thus the center score \(C_r\) is already determined by the native additive
edge coordinate \(\tau\).

The \(\gamma\)-character in (3) is therefore the existing native additive
frequency, not a synthetic third Fourier projector.

Equation (7) does not claim an additional \(p^{-1}\) from \(\gamma\).

The only displayed power gain is the single \(p^{-1}\) associated with the
same graph-gap / B09 synthesis normalization already used in the physical
mixed theorem.

The \(1/p\) before the \(\gamma\)-sum is simply probability normalization.

---

## 6. Why the shared-projector no-go does not immediately apply

The sharp shared-projector barrier has the form

\[
\sum_\rho
\langle U_\rho,V_\rho\rangle,
\]

where one first proves a square-function estimate for \(U_\rho\), leaves
\(V_\rho\) as a separate complementary port, and finally applies Cauchy.
The \(p^{-1}\) on one side is then canceled by the \(p\)-sized inverse
frequency energy on the other.

Equation (7) has a different structure.

The two genuine ports have already been combined into the physical labels

\[
Z_r=-\zeta_1+\zeta_2,
\qquad
Q_r=\theta_2/\theta_1
\]

**before** the transform is bounded.

There is no second port transform left to synthesize after (7).

So (7) is a genuinely nonseparable two-port operator estimate, not a
separate-port Plancherel estimate.

This does not yet prove that the original scalar source enters the left side
of (7) with sufficient mass.  It only removes the generic fixed-outer
operator upper as a possible obstruction.

---

## 7. Direct sum over actual outer pairs costs nothing

Now allow the actual ordered outer pair \((s,u)\) to vary.

Keep it as an orthogonal Hilbert coordinate:

\[
\mathscr H
=
\bigoplus_{(s,u)}
\mathcal H_{s,u}.
\]

For each pair perform the finite role refinement and keep only its generic
centers.

Define

\[
\mathcal T_{\gamma,\xi,\chi}
=
\bigoplus_{(s,u)}
T_{\gamma,\xi,\chi}^{\,s,u}.
\tag{9}
\]

Then

\[
\|\mathcal T_{\gamma,\xi,\chi}\|_{\mathscr H}^2
=
\sum_{s,u}
\|T_{\gamma,\xi,\chi}^{\,s,u}\|^2.
\]

Summing (7) pairwise gives

\[
\boxed{
\frac1p
\sum_\gamma
\sum_{\xi,\chi}
\left\|
\frac{
\mathcal T_{\gamma,\xi,\chi}
}{
p\sqrt{p-1}
}
\right\|^2
\le
\frac{M^{o(1)}}p
\sum_{s,u,r}
\|a_{r;s,u}\|^2.
}
\tag{10}
\]

There is no triangle inequality over outer pairs and no outer-anchor
coherence factor.

This is exactly why the outer records must be retained as real Hilbert
coordinates rather than summed before the transform.

---

## 8. Exact remaining critical branch

Equation (10) pays the generic center locus.

The only fixed-outer local obstruction is now the set on which the generic
fibre theorem is unavailable:

\[
\boxed{
\mathcal F_{s,u}(X,j_1,j_2)=0
}
\tag{11}
\]

together with the finite denominator/role-degenerate carriers.

The global Schwartz--Zippel theorem gives an \(n^{-1}\) raw occupancy saving
at the historical \(p\asymp M\) scale, but the normalization audit correctly
shows that this does not by itself pay one synchronized common-boundary
square.

The local specialization split remains:

1. \(\mathcal F_{s,u}\not\equiv0\): a true center-surface critical branch;
2. \(\mathcal F_{s,u}\equiv0\): the outer pair lies on a bounded-degree
   exceptional outer carrier.

Thus the fixed-outer broad-label frontier has sharpened to

\[
\boxed{
\text{generic centers: joint }p^{-1}\text{ Bessel paid;}
\qquad
\text{critical centers: weighted local inverse still open.}
}
\tag{12}
\]

---

## 9. Interaction with the earlier positive-to-signed dichotomy

The earlier broad-label dichotomy says that failure of the original-weight
mixed second-moment transfer forces a positive fraction of the common-
boundary square onto fixed actual outer pairs with broad, anti-concentrated
\((Z,Q)\) labels and broad exact center scores.

Equation (10) shows that **broad generic centers are not an upper-bound
problem**: the joint \((C,Z,Q)\) transform already has the target \(p^{-1}\)
Bessel scale there.

So if a future correctly ordered lower still fails to close after (10), the
mass must be lost in one of two places:

1. the positive source cannot be placed into this transform before
   outer-anchor squaring; or
2. a polynomial fraction of the relevant coefficient energy lies on the
   critical/degenerate center carrier.

This is strictly narrower than the previous statement “large
\(R_{\rm eff}\) may be diffuse.”

---

## 10. Prime-scale scope

The proof of (7) itself is finite-field and does **not** require

\[
p\asymp M.
\]

The only input is the bounded physical fibre (2), which is valid on the
generic cleaned fixed-outer chart after the existing lift/provenance
restoration.

What *does* depend on prime scale is the treatment of the excluded critical
carrier.

At the historical scale \(p\asymp M\), weighted Schwartz--Zippel gives a
global raw \(n^{-1}\) cut.

At root scale \(p\asymp n\), the same global raw count is not power-saving
after physical lifts, so the book-local critical inverse remains genuinely
necessary.

---

## 11. Verdict

**PROVED**

\[
\boxed{
\frac1p
\sum_\gamma
\sum_{\xi,\chi}
\left\|
\frac{
T_{\gamma,\xi,\chi}
}{
p\sqrt{p-1}
}
\right\|^2
\le
M^{o(1)}p^{-1}
\sum_r\|a_r\|^2
}
\]

for the generic fixed-outer center family, with arbitrary Hilbert-valued
coefficients and all original physical decorations retained.

Also proved:

- the two ports are combined before the norm;
- actual outer pairs may be direct-summed with no coherence loss;
- the native center-score frequency is already legal;
- no denominator is frozen and no outer record is replaced.

**OPEN**

- placing a polynomial fraction of the original scalar bad mass into the
  left side before positive outer-anchor squaring;
- the weighted fixed-outer rank-drop/degenerate center branch;
- unrestricted scalar eighth closure.

The next work on this lane should therefore target the **critical center
carrier**, not another generic fixed-outer fibre or another separate-port
Bessel theorem.
