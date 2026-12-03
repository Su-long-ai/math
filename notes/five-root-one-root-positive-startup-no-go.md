# One-root padded startup is normalization-sharp: rooted joint spectrum cannot by itself close the positive same-level reservoir

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** exact positive-normalization no-go for using the rooted \((\zeta,\nu)\) transfer as the first positive squaring step.  The rooted spectral theorems remain valid and useful after a genuine two-center/common-boundary lower has already been produced.  Scalar eighth remains OPEN.

The recent rooted results prove strong physical facts:

* one rooted \((\zeta,\nu)\) cell has only \(M^{o(1)}\) complete output states;
* almost all rooted joint Plancherel energy lies on
  \(\xi\ne0,\chi\ne\mathbf1\);
* the all-cross-row joint transform has the target \(n^{-1}\) operator
  scale.

It is tempting to apply these directly to the positive A01 same-level
reservoir
\[
 \mathcal E_R
   =\sum_{p,t\ne0}W_{p,R}(t)^2 .
\]
This note shows that such a **one-root startup** loses an unavoidable copy
of the single-record weight.  It is the same normalization phenomenon as
the general one-center necklace no-go, now in the actual A01 reciprocal-row
measure.

## 1. Dyadic record weights

On one first-prime row dyadic
\[
                         N_g\asymp R,
\]
one physical four-root record has positive weight
\[
 \boxed{
                         \omega_R\asymp {1\over n^2R}.
 }
\tag{1}
\]

For fixed \(p,t\), let
\[
                         m_{p,t}
\]
be the number of retained records on this dyadic.  Up to the standing
subpower row variation,
\[
                         W_{p,R}(t)
       \asymp
                         m_{p,t}\omega_R .
\tag{2}
\]

Therefore the original positive same-level pair mass is
\[
 \boxed{
                         W_{p,R}(t)^2
       \asymp
                         m_{p,t}^2\omega_R^2 .
 }
\tag{3}
\]

This is the quantity entering the A01 self-bootstrap.

## 2. Rooting once introduces another \(\omega_R^2\)

Fix one source record \(e\) among the \(m_{p,t}\) records and regard the
other records as leaves.

Each rooted leaf edge in the positive pair measure has weight
\[
                         \omega_R^2 .
\tag{4}
\]

Let the genuine joint labels of those leaves be
\[
                         (\zeta,\nu).
\]
The proved complete rooted fibre is \(M^{o(1)}\), so after dyadic thinning
the rooted joint cell energy is, up to subpower factors,
\[
\begin{aligned}
 Q_e
 &:=
 \sum_{\zeta,\nu}
 \left(
 \sum_{\substack{e'\\(\zeta,\nu)(e,e')=(\zeta,\nu)}}
 \omega_R^2
 \right)^2
\\
 &\asymp
 m_{p,t}\,\omega_R^4 .
\end{aligned}
\tag{5}
\]

Summing over the \(m_{p,t}\) possible roots,
\[
 \boxed{
 Q_{p,t}^{\rm rooted}
 \asymp
 m_{p,t}^2\omega_R^4
 =
 \omega_R^2\,W_{p,R}(t)^2 .
 }
\tag{6}
\]

Thus the rooted joint-spectrum quantity is **two powers of the one-record
weight below** the original positive same-level pair mass.

This is not a weakness of the fibre theorem.  Equality in (6) is attained
when the joint label map is injective, which is completely compatible with
the current physical geometry.

## 3. Global rooted lower

Sum (6):
\[
 \boxed{
 Q_R^{\rm rooted}
 \asymp
 M^{o(1)}
 {1\over n^4R^2}
 \mathcal E_R .
 }
\tag{7}
\]

On a maximal-excess band the A01 self-bootstrap gives
\[
                         \mathcal E_R
       \ge
                         n^{1+\delta/2-o(1)}
\tag{8}
\]
and
\[
                         R\le n^{\delta/4+o(1)}.
\tag{9}
\]

Hence
\[
 Q_R^{\rm rooted}
 \ge
 n^{-3+\delta/2-o(1)}R^{-2}.
\tag{10}
\]

At the largest permitted live row scale \(R=n^{\delta/4+o(1)}\), this is
only
\[
 \boxed{
                         Q_R^{\rm rooted}
       \ge
                         n^{-3-o(1)}.
 }
\tag{11}
\]

The apparent cancellation of the excess exponent is real, but (11) is a
**fourth-order rooted collision quantity**, not the original scalar
second-moment target.  It cannot be compared directly with the
\(n^{-3}\) target for the prime-averaged scalar polynomial.

## 4. Direct all-cross-row Bessel upper on the same rooted quantity

The all-cross-row joint Bessel theorem may be applied to the same dyadic
relation.

For one prime, take
\[
                         f(y)=\sqrt{\omega_y}.
\]
Then the rooted positive joint Fourier sum is
\[
 F_{\xi,\chi}(x)
 =
 \sum_y
 \omega_x\omega_y
 e_p(\xi\zeta_{xy})\chi(\nu_{xy})
 =
 \sqrt{\omega_x}\,
 (\mathcal A_{\xi,\chi}f)(x).
\tag{12}
\]

Since
\[
                         \omega_x\ll {1\over n^2R},
\]
the proved Bessel inequality yields
\[
\begin{aligned}
 {1\over p(p-1)}
 \sum_{\xi,\chi}
 \sum_x|F_{\xi,\chi}(x)|^2
 &\ll
 M^{o(1)}
 {1\over n^2R}
 n^{-2}
 \sum_y\omega_y .
\end{aligned}
\tag{13}
\]

On the \(R\)-dyadic,
\[
                         \sum_y\omega_y=\mu_{p,R}\le1.
\]
Hence
\[
 \boxed{
 Q_{p,R}^{\rm rooted}
 \ll
 M^{o(1)}{1\over n^4R}\mu_{p,R}.
 }
\tag{14}
\]

Summing the usable first primes and using
\[
                         \sum_p\mu_{p,R}\le n^{2+o(1)},
\]
gives only
\[
 \boxed{
 Q_R^{\rm rooted}
 \ll
 M^{o(1)}{1\over n^2R}.
 }
\tag{15}
\]

Compare (10) and (15).  Their ratio is
\[
 {Q_{\rm lower}\over Q_{\rm Bessel}}
 \gtrsim
 {n^{-3+\delta/2}R^{-2}\over n^{-2}R^{-1}}
 =
 n^{-1+\delta/2}R^{-1}.
\tag{16}
\]

Throughout the small-excess regime this is far below \(1\).  Even at the
smallest possible \(R\ge1\), the one-root lower misses the direct Bessel
upper by essentially one factor \(n\).

Thus the very strong rooted spectrum theorem does **not** contradict the
positive A01 source when used as the first squaring operation.

## 5. Uniform model shows the loss is structural

The obstruction is already visible without any arithmetic pathology.

For one \(p,t\), take \(m\) records of equal weight \(\omega_R\), and give
every ordered source-target pair a different joint label.

Then

\[
                         W^2=m^2\omega_R^2
\]
for the positive same-level source, while
\[
                         Q^{\rm rooted}=m^2\omega_R^4
\]
exactly.

All rooted fibres have multiplicity one and all nontrivial label-energy
theorems are maximally favorable, yet the factor
\[
                         \omega_R^2
\]
remains.

So no sharper one-root fibre theorem, no stronger joint-label rainbow
property and no better inclusion--exclusion statement can remove this
normalization loss.

## 6. Relation to the one-center necklace no-go

The mechanism is the same as the integrated necklace theorem:

* positive mass is first distributed among many physical centers/records;
* Cauchy at one fixed center gives a real structural object;
* but rooting before a second independent center is coupled leaves one
  full center-normalization factor unpaid.

Here the center is a physical four-root source record rather than one
translated necklace root, and the missing factor is expressed through
\(\omega_R\) instead of \(U/n\).

The conclusion is identical:

> a positive proof cannot obtain the final gain by improving only the
> arithmetic inside one rooted fan.

## 7. Correct role of the rooted \((\zeta,\nu)\) theorems

The rooted results remain valuable in three settings.

### A. Signed / already-twisted source

If the original coefficient already carries the physical B09/voltage
phase before the outer square, there is no need to create a positive
rooted collision by another Cauchy step.  The all-cross-row Bessel theorem
can be applied directly.

### B. Genuine two-center/common-boundary positive source

If a previous positive extraction has already squared **two distinct
physical centers** while preserving the original weights, then the rooted
joint-label theorem can be used inside that existing square without paying
another one-root startup.

This is the situation targeted by the synchronized two-port/common-boundary
route.

### C. Inverse classification

A supercritical operator can still be routed to a rooted fan, and the
joint-label energy sharply classifies that fan.  This is useful as an
inverse statement even though it is not a standalone positive bootstrap.

## 8. Updated padded-positive successor

For the padded/five-root positive route, the next valid target is not
another rooted fibre theorem.

One needs either

1. a **two-center positive state** whose diagonal is already paid and whose
   off-diagonal rooted joint labels can be fed to the proved
   \((\zeta,\nu)\) Bessel theorem without an extra \(\omega_R^2\);
2. a synchronized common-boundary square already present in the original
   positive source, as in the main two-port book route;
3. or a characteristic-zero / modular supplier which closes before the
   extra positive rooting step.

This is the exact normalization barrier left after the local rooted
spectral problem has been solved.
