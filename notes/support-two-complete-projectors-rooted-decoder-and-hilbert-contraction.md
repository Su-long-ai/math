# Two complete projector integers give a rooted exact decoder

Date: 2026-12-04.

This is a deterministic characteristic-zero version of the rooted entropy
statement.  It uses the **complete** projector integers, not selected prime
divisors.

Fix one exact nonzero cubic level \(t\).  Let

\[
 E=(d_E,Q_E),\qquad F=(d_F,Q_F)
\]

be genuine private rows with

\[
 d_Ed_F(d_E-d_F)\ne0.
\]

For an integer projector label \(\lambda\), write

\[
 N_\lambda(E,F)
 =
 Q_Ed_F-Q_Fd_E
 +\lambda d_Ed_F(d_E-d_F).                                             \tag{1}
\]

Fix two distinct global labels

\[
                         \lambda_0\ne\lambda_1.
\]

The main statement is

\[
 \boxed{
 (E,N_{\lambda_0}(E,F),N_{\lambda_1}(E,F))
 \Longrightarrow
 M^{o(1)}
 \text{ physical targets }F.
 }                                                                      \tag{2}
\]

No prime names, CRT, finite-field lift, secant height argument, or exposed
target root is needed.

## 1. Two complete projector values recover the exact pair \((D,C)\)

Put

\[
 D(E,F)=Q_Ed_F-Q_Fd_E,
\qquad
 C(E,F)=d_Ed_F(d_E-d_F).
\]

Then

\[
                         N_\lambda=D+\lambda C.                         \tag{3}
\]

Hence the two exact integer values

\[
 n_i=N_{\lambda_i}(E,F)
\]

determine

\[
 \boxed{
 C={n_1-n_0\over\lambda_1-\lambda_0},
 \qquad
 D=n_0-\lambda_0C.
 }                                                                      \tag{4}
\]

For an actually occurring codeword the displayed quotients are, of course,
the genuine integers \(C,D\).

Thus the complete two-projector code retains strictly more exact information
than a prime-name vector which merely reconstructs the reduced ratio
\(D/C\).

## 2. Fixed source and fixed \(C\) leave at most two exact target defects

Fix the complete source row \(E\), so \(d_E\ne0\) is known.  Equation

\[
                         C=d_Ed_F(d_E-d_F)                              \tag{5}
\]

is quadratic in \(d_F\):

\[
 d_F^2-d_Ed_F+{C\over d_E}=0.                                          \tag{6}
\]

Therefore there are at most two rational, hence at most two integer,
possibilities for the exact target defect \(d_F\).

No divisor bound is required here.

For each candidate \(d_F\), equation

\[
                         D=Q_Ed_F-Q_Fd_E                               \tag{7}
\]

determines

\[
 \boxed{
 Q_F={Q_Ed_F-D\over d_E}
 }                                                                      \tag{8}
\]

uniquely.

Thus the two projector values determine at most two exact target moment
points

\[
                         (d_F,Q_F).                                    \tag{9}
\]

## 3. Exact target moment point has subpower physical lift

At fixed exact nonzero \(t\), the already verified moment-plane receiver
gives

\[
 \boxed{
 \#\{F:(d_F,Q_F)=(d_0,Q_0)\}
 \le L=M^{o(1)}.
 }                                                                      \tag{10}
\]

Combining (4), (6), (8), and (10) proves (2).

In fact the algebraic ambiguity before physical lifting is at most two.

## 4. Rooted code entropy is automatically large

Fix one true source row \(E\) and any retained target set
\(\mathcal N(E)\).  Define the exact two-projector code

\[
 \mathcal C_E(F)
 =
 \bigl(
  N_{\lambda_0}(E,F),
  N_{\lambda_1}(E,F)
 \bigr).                                                               \tag{11}
\]

Every code fibre has cardinality at most \(L\).  Hence

\[
 \boxed{
 \#\mathcal C_E(\mathcal N(E))
 \ge
 {|\mathcal N(E)|\over L}.
 }                                                                      \tag{12}
\]

So a high-degree physical source row necessarily sees a high-entropy exact
projector code.

Again the correct conclusion is not that the code has a short menu.

## 5. Exact full-Haar rooted contraction

Remove the already-paid edges with either

\[
 N_{\lambda_0}(E,F)=0
 \quad\text{or}\quad
 N_{\lambda_1}(E,F)=0.
\]

Choose independently two full rational circle-Haar characters

\[
 \chi_0,\chi_1:\mathbb Q^\times\to S^1.
\]

For arbitrary vectors

\[
                         v(E,F)\in\mathsf H
\]

in any Hilbert space, define

\[
 S_{\boldsymbol\chi}(E)
 =
 \sum_F
 \chi_0(N_{\lambda_0}(E,F))
 \chi_1(N_{\lambda_1}(E,F))
 v(E,F).                                                               \tag{13}
\]

Exact rational-Haar orthogonality gives

\[
\begin{aligned}
\mathbb E_{\boldsymbol\chi}
 \|S_{\boldsymbol\chi}(E)\|_{\mathsf H}^2
&=
\sum_{(n_0,n_1)}
\left\|
 \sum_{\substack{F:\\
 N_{\lambda_0}(E,F)=n_0\\
 N_{\lambda_1}(E,F)=n_1}}
 v(E,F)
\right\|_{\mathsf H}^2.
\end{aligned}                                                          \tag{14}
\]

Every bucket has at most \(L\) physical targets by (2).  Hilbert Cauchy
therefore gives

\[
 \boxed{
 \mathbb E_{\boldsymbol\chi}
 \|S_{\boldsymbol\chi}(E)\|_{\mathsf H}^2
 \le
 L
 \sum_F\|v(E,F)\|_{\mathsf H}^2.
 }                                                                      \tag{15}
\]

Summing the actual source rows,

\[
 \boxed{
 \mathbb E_{\boldsymbol\chi}
 \sum_E
 \|S_{\boldsymbol\chi}(E)\|_{\mathsf H}^2
 \le
 L
 \sum_{E,F}
 \|v(E,F)\|_{\mathsf H}^2.
 }                                                                      \tag{16}
\]

There is no Hilbert-dimension factor.

All original reciprocal-row atoms, outer records, B09 phases, carries and
frequency coordinates may be placed inside \(v(E,F)\).

## 6. Weighted scalar form

If the target edge coefficient is a scalar \(a_{EF}\), then for every
source \(E\),

\[
 \mathbb E_{\boldsymbol\chi}
 \left|
 \sum_F
 \chi_0(N_{\lambda_0}(E,F))
 \chi_1(N_{\lambda_1}(E,F))
 a_{EF}
 \right|^2
 \le
 L\sum_F|a_{EF}|^2.                                                     \tag{17}
\]

Thus the complete two-projector code is a genuine rooted Bessel system.

This is the exact characteristic-zero analogue of the earlier
same-source squareclass contraction, but it is stronger:

- it has no elliptic-curve input;
- no squareclass loss;
- no selected prime names;
- and the fibre before physical lifting is explicitly quadratic.

## 7. Why this still does not create the scalar lower

The contraction (15)--(17) says that **if** the two complete projector
characters are inserted, the broad rooted target population is orthogonal
up to subpower fibres.

It does not say that the original positive scalar/B09 source has a large
coefficient in one of these nontrivial projector modes.

Indeed, a row-principal coefficient can be completely constant on the
physical target set while the exact code (11) is maximally broad.  Large
principal coefficient mass therefore does not imply code compression.

So (15) is an upper-side routing tool, not a positive-to-signed theorem.

## 8. Integration status

Together with
\`support-complete-projector-haar-original-weight-near-sqrt.md\`, the
complete-projector entropy package now has both:

1. a **rooted \(S_2\)** dimension-free contraction from only two labels;
2. **all fixed even moments** with exact original weights from \(k+1\)
   labels.

This fully replaces the selected-prime-name code for generic entropy
payments.

Selected genuine primes remain relevant only when a later argument needs a
same-prime finite-field incidence relation.

**Multi-prime entropy upper remains CLOSED.**  
**Unrestricted scalar eighth remains OPEN.**
