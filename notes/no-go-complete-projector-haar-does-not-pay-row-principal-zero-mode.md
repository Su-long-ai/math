# No-go: complete-projector Haar does not pay the surviving row-principal zero mode

Date: 2026-12-04.

The complete-projector entropy problem is now solved on the upper side:

- two complete projector integers give a rooted \(M^{o(1)}\)-fibre code;
- \(k+1\) complete projectors with full rational Haar give near-square-root
  fixed-even-moment operator scale;
- the theorem keeps the exact original reciprocal-row weights.

The spectral branch has independently isolated its remaining positive source
obstruction as the **row-principal constant direction**.

This note records that these two facts do not close each other.  The
row-principal block is precisely a zero-mode phenomenon, while the
projector theorem is a nontrivial-character upper.

## 1. The spectral principal direction is coefficient-constant

For one original score row \(g\), the physical conditional-state Hilbert
space has the exact uniform atom

\[
                         \omega_g={1\over n^2N_g}.
\]

The spectral projection is

\[
 P_gf
 =
 \bar f_g\,\mathbf1_g,
\qquad
 \bar f_g
 =
 {1\over N_g^2}
 \sum_{e\in\mathcal R_g^2}f(e).
\]

Thus the surviving principal data are the row means
\(\bar f_g\).  No statement in the definition of \(P_g\) constrains the
arithmetic moment coordinates \((d,Q)\) of the individual conditional
states.

In particular, a coefficient may be exactly constant while the complete
projector code is maximally broad.

## 2. Trivial projector character is the unsigned mode

On a same-level physical row family with genuine atoms \(b_E\), the
complete-projector signed matrix is

\[
 K_{\boldsymbol\chi}(E,F)
 =
 {\bf1}_G(E,F)\sqrt{b_Eb_F}
 \prod_j\chi_j(N_{\lambda_j}(E,F)).
\]

At the trivial character tuple,

\[
 \boxed{
 K_{\mathbf1}(E,F)
 =
 {\bf1}_G(E,F)\sqrt{b_Eb_F}.
 }                                                                      \tag{1}
\]

Thus the original positive/constant direction lives exactly in the
projector-Haar zero mode.

If \(G\) is the full off-diagonal graph, then after restoring the harmless
diagonal,

\[
 K_{\mathbf1}
 =
 |\sqrt b\rangle\langle\sqrt b|,
\]

so

\[
 \boxed{
 \|K_{\mathbf1}\|=B:=\sum_Eb_E.
 }                                                                      \tag{2}
\]

Removing a diagonal of norm at most \(\beta=\max b_E\) leaves the same
\(B\)-scale whenever \(B\gg\beta\).

This is compatible with arbitrarily high exact projector entropy.

## 3. Nontrivial modes can simultaneously have near-square-root norm

The complete-projector theorem proves that for every fixed
\(\varepsilon>0\) there exists an auxiliary nontrivial character tuple with

\[
 \boxed{
 \|K_{\boldsymbol\chi}\|
 \le
 L_\varepsilon
 \sqrt{B\beta}
 \left({B\over\beta}\right)^\varepsilon.
 }                                                                      \tag{3}
\]

On an effective support

\[
                         B/\beta\gg1,
\]

(3) is a fixed-power improvement over (2).

There is no contradiction.  Equations (2) and (3) are different Fourier
modes of the same broad code.

Indeed high projector entropy is exactly what allows the nontrivial modes
to be small while the trivial positive mode remains rank one.

## 4. Parseval does not transfer largeness from the zero mode

Let \(A(c)\) denote any aggregate of physical coefficients over an exact
projector-code value \(c\).  Fourier analysis on the complete projector
group gives

\[
 \int
 \left|
   \sum_cA(c)\chi(c)
 \right|^2
 d\chi
 =
 \sum_c|A(c)|^2.                                                        \tag{4}
\]

The zero mode is

\[
                         \sum_cA(c).
\]

A large zero mode does not force a large nontrivial mode.  For nonnegative
nearly equidistributed \(A(c)\), the zero mode is maximal while the
nontrivial Fourier mass can be completely diffuse.

The rooted code-fibre theorem strengthens the statement that the code is
broad; it does not reverse (4).

Therefore no argument of the form

\[
 \text{large row-principal mass}
 \Longrightarrow
 \text{one large nontrivial projector Haar coefficient}
\]

is valid without an additional physical correlation.

## 5. Row centering points in the opposite direction

The spectral row-centered component \(Q_gf\) satisfies

\[
 \sum_{e\in\mathcal R_g^2}(Q_gf)(e)=0.
\]

So centering removes the true constant mode before the all-\(\delta\)
physical contraction is applied.

This is precisely the component on which an auxiliary code/Fourier
decomposition could be natural.

But that component is already the one for which the spectral branch has the
target \(n^{-1}\) all-\(\delta\) contraction once legally placed.

The unresolved component is \(P_gf\), for which the coefficient difference
inside one row is zero and no code-centering identity is available.

Hence the complete-projector entropy theorem attacks the wrong side of the
\(P/Q\) split if used as a substitute for principal routing.

## 6. Exact integration guardrail

The following multiplication of gains is invalid:

\[
 \boxed{
 \text{row-principal positive norm}
 \times
 \text{nontrivial projector-Haar operator saving}.
 }
\]

They refer to different Fourier modes.

A valid principal-routing theorem must instead prove that large row means
force some additional **physical** carrier, for example

- the broad finite-field \((M_1,M_2)\) hollow-\(C_4\) code;
- a horizontal/nonseparable B09 \(\mu\)-relation;
- a same-prime transported projector plus an independent B09/grid equation;
- or an exact characteristic-zero/resultant carrier.

The projector entropy upper remains available after such a carrier is
supplied, but it does not manufacture the carrier.

## 7. Status

This no-go does not reopen the entropy budget.

It sharpens the division of labor:

\[
 \boxed{
 \begin{array}{ll}
 \text{multi-prime/complete-projector entropy upper}
   & \textbf{CLOSED},\\[1mm]
 \text{spectral row-centered upper}
   & \textbf{CLOSED once placed},\\[1mm]
 \text{row-principal positive routing}
   & \textbf{OPEN}.
 \end{array}
 }
\]

The unrestricted scalar eighth remains OPEN only in the last/downstream
sense relevant here.
