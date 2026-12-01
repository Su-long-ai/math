# A02 checkpoint — fixed-color exact centered fibre \(n^2\)

## CLAIM — PROVED

For two records on one fixed exact scalar level \(t\), A03's centered label is

\[
W_\square=-\xi\zeta,
\]

with outer/inner quadratic-potential increments \(\xi,\zeta\).

A03 already gives

\[
\#\{(U_0,U_1):\Delta\Phi=\xi\}
\ll M^\eta n^2.
\]

After \(U_0,U_1\) are chosen, fixed \(t\) pins the two inner cubic pair sums
individually:

\[
T(V_i)=T(U_i)-t.
\]

Each fixed binary cubic sum has only \(M^{o(1)}\) actual pair
representations.  Therefore, for every \(W\ne0\),

\[
\boxed{
N_t(W)\ll M^\eta n^2.
}
\]

The same bound holds inside one first-prime color cell \((p,t)\).

Hence a heavy cell of size \(m\) has exact integer centered support

\[
\gg M^{-\eta}m^2/n^2.
\]

On the fixed-ratio retained cells
\(m\ge n^{1+\delta/2-o(1)}\),

\[
\boxed{
\#\operatorname{supp}_{\mathbf Z}(W_\square)
\ge n^{\delta-o(1)}.
}
\]

This sharpens the current modular-collapse picture:
- exact integer support per heavy cell: \(n^{\delta-o(1)}\);
- currently forced assigned-prime residue support:
  \(n^{\delta/4-o(1)}\).

## IMPACT

The fixed-exact-\(W\) fibre on a real colored level is second scale, one full
power better than A03's pooled \(n^3\) same-level fibre.

The remaining problem is genuinely reduction modulo the assigned prime /
signed cancellation, not exact-value multiplicity.

## FILE

- \`notes/a02-fixed-color-centered-second-scale.md\`

## NEXT

Use the critical-height first-prime row equations to bound how many of these
\(n^{\delta-o(1)}\) exact values can lie in one residue class.  If that fails,
combine the second-scale exact energy with the Fourier--Mellin bridge and
A01's signed row phases.
