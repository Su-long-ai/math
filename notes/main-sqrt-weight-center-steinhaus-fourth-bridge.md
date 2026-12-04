# Root-private synchronized book: center-Steinhaus square-root lift gives a lossless double-nontrivial fourth-moment lower

**Status: PROVED exact lower bridge. A matching square-root-lift upper is OPEN. The scalar eighth remains OPEN.**

This note attacks the exact one-power obstruction left by the original-weight
second-moment transfer.

The previous positive-to-signed theorem uses the genuine walk weight

\[
\omega(W)
=
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}
\]

directly as an operator coefficient. Parseval then sees an \(\ell^2\) mass
and inevitably loses the effective label support \(R_{\rm eff}\), which is
as large as one full center-book factor \(K\).

On a root-private synchronized book there is a different exact Hilbert
embedding.

* keep every original physical walk and every original outer record;
* replace the operator amplitude by \(\sqrt{\omega(W)}\);
* insert one independent unit phase on the **actual center record**;
* keep the genuine additive voltage and literal B09 Mellin phase;
* take a fourth moment.

The diagonal of that fourth moment recovers the original common-boundary
positive square **exactly**. Because the auxiliary phase is a diagonal
unitary on the real center Hilbert axis, the genuine two-port factorization
survives.

The resulting lower may be placed directly on the sector

\[
\xi\ne0,\qquad \chi\ne1
\]

with the original complete-Haar normalization and **no \(R_{\rm eff}\) or
\(K\) loss**.

What is not proved is the corresponding upper for this square-root-lift
operator. Existing original-weight second/fourth moment estimates must not
be silently reused.

---

## 1. Canonical root-private book and one walk per center

Work on one deterministic clean two-port reservoir extracted from a
root-private synchronized \(K\)-book

\[
\mathcal B=\{R_1,\dots,R_K\}.
\]

Use the canonical ordered-triple walk

\[
W_r(s,u),
\qquad
s,r,u\in\mathcal B
\text{ distinct},
\]

from notes/integrator-crt-strip-to-clean-two-port-theta.md.

For a fixed ordered physical graph boundary

\[
b=(a_1,a_2),
\]

root privacy determines the two actual outer records \((s,u)\) uniquely.
After \((s,u)\) and \(b\) are fixed, each eligible center record \(r\)
contributes at most one canonical walk \(W_r(s,u)\).

Thus we may write

\[
\mathcal W_b
=
\{W_r:r\in\mathcal R_b\}
\]

with the center index \(r\) injective on \(\mathcal W_b\).

Each walk retains

\[
Z(W)\in\mathbf F_p,
\qquad
Q(W)\in\mathbf F_p^\times
\]

and the exact original weight

\[
\boxed{
\omega(W)
=
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}.
}
\tag{1}
\]

Put

\[
P_b
=
\sum_{W\in\mathcal W_b}\omega(W),
\qquad
\boxed{
\mathcal C_{\rm pos}
=
\sum_b P_b^2.
}
\tag{2}
\]

This is the original positive common-boundary square on the selected
reservoir.

---

## 2. Square-root-lifted physical operator

Let

\[
\zeta=(\zeta_r)_{r\in\mathcal B}
\]

be unit complex numbers, one for each actual center record.

For

\[
\xi\in\mathbf F_p,
\qquad
\chi\in\widehat{\mathbf F_p^\times},
\]

define

\[
\boxed{
\widetilde K_{\xi,\chi}^{\zeta}(b)
=
\sum_{W_r\in\mathcal W_b}
\zeta_r\,
\sqrt{\omega(W_r)}\,
e_p(\xi Z(W_r))
\chi(Q(W_r)).
}
\tag{3}
\]

No physical walk is copied or removed.

The amplitude is

\[
\sqrt{\omega(W_r)}
=
\frac1{N_{g(r)}\sqrt{N_{g(s)}N_{g(u)}}}.
\tag{4}
\]

Since the original two-port weight factorizes as

\[
\omega(W_r)
=
\omega_1(r,s)\omega_2(r,u),
\]

with

\[
\omega_1(r,s)
=
\frac1{N_{g(r)}N_{g(s)}},
\qquad
\omega_2(r,u)
=
\frac1{N_{g(r)}N_{g(u)}},
\]

we also have the exact square-root factorization

\[
\boxed{
\sqrt{\omega(W_r)}
=
\sqrt{\omega_1(r,s)}
\sqrt{\omega_2(r,u)}.
}
\tag{5}
\]

Thus the genuine center-state factorization survives:

\[
\boxed{
\widetilde K_{\xi,\chi}^{\zeta}
=
\widetilde X_{\xi,\chi}\,
U_\zeta D\,
\widetilde Y_{\xi,\chi},
}
\tag{6}
\]

where

* \(\widetilde X,\widetilde Y\) use the square roots of the original port
  weights;
* \(D\) is the existing cross-code diagonal sign;
* \(U_\zeta\) is the diagonal unitary
  \[
  U_\zeta(r,\sigma)=\zeta_r.
  \]

The full center record remains an orthogonal Hilbert coordinate.
The auxiliary phase is inserted **before** the common-boundary square and
does not modify the outer records, exact level, voltage, Mellin phase, or
sampling normalization.

---

## 3. Exact center-Steinhaus fourth moment at one boundary

Now take the \(\zeta_r\) independently uniform on the unit circle.

For fixed \(b,\xi,\chi\), write

\[
a_r
=
\sqrt{\omega(W_r)}
e_p(\xi Z(W_r))
\chi(Q(W_r)).
\]

Then

\[
|a_r|^2=\omega(W_r).
\]

The standard Steinhaus fourth-moment identity gives

\[
\mathbb E_\zeta
\left|
\sum_{r\in\mathcal R_b}\zeta_r a_r
\right|^4
=
2\left(\sum_r|a_r|^2\right)^2
-
\sum_r|a_r|^4.
\]

Hence

\[
\boxed{
\mathbb E_\zeta
|\widetilde K_{\xi,\chi}^{\zeta}(b)|^4
=
2P_b^2
-
\sum_{W\in\mathcal W_b}\omega(W)^2.
}
\tag{7}
\]

This identity is independent of \((\xi,\chi)\).

Since

\[
\sum_W\omega(W)^2
\le
\left(\sum_W\omega(W)\right)^2
=P_b^2,
\]

we obtain

\[
\boxed{
\mathbb E_\zeta
|\widetilde K_{\xi,\chi}^{\zeta}(b)|^4
\ge
P_b^2.
}
\tag{8}
\]

Summing the physical boundaries,

\[
\boxed{
\mathbb E_\zeta
\sum_b|\widetilde K_{\xi,\chi}^{\zeta}(b)|^4
\ge
\mathcal C_{\rm pos}.
}
\tag{9}
\]

No matrix singular-value claim is being smuggled into (9).

---

## 4. Lossless lower on the double-nontrivial additive–Mellin sector

Let

\[
\mathfrak M_{\rm mix}
=
\{(\xi,\chi):
\xi\ne0,\ \chi\ne1\}.
\]

Its size is

\[
|\mathfrak M_{\rm mix}|
=
(p-1)(p-2).
\]

Keep the **original complete-Haar normalization**

\[
\frac1{p(p-1)}.
\]

Average (9) over the double-nontrivial modes:

\[
\mathbb E_\zeta
\frac1{p(p-1)}
\sum_{\xi\ne0}\sum_{\chi\ne1}
\sum_b
|\widetilde K_{\xi,\chi}^{\zeta}(b)|^4
\ge
\frac{p-2}{p}\,
\mathcal C_{\rm pos}.
\tag{10}
\]

Therefore some deterministic center phase choice \(\zeta_*\) satisfies

\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi\ne0}\sum_{\chi\ne1}
\sum_b
|\widetilde K_{\xi,\chi}^{\zeta_*}(b)|^4
\ge
\frac{p-2}{p}\,
\mathcal C_{\rm pos}.
}
\tag{11}
\]

In particular, there exists an actual double-nontrivial mode

\[
\xi_*\ne0,
\qquad
\chi_*\ne1
\]

such that

\[
\boxed{
\sum_b
|\widetilde K_{\xi_*,\chi_*}^{\zeta_*}(b)|^4
\ge
\frac{p-2}{p}\mathcal C_{\rm pos}.
}
\tag{12}
\]

There is no \(R_{\rm eff}\), \(K\), or field-size pigeonhole loss.

The old one-power book loss was a consequence of asking a **second moment
with coefficient \(\omega\)** to recover a positive square.
A fourth moment with coefficient \(\sqrt\omega\) has the correct homogeneity.

---

## 5. Original weights are recovered, not replaced

The operator amplitude in (3) is \(\sqrt\omega\), but the positive scalar
quantity recovered in (7)--(12) is exactly

\[
P_b^2
=
\left(\sum_W\omega(W)\right)^2.
\]

Thus the square-root lift is a Hilbert embedding of the original positive
measure, analogous to the existing B09 coefficient convention

\[
A_{\rm atom}
=
\sqrt{d\mu_{\rm atom}}\,z_{\rm atom}.
\]

It does **not** replace the row populations by a new measure.

On a dyadic \(K\)-book,

\[
N_{g(R)}\asymp G,
\qquad
\omega(W)\asymp G^{-4},
\]

and the existing reservoir gives

\[
\mathcal C_{\rm pos}
\gg
K^4G^{-8}M^{-o(1)}.
\]

Therefore (11) yields

\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi\ne0,\chi\ne1}
\sum_b
|\widetilde K_{\xi,\chi}^{\zeta_*}(b)|^4
\gg
K^4G^{-8}M^{-o(1)}.
}
\tag{13}
\]

Compare the original-weight second-moment lower

\[
\mathcal V_{\rm mix}
\gg
K^3G^{-8}M^{-o(1)}.
\]

The missing center factor \(K\) has disappeared from the lower side.

---

## 6. Why center phases are legal but arbitrary walk phases would not be

One could trivially randomize every physical walk independently, but that
would destroy the real two-port factorization and would not be a useful
operator for the existing upper machinery.

The present randomization uses only

\[
\zeta_r
\]

on the actual center record.

Because a root-private fixed boundary determines its outer pair and has at
most one canonical walk per center, center randomization is already enough
for (7).

At the same time it is exactly a diagonal unitary on the intermediate
center-state Hilbert space, so (6) remains physical.

This is the maximal randomization needed here while staying compatible with
the existing two-port architecture.

---

## 7. Interaction with the existing eighth-edge closing theorem

C08 checkpoint 19 proves:

> after fixing seven decorated crossed transitions in two genuine
> common-boundary words, equality of their physical \((H,\nu)\) labels leaves
> only \(M^{o(1)}\) possibilities for the eighth edge.

That support theorem is unchanged by

* replacing a nonnegative edge amplitude by its square root;
* multiplying a center coordinate by a unit \(\zeta_r\).

Thus the **local algebraic closing fibre** required by a fourth-moment upper
remains paid.

Likewise the exact factorization

\[
K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}
\]

survives as (6).

What does **not** survive automatically is the numerical normalization of
the old upper bounds. The square-root edge weights have different
\(\ell^1/\ell^2\) sizes, and any estimate stated for the original walk
coefficient \(\omega\) must be recomputed.

So the new live upper problem is not another voltage/holonomy fibre theorem.
It is a center/prefix aggregation estimate for

\[
\boxed{
\widetilde X_{\xi,\chi}U_\zeta D\widetilde Y_{\xi,\chi}
}
\tag{14}
\]

with square-root port weights.

---

## 8. Sharp no-go: a phase-uniform strict upper is impossible

The first draft of this note suggested seeking a bound of the form

\[
\frac1{p(p-1)}
\sum_{\xi\ne0,\chi\ne1}
\sum_b
|\widetilde K_{\xi,\chi}^{\zeta}(b)|^4
\le
n^{-\eta+o(1)}\mathcal C_{\rm pos}
\tag{15}
\]

uniformly in the center diagonal unitary \(U_\zeta\).

That target is **impossible**.

Indeed (10) states

\[
\mathbb E_\zeta
\frac1{p(p-1)}
\sum_{\xi\ne0,\chi\ne1}
\sum_b
|\widetilde K_{\xi,\chi}^{\zeta}(b)|^4
\ge
\frac{p-2}{p}\mathcal C_{\rm pos}.
\tag{16}
\]

Therefore

\[
\boxed{
\sup_\zeta
\frac1{p(p-1)}
\sum_{\xi\ne0,\chi\ne1}
\sum_b
|\widetilde K_{\xi,\chi}^{\zeta}(b)|^4
\ge
\frac{p-2}{p}\mathcal C_{\rm pos}.
}
\tag{17}
\]

So no theorem which is blind to the inserted center unitary can beat the
original positive square by a fixed power.

This is not a weakness of the available B09 upper. It is a literal
diagonal obstruction.

The fourth-moment lift has changed the old normalization problem

\[
\text{positive }L^1\text{ mass}
\to
\text{signed }L^2\text{ mass}
\]

into the critical-line identity

\[
\text{positive square}
\leftrightarrow
\text{fourth-moment diagonal}.
\]

A Sidon-perfect joint label set already saturates this line.  Better local
closing fibres cannot remove it.

Hence the square-root lift is a **diagnostic theorem, not a closure theorem**.

A useful signed successor must instead do one of the following.

1. keep the **actual physical** center phase (no auxiliary Steinhaus
   randomization) and prove a centered/nonprincipal lower from the scalar
   source;
2. subtract the normalization-forced diagonal/principal component at the
   Hilbert stage and estimate the resulting centered covariance;
3. use extra physical holes, switch weights, or nonlinear B09 holonomy to
   force off-diagonal structure beyond the Sidon diagonal;
4. derive an arithmetic inverse from near-saturation of the diagonal line.

This is exactly consistent with the current main centered kernel

\[
K^\circ(t,t')
=
R_{t'-t}-\frac{R_tR_{t'}}{R_0},
\]

where the forced principal component is removed before seeking the missing
one-power contraction.

---

## 9. Relation to the new antisymmetric B09 ladder kernel

Main now proves the gauge-free normal form

\[
\varphi(d,c)=-\varphi(c,d)
\]

and writes principal ladder holonomy as the antisymmetric minor

\[
\varphi(a,b)\varphi(a',b')
-
\varphi(a,a')\varphi(b,b')
=0.
\]

The square-root lift is complementary to that result.

* The present theorem supplies a lossless fourth-moment lower on
  double-nontrivial physical modes after an allowed center diagonal unitary.
* The antisymmetric B09 theorem gives an exact low-rank equation for the
  principal ladder population.
* C08 checkpoint 19 pays the local equal-\((H,\nu)\) closing fibre.

Therefore a natural next upper is a **center-randomized antisymmetric-minor
fourth moment**: prove that a large value of (14) either gains the missing
power from nonprincipal B09 cancellation or forces polynomial occupation of
the antisymmetric-minor zero set, which can then be attacked as a
bounded-degree physical carrier.

No claim of this final upper is made here.

---

## 10. Verdict

**PROVED**

\[
\boxed{
\text{original positive common-boundary square}
\Longrightarrow
\text{square-root-lift double-nontrivial fourth mass}
}
\]

with

* original physical walks;
* actual outer records;
* the true projection order;
* exact reciprocal-row weights recovered on the diagonal;
* original complete-Haar sampling normalization;
* no \(R_{\rm eff}\) or \(K\) loss;
* a legal center-state diagonal unitary preserving the real two-port
  factorization.

**OPEN**

the square-root-lift fourth-moment upper for

\[
\widetilde X_{\xi,\chi}U_\zeta D\widetilde Y_{\xi,\chi}.
\]

The lower-side one-power homogeneity loss can be removed, but only by moving the problem onto an exactly sharp fourth-moment diagonal.  Therefore this bridge does not supersede the centered/physical transfer problem; it proves why a phase-uniform fourth-moment shortcut cannot close it.
