# Canonical heavy-strip positive lower survives complete-projector rational Haar

**Branch:** research/global-secant-code-pricing  
**Date:** 2026-12-04  
**Status:** proved same-atom positive-to-signed refinement and simultaneous
good-character selection on the canonical root-private heavy strip.  The
existing genuine q-native nonprincipal lower may be refined by the exact
complete-projector code without losing its pair-\(\ell^2\) scale, and one
may choose the **same** rational-Haar tuple to satisfy the near-square-root
complete-projector operator upper.

This is a bridge between C01's canonical heavy-strip nonprincipal lower and
this branch's complete-projector full-valuation Haar upper.  It keeps the
same ordered leaf-pair atoms, reciprocal-row weights, native prime,
physical q-native labels, and fixed projection order.  No extra pair
population is copied.

Let \(L=M^{o(1)}\).

## 1. Canonical heavy-strip input

Use one canonical globally root-private q-native heavy strip
\[
                \mathcal B=\{R_1,\ldots,R_K\}.
\]
The actual second prime satisfies
\[
                q\ge n,
\]
and root privacy gives
\[
                4K\le n.
\]
Hence
\[
                {K\over q-1}\le {1\over4}+o(1).                       \tag{1}
\]

Let \(\mathcal P\) be the live ordered pair atoms after the existing
coordinate-axis deletions.  Give each atom \(e\in\mathcal P\) its genuine
nonnegative coefficient
\[
                a_e\ge0,
\qquad
                Q_2:=\sum_{e\in\mathcal P}a_e^2 .
\]
The canonical strip is already taken inside the standard reciprocal-row
dyad, so the underlying row atoms are comparable up to \(L\).

Each pair has the genuine q-native labels
\[
       \tau_e\in\mathbf F_q,\qquad
       H_e\in\mathbf F_q,\qquad
       c_e\in\mathbf F_q^\times .
\]
C01's matching-refined Parseval theorem proves
\[
\boxed{
 \mathcal V_{\rm np}
 \ge
 Q_2\left(1-{K\over q-1}\right)
 \ge \left({3\over4}-o(1)\right)Q_2 .
}                                                                       \tag{2}
\]

## 2. Put the complete true projectors on the same pair atoms

For a genuine fixed-level moment row \(E\), write
\[
 d_E,\qquad Q_E,\qquad \rho_E=Q_E/d_E.
\]
For two distinct rows \(E,F\), and for one fixed global projector label
\(\lambda\), define the complete cleared projector integer
\[
 \boxed{
 N_\lambda(E,F)
 =
 Q_Ed_F-Q_Fd_E
 +\lambda d_Ed_F(d_E-d_F).
 }                                                                      \tag{3}
\]
Exactly,
\[
 N_\lambda(E,F)
 =
 d_Ed_F
 \bigl[
  (\rho_E+\lambda d_E)-(\rho_F+\lambda d_F)
 \bigr].                                                               \tag{4}
\]

Fix an even moment \(2k\) and choose the same ordered global labels
\[
             \lambda_0,\ldots,\lambda_k
\]
as in the complete-projector upper theorem.  Remove:

1. the already-paid vertical branch \(d_E=d_F\);
2. the finitely many exact projector-zero branches
   \(N_{\lambda_j}(E,F)=0\).

For one current source row, each such zero branch has only \(L\) physical
targets by the exact affine-line receiver.  Hence if these branches carry
an exponent-relevant portion of the positive source they are already in
the exact-line fifth-scale ledger.  Otherwise delete them and retain the
same exponent-scale heavy-strip source.  Below we work on the latter
branch.

Put the exact complete-projector label
\[
 \boxed{
 Z_e=
 \bigl(
 N_{\lambda_0}(e),\ldots,N_{\lambda_k}(e)
 \bigr)
 \in(\mathbf Z\setminus\{0\})^{k+1}.
 }                                                                      \tag{5}
\]

Choose independently full rational circle-Haar characters
\[
 \boldsymbol\eta=(\eta_0,\ldots,\eta_k),
 \qquad
 \eta_j:\mathbf Q^\times\to S^1,
\]
and define
\[
 \eta(Z_e)
 :=
 \prod_{j=0}^k\eta_j(N_{\lambda_j}(e)).                                 \tag{6}
\]

For
\[
 \gamma,\xi\in\mathbf F_q,
 \qquad
 \chi\in\widehat{\mathbf F_q^\times},
\]
set
\[
 \boxed{
 S_{\gamma,\xi,\chi,\boldsymbol\eta}
 =
 \sum_{e\in\mathcal P}
 a_e\,
 e_q(\gamma\tau_e+\xi H_e)\,
 \chi(c_e)\,
 \eta(Z_e).
 }                                                                      \tag{7}
\]

All factors in (7) are attached to the unchanged physical pair atom.

## 3. Complete-projector refinement preserves the positive Parseval floor

For exact label values write
\[
 A_{\tau,H,c,Z}
 =
 \sum_{\substack{e\in\mathcal P\\
       (\tau_e,H_e,c_e,Z_e)=(\tau,H,c,Z)}} a_e .
\]
These masses are nonnegative.

Finite Fourier orthogonality in \((\tau,H,c)\) and independent full
rational Haar orthogonality in the \(k+1\) projector coordinates give
\[
 \boxed{
 \mathbb E_{\boldsymbol\eta}
 {1\over q^2(q-1)}
 \sum_{\gamma,\xi}\sum_\chi
 |S_{\gamma,\xi,\chi,\boldsymbol\eta}|^2
 =
 \sum_{\tau,H,c,Z}A_{\tau,H,c,Z}^2 .
 }                                                                      \tag{8}
\]

Every cell square contains its diagonal atom squares, so
\[
 \boxed{
 \sum_{\tau,H,c,Z}A_{\tau,H,c,Z}^2
 \ge
 \sum_ea_e^2
 =
 Q_2 .
 }                                                                      \tag{9}
\]

Thus complete-projector Haar refinement does not reduce the positive
pair-\(\ell^2\) floor.

## 4. The native principal subtraction can only become smaller

For the principal q-native multiplicative character \(\chi=1\),
orthogonality gives
\[
 \mathbb E_{\boldsymbol\eta}
 {1\over q^2(q-1)}
 \sum_{\gamma,\xi}
 |S_{\gamma,\xi,1,\boldsymbol\eta}|^2
 =
 {1\over q-1}
 \sum_{\tau,H,Z}A_{\tau,H,Z}^2,                                        \tag{10}
\]
where
\[
 A_{\tau,H,Z}=\sum_cA_{\tau,H,c,Z}.
\]

For fixed \((\tau,H)\), splitting a nonnegative mass by the extra exact
projector label \(Z\) only decreases its square:
\[
 \sum_ZA_{\tau,H,Z}^2
 \le
 \left(\sum_ZA_{\tau,H,Z}\right)^2
 =
 A_{\tau,H}^2.                                                          \tag{11}
\]

The fixed-native-shift matching theorem already gives
\[
 {1\over q-1}\sum_{\tau,H}A_{\tau,H}^2
 \le
 {K\over q-1}\,Q_2.                                                     \tag{12}
\]

Subtracting (10)--(12) from (8)--(9),
\[
\boxed{
 \mathbb E_{\boldsymbol\eta}
 {1\over q^2(q-1)}
 \sum_{\gamma,\xi}
 \sum_{\chi\ne1}
 |S_{\gamma,\xi,\chi,\boldsymbol\eta}|^2
 \ge
 Q_2\left(1-{K\over q-1}\right).
}                                                                      \tag{13}
\]
By (1),
\[
\boxed{
 \mathbb E_{\boldsymbol\eta}
 {1\over q^2(q-1)}
 \sum_{\gamma,\xi}
 \sum_{\chi\ne1}
 |S_{\gamma,\xi,\chi,\boldsymbol\eta}|^2
 \ge
 \left({3\over4}-o(1)\right)Q_2.
}                                                                      \tag{14}
\]

So the genuine positive-to-native-nonprincipal lower survives the complete
projector rational-Haar refinement at constant efficiency.

## 5. Pointwise cap for the refined nonprincipal energy

Define
\[
 F(\boldsymbol\eta)
 :=
 {1\over q^2(q-1)}
 \sum_{\gamma,\xi}
 \sum_{\chi\ne1}
 |S_{\gamma,\xi,\chi,\boldsymbol\eta}|^2.                              \tag{15}
\]

For a fixed native shift \(\tau\), the canonical strip relation is a
partial matching on the \(K\) leaves.  Hence every
\((\tau,H,c)\)-cell contains at most \(K\) ordered pair atoms.

For fixed \(\boldsymbol\eta\), ordinary finite Fourier Parseval and Cauchy
therefore give
\[
\begin{aligned}
 F(\boldsymbol\eta)
 &\le
 \sum_{\tau,H,c}
 \left|
   \sum_{\substack{e:\,
    (\tau_e,H_e,c_e)=(\tau,H,c)}}
   a_e\eta(Z_e)
 \right|^2                                                        \\
 &\le
 K\sum_ea_e^2.
\end{aligned}
\]
Thus
\[
 \boxed{
       0\le F(\boldsymbol\eta)\le KQ_2
       \quad\text{for every }\boldsymbol\eta .
 }                                                                      \tag{16}
\]

This cap is the ingredient needed to make the lower-mode choice compatible
with the operator upper; mere existence of two unrelated good characters
would not suffice.

## 6. Simultaneous good-character selection

Give each heavy-strip row its genuine positive operator atom \(b_E\), and
put
\[
        B=\sum_Eb_E,\qquad
        \beta=\max_Eb_E,\qquad
        R={B\over\beta}.                                                \tag{17}
\]
Because the strip is already inside a standard row-weight dyad,
\[
 \boxed{
        R\ge K/L .
 }                                                                      \tag{18}
\]

For the same Haar tuple \(\boldsymbol\eta\), let
\[
 K_{\boldsymbol\eta}(E,F)
 =
 {\bf1}_G(E,F)
 \sqrt{b_Eb_F}\,
 \eta(Z_{(E,F)})
\]
with the fixed q-native unit phases from (7), and any other deterministic
physical decorations, retained in the amplitude.

The complete-projector original-weight theorem gives, for the same
\(2k\),
\[
 \boxed{
 \mathbb E_{\boldsymbol\eta}
 \|K_{\boldsymbol\eta}\|_{S_{2k}}^{2k}
 \le
 L_k B^{k+1}\beta^{k-1}.
 }                                                                      \tag{19}
\]

Fix any \(\varepsilon>0\).  Declare a Haar tuple bad if
\[
 \|K_{\boldsymbol\eta}\|_{2\to2}
 >
 L_\varepsilon
 \sqrt{B\beta}\,
 R^\varepsilon .                                                        \tag{20}
\]
Since operator norm is at most the Schatten norm, Markov applied to (19)
gives, after absorbing fixed-\(k\) subpower factors,
\[
 \boxed{
 \Pr(\boldsymbol\eta\text{ bad})
 \le
 L_\varepsilon R^{\,1-2k\varepsilon}.
 }                                                                      \tag{21}
\]

Choose the fixed moment order so large that
\[
                  2k\varepsilon>5.                                    \tag{22}
\]
Then, using (18),
\[
 \Pr(\text{bad})\,K
 \le
 L_\varepsilon R^{-4}K
 \le
 L_\varepsilon L R^{-3}
 =
 o(1).                                                                 \tag{23}
\]

By the pointwise cap (16), the entire bad-character set contributes at
most
\[
        o(Q_2)                                                          \tag{24}
\]
to the Haar average of \(F\).

But (14) says
\[
        \mathbb E F
        \ge
        \left({3\over4}-o(1)\right)Q_2.
\]
Therefore the **good-operator** Haar tuples alone still carry
\[
 \boxed{
 \mathbb E\!\left[
 F(\boldsymbol\eta)
 {\bf1}_{\{\boldsymbol\eta\ {\rm good}\}}
 \right]
 \ge
 \left({3\over4}-o(1)\right)Q_2.
 }                                                                      \tag{25}
\]

Consequently there exists one and the same nontrivial Haar tuple
\(\boldsymbol\eta_*\) such that

\[
 \boxed{
 F(\boldsymbol\eta_*)\gg Q_2
 }                                                                      \tag{26}
\]
and
\[
 \boxed{
 \|K_{\boldsymbol\eta_*}\|_{2\to2}
 \le
 L_\varepsilon
 \sqrt{B\beta}\,
 R^\varepsilon .
 }                                                                      \tag{27}
\]

The trivial Haar tuple is a Haar-null point in the full rational circle
character space, so \(\boldsymbol\eta_*\) may be taken genuinely
nontrivial.

Finally, from (26), some actual
\[
       \gamma_*,\xi_*\in\mathbf F_q,\qquad
       \chi_*\ne1
\]
has the corresponding joint mode at the same normalized pair-\(\ell^2\)
scale.

This fixes the quantifier issue:
the positive lower and the near-square-root upper are not merely true for
possibly different Haar choices; they hold for one common physical
complete-projector Haar tuple.

## 7. Why this does not violate the principal zero-mode guardrail

The forbidden inference was
\[
 \text{large positive row-principal mass}
 \Longrightarrow
 \text{large nontrivial secant mode}
\]
from code entropy alone.

The present proof uses an additional physical theorem before inserting the
projector characters: C01's matching-refined q-native nonprincipal
Parseval lower on a root-private heavy strip.  The lawful order is
\[
\boxed{
\text{positive heavy-strip pair source}
\to
\text{genuine native nonprincipal variance}
\to
\text{complete-projector Haar refinement}
\to
\text{simultaneous high-moment selection}.
}
\tag{28}
\]

So this is not a Fourier transfer out of the row-principal zero mode.

## 8. What is now closed and what remains

On the canonical heavy-strip branch the following former mismatch is now
closed:

> choose a nontrivial record-dependent secant/projector mode which both
> receives target-strength positive pair energy and obeys the
> near-square-root global code-pricing upper.

Equations (26)--(27) provide exactly that common mode.

This still does **not** by itself finish the unrestricted scalar eighth.
The remaining issue is narrower and genuinely downstream:

> **operator strictness / placement:** insert the joint
> \((\gamma_*,\xi_*,\chi_*,\boldsymbol\eta_*)\) pair source into the same
> two-port/covariance composition so that the operator bound (27) pays the
> scalar contribution without losing the gain when center/outer states are
> synthesized.

In particular, the current center-score placement audit still forbids
treating a pair-level additive frequency as a free centerwise orthogonal
coordinate, and the tensor-square warning still forbids counting the same
projector phase twice after it becomes a covariance-state gauge.

**Global prime/secant code pricing upper: CLOSED.**  
**Canonical heavy-strip projector-mode selection: CLOSED.**  
**Unrestricted scalar eighth: OPEN at the final operator
placement/strictness step.**
