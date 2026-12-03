# C03 checkpoint 89 — scalar-coherent broad-plane energy reduces to the harmonic-row branch

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED global coherent summation of checkpoint 85. Scalar eighth remains OPEN only on the already-existing power-large harmonic-row branch.

Checkpoint 85 proves, for two exact alternate pair-score planes \(C,D\), the row-normalized pointwise product-label bound
\[
I_{C,D}(c)
\ll
\frac{M^{o(1)}}{n^2}
\min\!\bigl(\mu_C H_D,\mu_D H_C\bigr),
\qquad c\ne0,
\tag{1}
\]
where

\[
\mu_C
=
\sum_{q:T(U_q)=C}\frac1{n^2N_{g(q)}},
\qquad
H_C
=
\sum_{\substack{g:\\
\exists q\text{ in plane }C\\
g(q)=g}}
\frac1{N_g}.
\tag{2}
\]

A remaining integration issue was that the scalar native variance does **not**
square the \((C,D)\)-cells separately.  At fixed switching difference
\[
\tau=D-C,
\]
it coherently sums the base plane \(C\):
\[
N_{\tau,c}
=
\sum_C I_{C,C+\tau}(c).
\tag{3}
\]

This checkpoint performs that coherent sum without declaring \(C\) an
orthogonal label.

For any threshold \(L\ge1\), split the plane-pair contribution into

- **light-involved:** \(H_C\le L\) or \(H_D\le L\);
- **heavy-heavy:** \(H_C>L\) and \(H_D>L\).

Then the entire scalar-coherent light-involved product energy obeys
\[
\boxed{
\sum_{\tau}\sum_{c\ne0}
\bigl|N_{\tau,c}^{\rm light}\bigr|^2
\ll
M^{o(1)}\frac{L}{n^2}.
}
\tag{4}
\]

No factor equal to the number of score planes appears.

Consequently the centered native nonprincipal variance of the light-involved
part is also
\[
\boxed{
\mathcal Q_{\rm np}^{\rm light}
\ll
M^{o(1)}\frac{L}{n^2}.
}
\tag{5}
\]

Thus for every fixed \(\delta>0\), if
\[
\mathcal Q_{\rm np}\ge n^{-2+\delta-o(1)},
\]
choose
\[
L=n^{\delta/2}.
\]
The light-involved contribution is \(o(n^{-2+\delta})\), so a fixed-power
fraction of the variance must remain on plane pairs satisfying
\[
\boxed{
H_C,H_D\ge n^{\delta/2-o(1)}.
}
\tag{6}
\]

In particular the global same-level harmonic row load satisfies
\[
\boxed{
H_p(t)\ge n^{\delta/2-o(1)}.
}
\tag{7}
\]

This is exactly the obstruction already routed by checkpoints 43--45 into the
same-level C08/A05 superlinear row-coloured cycle/theta carrier.

Therefore the broad-score-plane / translated-hyperbola branch creates no
new scalar coherence obstruction beyond the existing harmonic-row branch.

## 1. Scalar plane decomposition

At one fixed genuine first prime and exact nonzero level, the conditional
states are partitioned by their exact alternate pair score
\[
C=T(U).
\]

For two states contributing to one switching cell, the exact score
difference is
\[
\tau=D-C.
\]

For a nonzero native product label \(c\), define
\[
I_{C,D}(c)
\]
as in checkpoint 85.  The scalar matched-label mass is
\[
\boxed{
N_{\tau,c}
=
\sum_C I_{C,C+\tau}(c).
}
\tag{8}
\]

This identity is coherent in \(C\).  We do not replace the right side by a
direct sum.

Let
\[
S=\sum_C\mu_C.
\tag{9}
\]
The genuine conditional normalization gives
\[
S\le1
\tag{10}
\]
(and in the fixed-level subfamily it is usually much smaller).

Also the complete pair masses satisfy
\[
\sum_{\tau,c}N_{\tau,c}\le S^2\le1.
\tag{11}
\]

## 2. Pointwise bound for all light-involved plane pairs

Fix \((\tau,c)\).

First sum those \(C\) for which the source plane is light:
\[
H_C\le L.
\]
From (1),
\[
I_{C,C+\tau}(c)
\le
\frac{M^{o(1)}}{n^2}
\mu_{C+\tau}H_C
\le
\frac{M^{o(1)}L}{n^2}\mu_{C+\tau}.
\tag{12}
\]

Hence
\[
\sum_{C:H_C\le L}
I_{C,C+\tau}(c)
\le
\frac{M^{o(1)}L}{n^2}
\sum_C\mu_{C+\tau}
\le
\frac{M^{o(1)}L}{n^2}S.
\tag{13}
\]

Now sum the remaining pairs whose target plane is light:
\[
H_C>L,\qquad H_{C+\tau}\le L.
\]
Again by (1),
\[
I_{C,C+\tau}(c)
\le
\frac{M^{o(1)}}{n^2}
\mu_C H_{C+\tau}
\le
\frac{M^{o(1)}L}{n^2}\mu_C.
\tag{14}
\]

Thus
\[
\sum_{\substack{C:H_C>L\\H_{C+\tau}\le L}}
I_{C,C+\tau}(c)
\le
\frac{M^{o(1)}L}{n^2}S.
\tag{15}
\]

Combining,
\[
\boxed{
N_{\tau,c}^{\rm light}
\le
\frac{2M^{o(1)}L}{n^2}S
\le
\frac{2M^{o(1)}L}{n^2}.
}
\tag{16}
\]

This is the key step: the base score plane is summed **coherently**, and the
row-normalized hyperbola theorem still gives a uniform scalar cell bound.

## 3. Convert the cell cap to scalar collision energy

The light-involved cells have total mass at most the complete pair mass:
\[
\sum_{\tau,c}
N_{\tau,c}^{\rm light}
\le
S^2
\le1.
\tag{17}
\]

Since the masses are nonnegative,
\[
\sum_{\tau,c}
\bigl(N_{\tau,c}^{\rm light}\bigr)^2
\le
\left(
\max_{\tau,c}N_{\tau,c}^{\rm light}
\right)
\sum_{\tau,c}N_{\tau,c}^{\rm light}.
\]

Using (16)--(17),
\[
\boxed{
\sum_{\tau,c}
\bigl(N_{\tau,c}^{\rm light}\bigr)^2
\ll
M^{o(1)}\frac{L}{n^2}.
}
\tag{18}
\]

This proves (4).

## 4. Centering cannot make the light part larger

For each fixed \(\tau\), let
\[
P_\perp
\]
denote orthogonal projection in the nonzero product-label coordinate onto the
subspace perpendicular to constants:
\[
P_\perp N_{\tau,\cdot}
=
N_{\tau,\cdot}
-
\frac1{p-1}
\left(\sum_{c\ne0}N_{\tau,c}\right)\mathbf 1.
\]

The exact A01 nonprincipal block is
\[
\mathcal Q_{\rm np}
=
\sum_\tau
\|P_\perp N_{\tau,\cdot}\|_2^2.
\tag{19}
\]

Projection is a contraction, so
\[
\sum_\tau
\|P_\perp N_{\tau,\cdot}^{\rm light}\|_2^2
\le
\sum_{\tau,c}
|N_{\tau,c}^{\rm light}|^2.
\tag{20}
\]

Therefore (18) gives (5).

## 5. Fixed-power inverse

Write
\[
N=N^{\rm light}+N^{\rm hh},
\]
where \(N^{\rm hh}\) is the heavy-heavy plane-pair contribution.

By
\[
\|u+v\|_2^2\le2\|u\|_2^2+2\|v\|_2^2,
\]
\[
\mathcal Q_{\rm np}
\le
2\mathcal Q_{\rm np}^{\rm light}
+
2\mathcal Q_{\rm np}^{\rm hh}.
\tag{21}
\]

Assume
\[
\mathcal Q_{\rm np}
\ge
n^{-2+\delta-o(1)}.
\tag{22}
\]

Take
\[
L=n^{\delta/2}.
\tag{23}
\]

By (5),
\[
\mathcal Q_{\rm np}^{\rm light}
\le
n^{-2+\delta/2+o(1)}
=
o\!\left(n^{-2+\delta-o(1)}\right).
\tag{24}
\]

Hence
\[
\boxed{
\mathcal Q_{\rm np}^{\rm hh}
\ge
n^{-2+\delta-o(1)}.
}
\tag{25}
\]

Every physical plane pair in this residual satisfies
\[
H_C,H_D>L.
\]

Thus at least one active plane satisfies
\[
H_C\ge n^{\delta/2-o(1)}.
\]

Since \(H_C\) is a sub-sum of the full same-level harmonic row load,
\[
H_p(t)
=
\sum_{g:C_g(t)>0}\frac1{N_g},
\]
equation (7) follows.

## 6. Interface with the existing harmonic inverse

Checkpoint 43 proves that after all positive two-port local multiplicities are
paid, the only remaining port load is exactly
\[
H_p(t).
\]

Checkpoint 44 records the already-established consequence:

> a power-large harmonic obstruction on the jointly selected exact level
> enters the same-level C08/A05 superlinear distinct-row cycle carrier.

Checkpoint 45 then transfers that carrier to the polynomial-arm,
common-boundary, root-private theta with full B03 path code.

Therefore checkpoint 89 closes a routing gap:

\[
\boxed{
\text{broad-plane native variance excess}
\Longrightarrow
\text{power-large }H_p(t)
\Longrightarrow
\text{existing cycle/return branch}.
}
\tag{26}
\]

No new MPSS/product-incidence branch remains.

## 7. Relation to checkpoint 88

Checkpoint 88 gives a direct native one-character Bessel theorem from the
fixed-\(A\) potential-axis mass cap.

Checkpoint 89 is complementary.

- CP88 controls arbitrary **forward replication** when one potential axis is
  retained as a Hilbert coordinate.
- CP89 controls the scalar-coherent translated-hyperbola concentration which
  can survive after that axis is synthesized.

Thus the standard translated-hyperbola sharpness model cannot evade both:
if it is large in the scalar product label, checkpoint 85/89 forces a
power-large harmonic row load.

## 8. Verdict

**PROVED:** all plane pairs with at least one harmonic-light endpoint have
total scalar-coherent nonprincipal energy
\[
\ll M^{o(1)}Ln^{-2}.
\]

**PROVED:** every fixed-power native variance excess routes to a
power-large exact-level harmonic row load.

**CONSEQUENCE:** the broad-score-plane / product-label branch is now
integrated into the already-existing harmonic-row cycle/theta branch; no new
local product-fibre theorem is required.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
