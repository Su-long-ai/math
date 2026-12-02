# A04 checkpoint: row covariance equals cross-row transition energy

**PROVED.**

For
\[
F_g(\beta)=\sum_{c\in\mathcal R_g}z_c e(\beta k(c)),
\]
define
\[
C_g(K)=\sum_{k(c)-k(c')=K}z_c\bar z_{c'},
\quad
B_{g,h}(m)=\sum_{k(c)-k(d)=m}z_c\bar z_d.
\]
Then Parseval gives
\[
\boxed{
\sum_K C_g(K)\overline{C_h(K)}
=
\int |F_g|^2|F_h|^2
=
\sum_m|B_{g,h}(m)|^2.
}
\]

The nonzero-carry covariance is the same transition energy with the
\(K=0\) term subtracted.  The exact opposite-row switch is the
coefficient-level regrouping of this identity.

The normalization remains \(1/(N_gN_h)\) from the original rows:
\[
\frac1{N_gN_h}\sum_K C_g(K)\bar C_h(K)
=
\frac1{N_gN_h}\sum_m|B_{g,h}(m)|^2.
\]
Do not replace it with crossed-residue row sizes.

The live A01 estimate is now a row-normalized \(L^2\) bound for
\(F_g(\beta)\overline{F_h(\beta)}\), with the exact quotient-lift Fourier
variable \(\beta\) retained.  The physical coefficient remains
rank-one in endpoints and cannot be bounded uniformly without the tiny-row
and mutual-Sidon restrictions.

Proof:
[notes/a04-row-covariance-as-cross-transition-energy.md](../notes/a04-row-covariance-as-cross-transition-energy.md).
Regression:
[experiments/a04_row_transition_energy.py](../experiments/a04_row_transition_energy.py).
