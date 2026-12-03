# Integrator — exact-level L1–L∞ localization of the row-covariance residual

**Status: PROVED sharp reduction. Scalar eighth remains OPEN.**

This isolates the last global row-synthesis obstruction in one scalar quantity.

For one good first prime, let \(\mathcal R_g\) be the physical chord row of size
\[
N_g=|\mathcal R_g|,
\]
and let
\[
C_g(t)
=
\#\{(c,c')\in\mathcal R_g^2:
\omega(c)-\omega(c')=t\}.
\]
Define the row-normalized exact-level mass
\[
\boxed{
A_t
:=
\sum_g\frac{C_g(t)}{N_g}.
}
\tag{1}
\]

The endpoint-disjoint cross-row covariance is bounded above by
\[
\sum_{t\ne0}A_t^2.
\]
Its raw target is \(n^{3+o(1)}\).

## 1. Exact global L1 budget

For one row,
\[
\sum_t C_g(t)=N_g^2,
\]
because every ordered pair of row chords contributes to exactly one exact difference.

Therefore
\[
\sum_t\frac{C_g(t)}{N_g}=N_g.
\]
Summing rows,
\[
\boxed{
\sum_t A_t
=
\sum_gN_g
\le n^2.
}
\tag{2}
\]
The inequality is simply the total number of ordered physical chords.

All role restrictions and cleanups only decrease the left side.

## 2. A pointwise \(n\)-bound closes the scalar row covariance immediately

If
\[
\boxed{
\sup_{t\ne0}A_t\le n^{1+o(1)},
}
\tag{3}
\]
then by positivity and (2),
\[
\sum_{t\ne0}A_t^2
\le
\left(\sup_{t\ne0}A_t\right)
\sum_{t\ne0}A_t
\le
n^{3+o(1)}.
\tag{4}
\]

After the explicit outer \(n^{-4}\), this is exactly
\[
n^{-1+o(1)}.
\]

Thus the full remaining positive row-covariance theorem is reduced to the sharp pointwise exact-level estimate (3).

## 3. Conversely, every fixed-power failure localizes to one superlinear exact level

Suppose
\[
\sum_{t\ne0}A_t^2
\ge
n^{3+\delta-o(1)}
\]
for some fixed \(\delta>0\).

Using (2),
\[
\sum_tA_t^2
\le
(\max_tA_t)\sum_tA_t
\le
n^2\max_tA_t.
\]
Hence
\[
\boxed{
\max_{t\ne0}A_t
\ge
n^{1+\delta-o(1)}.
}
\tag{5}
\]

So a power counterexample cannot be diffuse over exact levels. It forces one exact nonzero level with **superlinear row-normalized record mass**.

## 4. That level must use superlinearly many active rows

The standard exact binary cubic-difference bound gives
\[
C_g(t)\le M^{o(1)}N_g
\]
uniformly for \(t\ne0\). Therefore every row contributes at most
\[
\frac{C_g(t)}{N_g}\le M^{o(1)}.
\]
Combining with (5),
\[
\boxed{
\#\{g:C_g(t)>0\}
\ge
n^{1+\delta-o(1)}.
}
\tag{6}
\]

This is the precise weighted form of the "many tiny rows" frontier.

## 5. Matching boundary is sharp

If one exact-level physical record family is a root-disjoint matching, it has at most \(O(n)\) four-root records. Since every record has weight at most \(1\),
\[
A_t\le O(n).
\tag{7}
\]

More generally, any family decomposable into \(n^{o(1)}\) root-disjoint matchings satisfies
\[
A_t\le n^{1+o(1)}.
\]

Therefore the A08 affine matching is not an obstruction to (3); it sits exactly at the sharp boundary scale.

A fixed-power failure of (3) necessarily requires **superlinear physical reuse** at one exact level. This is exactly the regime where the A05/C01/C03 common-boundary cycle/book machinery is supposed to enter.

## 6. Relation to the harmonic-row obstruction

C06 shows that
\[
H_p(t)=\sum_{g:C_g(t)>0}\frac1{N_g}
\]
may be linear even on an A08 matching. Thus \(H_p(t)\ll n^{o(1)}\) is false as a target.

The correct pointwise quantity is not \(H_p(t)\) alone but
\[
A_t
=
\sum_g\frac{C_g(t)}{N_g}.
\]
A row only contributes in proportion to its actual exact-level multiplicity.

The matching control can have large \(H_p(t)\) while still satisfying the sharp
\[
A_t=O(n).
\]

## 7. Immediate successor

Use (5)--(6) as the front door to the structural inverse:

\[
A_t\ge n^{1+\delta}
\Longrightarrow
\text{superlinear active-row / physical-record reuse at one exact }t.
\]

The next theorem should show that such a level produces enough weighted common-boundary B04 words that either:

1. a target-scale portion has modular zero voltage, where the genuine shared-character voltage projector applies; or
2. the nonzero-voltage portion yields a power-large fixed-edge book / root-private return family, to be killed by the now-closed B04 multiplier/return-germ lanes.

No pointwise bound on the harmonic row count is needed.

No scalar-eighth closure is claimed.
