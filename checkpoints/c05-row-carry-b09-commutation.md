# C05 checkpoint 06 — row-carry Fourier commutes exactly with the paired B09 transform

**Status: PROVED exact placement lemma. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

The newest main-line spectral theorem proves the physical shared-character
paired-B09 × voltage estimate with a normalized squared-energy factor
\(p^{-1}\), but it retains the original source row and modular crossed level.
The remaining global obstruction was stated as placement across original
rows and exact levels.

This checkpoint removes the **exact-level** part of that placement problem.

The key point is that C02's legitimate row-carry Fourier transform and
B09's opposite crossed transitions use the same integer difference, in two
different pairings:

- the original record level is a difference of two carries inside one row;
- a crossed B09 lift is a difference of one carry from each of two rows.

The equality of original record levels factorizes exactly into a product of
opposite crossed-carry Fourier phases.  Those phases are diagonal
source/target gauges for the one-transition B09 operator.  Consequently the
shared-character × voltage \(p^{-1}\) Hilbert estimate may be applied with
the carry frequency \(\theta\) retained as an arbitrary Hilbert coordinate,
then integrated in \(\theta\) with no endpoint replication.

Thus **exact \(t\) is no longer an independent placement obstruction**.
The remaining placement problem is cross-row aggregation.

## 1. Integer carry coordinates in two original rows

Fix one good first prime \(p\).  For a residue row \(g\in\mathbf F_p\), let
\(\bar g\in\{0,\ldots,p-1\}\) be its chosen integer representative.

For one physical chord \(c\) in row \(g\), write
\[
D(c)=P(x)-P(y)=\bar g+p\,m(c),
\qquad
m(c)\in\mathbf Z.
\tag{1}
\]

Take two original rows \(g,h\).  An A01 covariance atom consists of
\[
q=(c,c'),\qquad d=(e,e')
\]
with
\[
c,c'\in\mathcal R_g,
\qquad
e,e'\in\mathcal R_h,
\]
and equal exact nonzero record level
\[
D(c)-D(c')
=
D(e)-D(e')
=
pT.
\tag{2}
\]

Because the row representative cancels inside one row,
\[
\boxed{
T=m(c)-m(c')
=m(e)-m(e').
}
\tag{3}
\]

## 2. Crossed B09 carry difference

Put
\[
\delta=g-h\in\mathbf F_p
\]
and let \(\bar\delta\in\{0,\ldots,p-1\}\) be its chosen representative.

Define the row-representative carry
\[
\boxed{
\kappa(g,h)
=
\frac{\bar g-\bar h-\bar\delta}{p}
\in\{-1,0,1\}.
}
\tag{4}
\]

For the positive crossed B09 transition
\[
R_+=(c,e)
\]
its exact score difference is
\[
\begin{aligned}
D(c)-D(e)
&=
\bar g-\bar h
+p(m(c)-m(e))\\
&=
\bar\delta
+p\bigl(m(c)-m(e)+\kappa(g,h)\bigr).
\end{aligned}
\]
Hence its exact quotient lift above the modular level \(\bar\delta\) is
\[
\boxed{
K_+
=
m(c)-m(e)+\kappa(g,h).
}
\tag{5}
\]

For the opposite crossed transition, use the B09 orientation
\[
R_-=(e',c').
\]
Its modular residue is \(-\delta\), and direct subtraction gives
\[
\boxed{
K_-=-K_+
}
\tag{6}
\]
whenever (3) holds.  This is the integer carry form of B09's exact
zero-sum-lift identity.

## 3. Fourier representation of the equal-record-level constraint

Before imposing (3), use the ordinary Fourier projector
\[
\mathbf 1_{\{
m(c)-m(c')=m(e)-m(e')
\}}
=
\int_0^1
e\!\left(
\theta[
m(c)-m(c')-m(e)+m(e')
]
\right)d\theta.
\tag{7}
\]

The exponent factorizes by the two crossed transitions:
\[
\boxed{
e\!\left(\theta[m(c)-m(e)]\right)
\,
\overline{
e\!\left(\theta[m(c')-m(e')]\right)
}.
}
\tag{8}
\]

Using (5), the first factor is
\[
e\!\left(\theta K_+\right)
\,e\!\left(-\theta\kappa(g,h)\right),
\]
and the second crossed factor has the conjugate row-representative phase.
Therefore the constants cancel in the product:
\[
\boxed{
e\!\left(
\theta[
m(c)-m(c')-m(e)+m(e')
]
\right)
=
e(\theta K_+)\,e(\theta K_-).
}
\tag{9}
\]
Here \(K_-\) is oriented as in (6), so on the matched branch the product is
indeed \(1\).

Equation (9) is exact; no direct sum over exact \(T\) has been introduced.

## 4. The carry phase is a diagonal gauge on one crossed transition

For fixed \(\theta\),
\[
e\!\left(\theta[m(c)-m(e)]\right)
=
e(\theta m(c))\,
\overline{e(\theta m(e))}.
\tag{10}
\]

Thus multiplication of the physical one-transition coefficient by the
carry phase is just left/right diagonal unitary conjugation on the chord
Hilbert spaces.

It cannot increase any singular value, Schatten norm, paired-Bessel norm,
or the shared-character × voltage Hilbert energy.

The row-representative correction
\[
e(-\theta\kappa(g,h))
\]
has modulus one and is constant on the row pair; it is equally harmless.

Therefore every fixed-\(\theta\) coefficient family is admissible as the
“arbitrary Hilbert-valued physical coefficients” in the newest
shared-character paired-B09 × voltage theorem.

## 5. Commutation with the shared-character × voltage double Plancherel

Let
\[
\mathcal S_{g,h,\theta}
\]
denote the physical crossed-transition coefficient vector after inserting
the carry gauge (10), with all exact lifts, endpoint labels, A02/B03 codes
and the original reciprocal row factors retained.

The newest main-line theorem gives, on the generic nonzero paired-phase
chart,
\[
\boxed{
\sum_{\chi,\xi}
\|
\widetilde{\mathcal B}_{\chi,\xi}
\mathcal S_{g,h,\theta}
\|_2^2
\le
\frac{12}{p}
\|\mathcal S_{g,h,\theta}\|_2^2,
}
\tag{11}
\]
with the actual single B09 character and the normalized voltage projector.

Because the carry gauge is unitary,
\[
\|\mathcal S_{g,h,\theta}\|_2
=
\|\mathcal S_{g,h,0}\|_2.
\tag{12}
\]

Integrating (11) in \(\theta\) and using Fubini,
\[
\boxed{
\int_0^1
\sum_{\chi,\xi}
\|
\widetilde{\mathcal B}_{\chi,\xi}
\mathcal S_{g,h,\theta}
\|_2^2\,d\theta
\le
\frac{12}{p}
\int_0^1
\|\mathcal S_{g,h,\theta}\|_2^2\,d\theta.
}
\tag{13}
\]

Then ordinary carry Parseval on the right recovers the exact equal-level
sum.  No coefficient is copied once per \(T\).

## 6. Exact-level placement is therefore legitimate

C02 checkpoint 17 warned correctly that direct-summing \(T\) as an edge
label duplicates endpoint coefficients.

Equations (7)--(13) avoid that operation entirely:

\[
\boxed{
\text{row carry Fourier first}
\;\longrightarrow\;
\text{paired B09 shared-character/voltage transform}
\;\longrightarrow\;
\text{integrate }\theta.
}
\tag{14}
\]

All three transforms are legitimate Hilbert operations on genuine
coordinates:

- \(\theta\): Fourier dual of the integer carry already attached to each
  original chord;
- \(\xi\): Fourier dual of the genuine B04 voltage congruence;
- \(\chi\): the actual single multiplicative character supplied by the
  A03/B09 branch.

There is no invented second character and no exact-level copy map.

## 7. What remains

The newest local spectral theorem retains a source row \(g\) and modular
cross-row residue
\[
\delta=g-h
\]
(or equivalently the target row \(h\)).

Checkpoint 06 proves that the exact record-level coordinate \(T\) can be
summed by carry Parseval **inside** that theorem with no power loss.

Hence the placement frontier reduces from
\[
\boxed{\text{rows + exact levels}}
\]
to
\[
\boxed{\text{cross-row aggregation only}.}
\]

The next theorem must control the sum over distinct original row pairs
\((g,h)\), preserving \(1/(N_gN_h)\), after the normalized
\((\theta,\chi,\xi)\) Hilbert transform has already supplied its local
\(p^{-1}\) squared-energy factor.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
