# A02 checkpoint — fixed exact \((\Delta T,W)\) fibre is linear

## CLAIM — PROVED

For two records on one fixed scalar level \(t\), let

\[
\tau=\Delta T_{\rm outer}=\Delta T_{\rm inner},
\qquad
W_\square=-\xi\zeta.
\]

A03 gives

\[
A(\tau,\xi)\ll M^\eta n
\]

for \(\tau\xi\ne0\).  After the outer pair-pair is chosen, fixed \(t\)
determines the two inner cubic pair sums individually, each with
\(M^{o(1)}\) representations.

Hence

\[
\boxed{
N_t(\tau,W_\square)
\ll M^\eta n,
\qquad
\tau W_\square\ne0.
}
\]

The same holds inside one first-prime color cell.

For a heavy cell of size
\(m\ge n^{1+\delta/2-o(1)}\), this forces

\[
\boxed{
\#\operatorname{supp}_{\mathbf Z^2}
(\tau,W_\square)
\ge n^{1+\delta-o(1)}.
}
\]

Also

\[
\sum_{\tau,W}N_{p,t}(\tau,W)^2
\ll M^\eta n\,m^2.
\]

## IMPACT

\(\tau\) is the exact integer Fourier frequency retained by A01's true
complex weight factorization.  It need not be reduced modulo \(p\).

Thus the signed successor should use exact \(\alpha\)-orthogonality in
\(\tau\) first and only apply the multiplicative Mellin transform to
\(W_\square\bmod p\).

## FILE

- \`notes/a02-fixed-exact-shift-centered-linear-fibre.md\`

## NEXT

Build the mixed exact-\(\tau\) / modular-\(W\) energy inequality.  Avoid
prematurely folding \(\tau\) into the three-code residue \(C\bmod p\), which
loses the new full factor.
