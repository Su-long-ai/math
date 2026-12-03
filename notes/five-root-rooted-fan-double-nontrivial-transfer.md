# Rooted padded fan: every subcritical fan transfers positive mass to the double-nontrivial joint spectrum

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved positive-to-joint-spectrum transfer on every dyadic rooted fan of size \(K\le p/4\).  The only remaining transfer obstruction is a near-maximal \(K\asymp p\) fan, where failure is forced onto one of the two exact zero slices.  Scalar eighth remains OPEN.

The padded broad-\(\tau\) route was reduced to a rooted cross-row fan.
The exact placement audit showed that

* the physical atoms match the C01 conditional states;
* the original \(1/(N_gN_h)\) weights match;
* the exact same-level carry is legally retained;
* the all-cross-row joint \((\zeta,\nu)\) Bessel upper is already at target
  scale.

The remaining concern was that the positive same-level mass might fail to
enter the nontrivial voltage/character spectrum.

On a rooted fan this concern disappears unless the fan is already
near-maximal at the first-prime scale.

## 1. Dyadic rooted fan measure

Fix one physical rooted conditional state and one dyadic block of its
retained fan leaves.

Let
\[
                         K=|\mathcal F|
\]
and suppose the positive leaf weights satisfy
\[
                         \beta\le w_i<2\beta.
\tag{1}
\]

Use the genuine physical joint labels
\[
                         \lambda_i=(\zeta_i,\nu_i)
       \in G:=\mathbf F_p\times\mathbf F_p^\times.
\]

Define
\[
 \mu(\lambda)
   =\sum_{i:\lambda_i=\lambda}w_i,
\qquad
 P=\|\mu\|_1.
\tag{2}
\]

Then
\[
 \boxed{
                         K\beta\le P<2K\beta.
 }
\tag{3}
\]

Put
\[
                         Q=\|\mu\|_2^2
       =\sum_{\zeta,\nu}\mu(\zeta,\nu)^2.
\tag{4}
\]

## 2. Positive mass itself gives \(Q\ge P^2/K\)

The joint-label support contains at most \(K\) points, regardless of fibre
multiplicity.  Cauchy therefore gives
\[
 \boxed{
                         Q\ge {P^2\over K}.
 }
\tag{5}
\]

The rooted subpower joint-label fibre gives the complementary upper
\[
                         Q\le M^{o(1)}\beta P,
\]
but the lower (5) is the relevant direction for spectral transfer.

## 3. Exact double-nontrivial identity

Let
\[
 \widehat\mu(\xi,\chi)
   =
 \sum_{\zeta,\nu}
 \mu(\zeta,\nu)e_p(\xi\zeta)\chi(\nu).
\]

Define the normalized double-nontrivial mass
\[
 V_{\rm mix}
 :=
 {1\over p(p-1)}
 \sum_{\substack{\xi\ne0\\\chi\ne\mathbf1}}
 |\widehat\mu(\xi,\chi)|^2.
\tag{6}
\]

The exact additive/Mellin inclusion--exclusion identity gives
\[
 V_{\rm mix}
 =
 Q
 -{S_\zeta\over p-1}
 -{S_\nu\over p}
 +{P^2\over p(p-1)},
\tag{7}
\]
where
\[
 S_\zeta
  =\sum_{\zeta}\left(\sum_\nu\mu(\zeta,\nu)\right)^2,
\qquad
 S_\nu
  =\sum_{\nu}\left(\sum_\zeta\mu(\zeta,\nu)\right)^2.
\tag{8}
\]

In particular the universal lower from the corrected verifier is
\[
 \boxed{
                         V_{\rm mix}
       \ge Q-{2P^2\over p}.
 }
\tag{9}
\]

No signed hypothesis enters (9); it is an exact finite-Haar identity for the
positive rooted label measure.

## 4. Every \(K\le p/4\) fan has large genuinely mixed spectrum

Using (5),
\[
                         {2P^2\over p}
       \le
                         {2K\over p}\,Q.
\]

Therefore if
\[
 \boxed{
                         K\le p/4,
 }
\tag{10}
\]
then
\[
 \boxed{
                         V_{\rm mix}\ge Q/2.
 }
\tag{11}
\]

Combining with (5),
\[
 \boxed{
                         V_{\rm mix}
       \ge
                         {P^2\over2K}.
 }
\tag{12}
\]

Thus a positive rooted fan of any subcritical size automatically transfers a
constant fraction of its Plancherel energy to frequencies of the exact type
required by the mixed B09 theorem:
\[
                         \xi\ne0,
\qquad                    \chi\ne\mathbf1.
\]

There is no remaining positive-to-spectrum problem on this branch.

## 5. In the operator-excess regime

Suppose the cross-row synthesis failure produced the weighted rooted fan
with
\[
                         P\ge n^{-1+\sigma-o(1)}
\tag{13}
\]
from the operator Schur inverse.

If additionally \(K\le p/4\), then (12) supplies a genuine mixed spectral
lower
\[
 \boxed{
                         V_{\rm mix}
       \ge
                         {P^2\over2K}.
 }
\tag{14}
\]

Because the all-cross-row joint Bessel theorem already accepts arbitrary
Hilbert decorations and the original row weights, the only remaining work
on this subcritical fan is the scalar comparison of (14) with that
target-scale upper.  No support-price or zero-mode ambiguity remains.

## 6. Therefore the only transfer obstruction is \(K\asymp p\)

At the historical critical first-prime scale
\[
                         p=n^{2+o(1)}.
\]

Every fan with
\[
                         K\le p/4
\]
is covered by §4.

Hence a failure of positive-to-mixed transfer can survive only on a
near-maximal rooted family
\[
 \boxed{
                         K>p/4
       =n^{2-o(1)}.
 }
\tag{15}
\]

This is much stronger than the earlier conclusion that the fan is merely
superlinear.

The surviving obstruction is now a critical-saturation object with almost
the maximum possible number of row/target leaves.

## 7. Exact zero-slice structure on the near-critical branch

Suppose on a near-critical fan one still has
\[
                         V_{\rm mix}\le Q/2.
\tag{16}
\]

Then the exact identity (7) implies
\[
 {S_\zeta\over p-1}
 +
 {S_\nu\over p}
 >
 Q/2.
\]

Therefore at least one of
\[
 \boxed{
                         S_\zeta\ge{p-1\over4}Q
 }
\tag{17}
\]
or
\[
 \boxed{
                         S_\nu\ge{p\over4}Q
 }
\tag{18}
\]
holds.

These are two different physical obstructions:

### Additive-label concentration

Equation (17) means substantial square mass remains after summing the
multiplicative quotient labels at fixed voltage \(\zeta\).

The known voltage-only rooted fibre may have linear-scale multiplicity, so
this can realize an \(n\times n\)-type critical grid and is not automatically
impossible.

### Multiplicative-label concentration

Equation (18) means substantial square mass remains after summing voltages
at fixed B09 quotient phase \(\nu\).

This is a genuinely different one-coordinate collapse and should be
attacked with the quotient-phase algebra rather than a voltage argument.

Thus the near-critical residual is no longer an undifferentiated
normalization problem.

## 8. Joint-label near-injectivity is consistent with the zero-slice obstruction

The rooted joint fibre theorem gives
\[
                         \|\mu\|_\infty
       \le M^{o(1)}\beta.
\]

At \(K\asymp p\), this makes the joint support itself of size
\(p^{1-o(1)}\), but it does **not** prevent one-coordinate fibres from having
size about \(n\).

Therefore the remaining zero-slice branches can have the schematic form
\[
                         n\text{ values of }\zeta
       \times
                         n\text{ values of }\nu,
\]
with joint multiplicity subpower.

This explains why joint bounded fibres alone did not close critical
saturation.

## 9. Updated padded generic frontier

The broad-\(\tau\) padded route is now:

\[
\boxed{
\begin{array}{rcl}
\text{row synthesis target-sized}
&\Longrightarrow&
\text{paid},\\[1mm]
\text{operator excess}
&\Longrightarrow&
\text{weighted rooted fan},\\[1mm]
K\le p/4
&\Longrightarrow&
\text{genuine double-nontrivial spectral mass},\\[1mm]
K>p/4
&\Longrightarrow&
\text{near-critical saturation},\\[1mm]
V_{\rm mix}\le Q/2
&\Longrightarrow&
\text{voltage-zero-slice or quotient-zero-slice concentration}.
\end{array}
}
\tag{19}
\]

So the positive-to-joint-spectrum gap has been reduced to two explicit
one-coordinate critical-saturation branches.

The highest-value successor is to classify (17) and (18) on the same
physical rooted fan, preserving the exact broad-\(\tau\) and original-row
decorations.
