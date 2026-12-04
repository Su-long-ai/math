# Checkpoint — same-mode B09/voltage fourth-moment frontier

**Date:** 2026-12-04  
**Branch:** \`research/main-b09-voltage-adjoint-cross-gram-20261204\`  
**Main scalar eighth:** OPEN.

## Proven in this branch

1. **Exact reversal/adjoint normal form.**
   With
   \[
   \varphi(c,d)=d(c)\theta(c,d),\qquad
   v(c,d)=1/(j_c/j_d-1),
   \]
   one has
   \[
   \varphi(d,c)=-\varphi(c,d),\qquad
   v(d,c)=-1-v(c,d),
   \]
   hence
   \[
   T_{\chi,\xi}^*
   =
   \chi(-1)e_p(\xi)T_{\bar\chi,\xi}.
   \]
   Alternating literal B09+voltage words are exact cross-Gram traces with
   one shared physical mode.

2. **Voltage \(S_4\) factorization.**
   The additive rectangle curl factors as
   \[
   \Delta_v
   =
   \frac{(x_2-x_1)(y_1-y_2)(x_1x_2-y_1y_2)}
   {\prod_{i,j}(x_i-y_j)}.
   \]
   On the proper branch, zero additive curl is exactly
   \[
   x_1x_2=y_1y_2.
   \]

3. **Fixed-score root-injective \(S_4\) saving.**
   Fixed cubic score + fixed nonzero ordinary gap has at most two physical
   chord lifts.  This gives a full row-size fourth-moment saving.

4. **Hilbert/vector coefficient lift.**
   For arbitrary coefficients \(a_{cd}\), put
   \[
   R_c=\sum_d\|a_{cd}\|^2,\quad
   C_d=\sum_c\|a_{cd}\|^2.
   \]
   Uniformly in fixed \(\chi\),
   \[
   \frac1p\sum_\xi\|A_{\xi,\chi}\|_{S_4}^4
   \ll
   \sum_cR_c^2+\sum_dC_d^2.
   \]
   This is compatible with complete weighted-cycle Hilbert coefficients.

5. **Higher one-port moment no-go for same-mode two-port correlation.**
   Squaring the one-port \(S_4\) trace while keeping the same
   \((\xi,\chi)\) imposes only one aggregate pair of closing equations.
   Only one final neighbor is terminalized, and
   \[
   \mathbb E_{\xi,\chi}
   \bigl(\|X_{\xi,\chi}\|_{S_4}^4\bigr)^2
   \ll
   M^{o(1)}A_tB_t^3J_t^4.
   \]
   Cauchy therefore reproduces exactly the old one-sided
   \[
   A_tB_t^3J_t^4
   \]
   ledger.  \(S_8,S_{12},\ldots\) on one port alone cannot manufacture the
   second saving.

## Current exact P0

The remaining gain must be **cross-port**, using at least one of

- common center record;
- fixed outer pair;
- full exact two-edge B04 correspondence;
- shared graph boundary;
- all-\(\delta\) covariance state.

Do not spend another round on independent/projector-doubled characters or
higher one-port moments.

The strongest plausible exits are:

1. terminalize a second physical degree of freedom using full-correspondence
   rainbow + fixed outer pair;
2. insert the cross-Gram covariance into the genuine full-frequency
   all-\(\delta\) block before absolute values;
3. classify the positive-dimensional fixed-outer derivative fibre and send
   it to an exact characteristic-zero carrier.

