# Original positive scalar excess to a coherent nonprincipal additive–Mellin mode: exact transfer and the one-power book obstruction

**Status: PROVED exact original-weight transfer theorem and a sharp operator-level obstruction. The scalar eighth moment remains OPEN.**

This note attacks the current live interface

\[
\text{positive common-boundary scalar excess}
\Longrightarrow
\text{nonprincipal additive--Mellin signed/operator mass}
\]

without changing any of the four pieces that have repeatedly caused false closures:

1. the **original reciprocal-row weights**;
2. the **actual outer records** \((s,u)\);
3. the **projection order** (twist the physical walks first, then sum at a common boundary, then square);
4. the **complete Haar sampling normalization**.

The result is an exact dichotomy.

* There is a legitimate transfer, with no field-size loss:
  the nonprincipal spectrum sees the positive source divided only by the
  effective number of genuine \((H,\nu)\) labels inside one physical boundary bucket.
* On a root-private synchronized \(K\)-book this costs at most one factor \(K\).
* That factor cannot be removed by Parseval, bounded target fibres, one-port
  algebraicity, or any manipulation that only sees the current positive
  operator data. A diffuse label distribution saturates the loss, and the
  already-proved one-port relative-Sidon theorem is fully compatible with
  this saturation.

Thus a **lossless** transfer is not presently available. The missing input
has now been reduced to one falsifiable statement: synchronized two-port /
exact-level coupling must force a subpower effective label support (or else a
strict signed norm gain stronger than that support).

---

## 1. Use the real two-port walk operator, not a post-square projector

Fix one genuine old/native prime \(p\), one exact nonzero scalar level, and
one retained physical two-port carrier.

A physical walk is

\[
W=(r;s,u),
\]

where

* \(r\) is the full center record;
* \(s,u\) are the two **actual outer records**;
* the ordered graph boundary is
  \[
  \partial W=(a,b);
  \]
* the walk has the genuine additive half-voltage
  \[
  Z(W)\in\mathbf F_p;
  \]
* and the genuine one-character Mellin half-label
  \[
  Q(W)\in\mathbf F_p^\times.
  \]

Keep the exact C08/C02 reciprocal-row weight

\[
\boxed{
\omega(W)
=
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}.
}
\tag{1}
\]

Nothing below replaces (1) by a uniform pad.

For every boundary \(b_0=(a,b)\), additive label \(h\), and multiplicative
label \(q\), define the **actual projected cell mass**

\[
A_{b_0}(h,q)
=
\sum_{\substack{W:\ \partial W=b_0\\ Z(W)=h,\ Q(W)=q}}
\omega(W).
\tag{2}
\]

The outer records \(s,u\) remain part of the identity of every summand in
(2). They are not declared orthogonal and are not forgotten before the
physical boundary projection. Equation (2) is exactly the projection order
of the real two-port operator.

Define

\[
P_{b_0}
=
\sum_{h,q}A_{b_0}(h,q).
\tag{3}
\]

Then the untwisted positive common-boundary Hilbert--Schmidt source is

\[
\boxed{
\mathcal C_{\rm pos}
=
\sum_{b_0}P_{b_0}^2
=
\|K_{0,1}\|_{HS}^2.
}
\tag{4}
\]

This is the same positive quantity obtained by first summing physical walks
with a common boundary and only then taking the square.

For
\[
\xi\in\mathbf F_p,\qquad
\chi\in\widehat{\mathbf F_p^\times},
\]
define, exactly as in the genuine C08 factorization,

\[
K_{\xi,\chi}(b_0)
=
\sum_{h,q}
A_{b_0}(h,q)e_p(\xi h)\chi(q).
\tag{5}
\]

Equivalently, the phase is attached to every physical walk before the
boundary sum.

---

## 2. Exact full-Haar and nonprincipal identities

Character orthogonality gives

\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi}\sum_{\chi}
\|K_{\xi,\chi}\|_{HS}^2
=
\sum_{b_0,h,q}A_{b_0}(h,q)^2.
}
\tag{6}
\]

For the principal multiplicative character,

\[
\frac1{p(p-1)}
\sum_{\xi}
\|K_{\xi,1}\|_{HS}^2
=
\frac1{p-1}
\sum_{b_0,h}
\left(\sum_q A_{b_0}(h,q)\right)^2.
\tag{7}
\]

Therefore the **exact normalized nonprincipal mass** is

\[
\boxed{
\mathcal V_{\rm np}
:=
\frac1{p(p-1)}
\sum_{\xi}\sum_{\chi\ne1}
\|K_{\xi,\chi}\|_{HS}^2
=
\sum_{b_0,h,q}A_{b_0}(h,q)^2
-
\frac1{p-1}
\sum_{b_0,h}
\left(\sum_q A_{b_0}(h,q)\right)^2.
}
\tag{8}
\]

No sparse character bank has been renormalized to mass one. The factor
\(1/[p(p-1)]\) is the original complete-Haar sampling measure.

Also

\[
\sum_{b_0,h}
\left(\sum_q A_{b_0}(h,q)\right)^2
\le
\sum_{b_0}
\left(\sum_{h,q}A_{b_0}(h,q)\right)^2
=
\mathcal C_{\rm pos}.
\tag{9}
\]

Put

\[
\mathcal Q
=
\sum_{b_0,h,q}A_{b_0}(h,q)^2,
\qquad
\boxed{
R_{\rm eff}
=
\frac{\mathcal C_{\rm pos}}{\mathcal Q}.
}
\tag{10}
\]

Then (8)--(10) give the exact transfer inequality

\[
\boxed{
\mathcal V_{\rm np}
\ge
\mathcal C_{\rm pos}
\left(
\frac1{R_{\rm eff}}
-
\frac1{p-1}
\right).
}
\tag{11}
\]

In particular, if

\[
R_{\rm eff}\le\frac{p-1}{2},
\tag{12}
\]

then

\[
\boxed{
\mathcal V_{\rm np}
\ge
\frac{\mathcal C_{\rm pos}}{2R_{\rm eff}}.
}
\tag{13}
\]

Since (13) is a normalized average over the genuine modes, at least one
actual mode satisfies

\[
\boxed{
\chi_*\ne1,
\qquad
\|K_{\xi_*,\chi_*}\|_{HS}^2
\ge
\frac{\mathcal C_{\rm pos}}{2R_{\rm eff}}.
}
\tag{14}
\]

There is no \(p\)-pigeonhole loss in (14). The only loss is the physical
label-dispersion factor \(R_{\rm eff}\).

---

## 3. Meaning of \(R_{\rm eff}\)

For a single boundary put

\[
Q_{b_0}=\sum_{h,q}A_{b_0}(h,q)^2,
\qquad
R_{b_0}=\frac{P_{b_0}^2}{Q_{b_0}}.
\tag{15}
\]

Thus \(R_{b_0}\) is the weighted effective number of genuine
\((H,\nu)\)-cells occupied after the correct physical boundary projection.

The global number (10) is the positive-square weighted harmonic aggregation

\[
\frac1{R_{\rm eff}}
=
\sum_{b_0}
\frac{P_{b_0}^2}{\mathcal C_{\rm pos}}
\frac1{R_{b_0}}.
\tag{16}
\]

Hence a lossless transfer at the original scalar exponent requires

\[
\boxed{
R_{\rm eff}=M^{o(1)}
}
\tag{17}
\]

on a polynomial fraction of the positive source.

A bounded fibre theorem for one fixed \((H,\nu)\) does **not** imply (17).
It controls how many physical walks may land in one cell; (17) asks how many
different cells the positive mass uses.

This is exactly the direction in which the present one-port relative-Sidon
theorem points: generic physical port geometry may have almost all labels
different.

---

## 4. Root-private synchronized \(K\)-book: the exact surviving transfer loses one factor \(K\)

Now specialize to the canonical root-private synchronized book

\[
\mathcal B=\{R_1,\dots,R_K\}
\]

from
\`notes/integrator-zero-curl-heavy-strip-inverse.md\` and
\`notes/integrator-crt-strip-to-clean-two-port-theta.md\`.

A retained walk is indexed by an ordered triple of distinct leaves

\[
(s,r,u).
\]

The boundary roots are chosen from the actual outer records \(s,u\).
Because the book is globally root-private, an ordered physical boundary
\((a,b)\) determines the two outer records \((s,u)\) uniquely whenever that
boundary occurs in the book.

Therefore, after \((a,b)\) is fixed, the only remaining book leaf is the
center \(r\). Hence

\[
\boxed{
\#\{W\in\mathcal B:\partial W=(a,b)\}
\le K-2.
}
\tag{18}
\]

Consequently each boundary has at most \(K-2\) occupied \((H,\nu)\) cells,
and by Cauchy

\[
Q_{b_0}
\ge
\frac{P_{b_0}^2}{K-2}.
\tag{19}
\]

Summing,

\[
\boxed{
R_{\rm eff}\le K-2.
}
\tag{20}
\]

Combining (11) and (20),

\[
\boxed{
\mathcal V_{\rm np}
\ge
\mathcal C_{\rm pos}
\left(
\frac1{K-2}
-
\frac1{p-1}
\right).
}
\tag{21}
\]

Thus, throughout \(K\le(p+1)/2\),

\[
\boxed{
\mathcal V_{\rm np}
\gg
\frac{\mathcal C_{\rm pos}}K.
}
\tag{22}
\]

This is the strongest unconditional positive-to-nonprincipal transfer
available from the complete synchronized book without a new cross-port
arithmetic theorem.

On a dyadic book with

\[
N_{g(R)}\asymp G,
\]

every walk has the original size

\[
\omega(W)\asymp G^{-4}.
\]

The existing positive common-boundary extraction gives

\[
\mathcal C_{\rm pos}
\gg
K^4G^{-8}M^{-o(1)}.
\tag{23}
\]

Therefore (22) gives the genuine signed lower

\[
\boxed{
\mathcal V_{\rm np}
\gg
K^3G^{-8}M^{-o(1)}.
}
\tag{24}
\]

The missing factor is exactly one power of the center-book length \(K\).

No row population was replaced, and no artificial orthogonality of the
outer records was introduced.

---

## 5. The one-power loss is sharp at the operator-information level

The factor in (13) cannot be removed using only

* the positive boundary masses \(P_{b_0}\);
* the original nonnegative walk weights;
* the true outer-record identities as atom provenance;
* a bound on individual \((H,\nu)\) fibres;
* complete-Haar orthogonality.

Fix one boundary and split its positive mass \(P\) equally among \(R\)
distinct genuine-label cells, all with the same additive coordinate:

\[
A(h_0,q_j)=P/R,
\qquad
1\le j\le R.
\tag{25}
\]

Then

\[
\mathcal Q=P^2/R,
\tag{26}
\]

and (8) is **exactly**

\[
\boxed{
\mathcal V_{\rm np}
=
P^2
\left(
\frac1R-\frac1{p-1}
\right).
}
\tag{27}
\]

Thus the lower (11) is attained.

This model may even be taken with one atom per label, so every nontrivial
label fibre has size one. Therefore stronger bounded-fibre theorems do not
remove the \(R\)-loss.

There is also no universal rescue by selecting one exceptional Fourier
mode. In the abstract label group
\(\mathbf F_p\times\mathbf F_p^\times\), choose \(R\) distinct labels
pseudorandomly and give them equal mass. By the standard
Hoeffding/Bernstein bound and a union bound over the \(p(p-1)\) characters,
there exist such label sets for which every nontrivial Fourier coefficient
has

\[
\boxed{
|S_{\xi,\chi}|^2
\ll
\frac{P^2\log p}{R}
}
\tag{28}
\]

(up to an absolute constant).

Equation (28) is an operator-level obstruction, not a claimed cubic
counterfamily. Its role is precise:

> any proof that uses only the currently recorded positive mass, weights,
> outer identities, fibre caps and abstract Fourier orthogonality cannot
> force a lossless coherent mode.

A successful proof must use an additional **arithmetic relation among the
actual synchronized two-port labels**.

---

## 6. Why the existing one-port cubic geometry does not supply that relation

The integrator theorem
\`notes/integrator-fixed-port-relative-sidon.md\` proves that a generic fixed
physical one-port curve is uniformly relative-Sidon:

\[
E_G(A)\asymp_P |A|^2
\]

for every subset of the live label curve.

So a \(K\)-point one-port image with \(K^{1-o(1)}\) genuinely different
labels is not an artificial combinatorial pathology; it is exactly
compatible with the physical cubic geometry already proved.

Likewise

\`checkpoints/c01-critical-star-port-label-low-doubling.md\`

shows that low doubling of a large label subset is an inverse conclusion
only after an additional near-equality / synchronized-star hypothesis. It
is not a consequence of positive mass alone.

Therefore the factor \(K\) in (22) cannot be removed by invoking merely

* bounded one-port fibres;
* one-port algebraicity;
* one-port relative energy;
* more relative anchors.

The gain, if it exists, must come from the **two companion ports sharing the
same center record, exact level and CRT provenance**.

---

## 7. Exact interaction with the two existing signed upper routes

### 7.1 Root-scale fixed-mode mixed B09 upper

\`notes/support-reverse-mixed-b09-pencil.md\` is pointwise in one shared
nontrivial additive frequency and one nonprincipal Mellin character on its
stated thick root-scale source/target shores.

Equation (14) produces a genuine Mellin-nonprincipal mode, but it may have additive frequency \(\xi_*=0\).  The root-scale mixed B09 theorem requires **both** \(\xi\ne0\) and \(\chi\ne1\).  Use `checkpoints/adversarial-verifier-double-nontrivial-transfer.md`: exact inclusion--exclusion shows that when \(R_{\rm eff}\le p/4\), the same \(\mathcal C_{\rm pos}/(2R_{\rm eff})\) lower survives on the double-nontrivial sector \(\xi\ne0,\chi\ne1\).  Outside that regime the additive-zero slice must be paid separately.
However that note is a one-leg source-pair operator theorem; the present
\(K_{\xi,\chi}\) is the complete two-port common-boundary operator.  A legal
closure still needs the already-identified port-factorization/aggregation
step showing that the same selected mode is controlled after the two genuine
ports and outer records are composed.  This note does not silently identify
those two operators.

Even after such a typed comparison is supplied, the positive lower inherited
from the book is only

\[
\|K_{\xi_*,\chi_*}\|_{HS}^2
\gg
\mathcal C_{\rm pos}/R_{\rm eff}.
\tag{29}
\]

So the pointwise signed saving would have to beat the physical dispersion
factor \(R_{\rm eff}\).  On the unconditional book bound, that means beating
one full factor \(K\).

The currently integrated bounded-codegree / one-port-Sidon estimates are
critical-line sharp and do not provide this extra \(K\).

### 7.2 Historical full-Haar fourth upper

The old large-prime true-root receiver gives a power saving for a **complete
Haar averaged fourth** of its original record matrix, with the original
sampling measure.  That record matrix is not automatically the present
two-port boundary operator, so a separate typed comparison is required
before the two inequalities can be combined.

The sampling warning is nevertheless exact.  For **any** future comparison
which identifies the same operator family, a single selected mode cannot be
inserted into a complete Haar average at unit mass.  From (8), Cauchy/Jensen
over the nonprincipal mode set gives

\[
\frac1{p(p-1)}
\sum_{\xi}\sum_{\chi\ne1}
\|K_{\xi,\chi}\|_{HS}^4
\gg
\mathcal V_{\rm np}^2,
\tag{30}
\]

up to the harmless factor \((p-2)/(p-1)\).  Hence such an averaged fourth
lower necessarily carries the squared effective-support loss

\[
\boxed{
\text{fourth lower}
\gtrsim
\mathcal C_{\rm pos}^2/R_{\rm eff}^2.
}
\tag{31}
\]

This is the sampling-normalization form of the historical rank gap.  It does
not claim that the currently proved record-matrix fourth upper has already
been transferred to \(K\).

---

## 8. Strongest obstruction and exact successor

The attempted **lossless** transfer is therefore false at the level of the
currently available operator information.

What survives is the exact theorem (11), and on the canonical synchronized
book the concrete bound (22).

There are only three ways to turn the existing signed/operator saving into
the main scalar theorem.

### A. Two-port spectral compression

Prove on a polynomial fraction of the positive source that

\[
\boxed{
R_{\rm eff}=M^{o(1)}.
}
\tag{32}
\]

Equivalently, after the real boundary projection the actual
\((H,\nu)\)-cell collision energy must satisfy

\[
\boxed{
\sum_{b_0,h,q}A_{b_0}(h,q)^2
\ge
M^{-o(1)}
\sum_{b_0}P_{b_0}^2.
}
\tag{33}
\]

Then (13)--(14) give the requested essentially lossless nonprincipal mode
with the correct sampling normalization.

Because one-port curves are relative-Sidon, (32) must use synchronized
two-port / exact-level coupling.

### B. Strict signed norm beyond the dispersion loss

Keep \(R_{\rm eff}\) large but prove a pointwise mixed operator saving
strictly stronger than \(R_{\rm eff}\) on the same physical book.

For the unconditional \(K\)-book this means a new \(K^{1+\epsilon}\)-type
strictness beyond the current bounded-codegree Schur line.

### C. Pay the diffuse branch positively

Prove that

\[
R_{\rm eff}\ge n^c
\]

on a positive-mass synchronized family forces a bounded-degree
characteristic-zero carrier, a repeated absolute score/shift, or another
already-paid cross-prime structure.

Then the signed route handles the compressed branch and the arithmetic
carrier machinery handles the diffuse branch.

This is now the cleanest continuation because it turns the failed transfer
into a genuine dichotomy rather than another attempt to improve a sharp
Parseval inequality.

---

## 9. Verdict

**PROVED**

* exact original-weight positive-to-nonprincipal identity (8);
* exact transfer (11) with the complete sampling normalization;
* preservation of actual outer records and the true twist-before-square
  projection order;
* \(R_{\rm eff}\le K\) on a root-private synchronized \(K\)-book;
* a genuine surviving lower
  \[
  \mathcal V_{\rm np}\gg \mathcal C_{\rm pos}/K;
  \]
* sharpness of the effective-support loss at the present operator-information
  level.

**NOT PROVED**

* \(R_{\rm eff}=M^{o(1)}\) for the true synchronized cubic book;
* a pointwise signed norm saving strong enough to beat \(K\);
* a theorem paying every large-\(R_{\rm eff}\) book by the existing carrier
  ledger.

So the unrestricted scalar theorem remains open, but the transfer problem is
no longer ambiguous: **one full center-support factor is the exact surviving
obstruction.**


---

## 10. Mechanical normalization regression

The exact finite-Haar identities, nonprincipal subtraction, flat-cell
sharpness model, and the \(K\)-book support count are checked by

\`experiments/check_main_positive_to_nonprincipal_transfer.js\`.

GitHub Actions **Integrator support regressions**, run
\`47164214855\`, passed this new step together with the existing integrator
suite.  The regression printed

\[
\texttt{fullAverage}=8.375=\texttt{Q},
\qquad
\texttt{npAverage}=6.6875
=\texttt{Q}-\texttt{principalSlice},
\]

and the flat sharpness test gave

\[
\texttt{flatV}=1.5=\texttt{predictedFlatV}.
\]

These finite checks validate the normalization algebra only; they are not
evidence for the unresolved synchronized two-port compression theorem.
