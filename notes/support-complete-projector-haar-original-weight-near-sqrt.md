# Complete-projector full-valuation Haar with the exact original weights

Date: 2026-12-04.

This note combines two already-verified ingredients:

1. the characteristic-zero interpolation theorem of
   \`research/global-secant-code-pricing\`,
   \`multi-projection-full-valuation-haar-near-sqrt.md\`;
2. the original-weight traversal from
   \`support-canonical-secant-haar-original-weight-moments.md\`.

The result removes the last dyadic/comparable-weight hypothesis from the
strongest current multi-prime entropy upper.

No selected prime names, prime coloring, valuation-parity split, CRT height
threshold, or replacement row weights are used.

The unrestricted scalar eighth remains OPEN because the rational Haar modes
are auxiliary upper-side characters.

## 1. Exact physical projectors

Fix one exact nonzero cubic level \(t\) and a genuine private row population
\(\mathcal E_t\).  For

\[
 E=(d_E,Q_E),\qquad
 \rho_E=Q_E/d_E,
\]

remove the already-paid vertical branch \(d_E=d_F\).

For a fixed integer projector label \(\lambda\), define

\[
 r_\lambda(E)=\rho_E+\lambda d_E
\]

and the complete cleared projector integer

\[
 \boxed{
 N_\lambda(E,F)
 =
 Q_Ed_F-Q_Fd_E
 +\lambda d_Ed_F(d_E-d_F).
 }                                                                      \tag{1}
\]

Exactly,

\[
 \boxed{
 N_\lambda(E,F)
 =
 d_Ed_F
 \bigl(r_\lambda(E)-r_\lambda(F)\bigr).
 }                                                                      \tag{2}
\]

For every fixed \(\lambda\), the zero-projector edge branch
\(N_\lambda(E,F)=0\) is one exact affine line condition in the
\((d,\rho)\)-plane.  Its rooted physical degree is \(L=M^{o(1)}\).
Delete those edges for the finitely many labels used below; their weighted
mass is recorded separately in §8.

## 2. Genuine original weights

Give each physical row its actual positive atom

\[
                         b_E>0.
\]

For the scalar application,

\[
 \boxed{
 b_E={1\over n^2N_{g(E)}}.
 }                                                                      \tag{3}
\]

Put

\[
 \boxed{
 B=\sum_{E\in\mathcal E_t}b_E,
 \qquad
 \beta=\max_E b_E.
 }                                                                      \tag{4}
\]

No equalization or dyadic replacement will be made.

## 3. \(k+1\) complete projectors and full rational Haar

Fix \(k\ge2\) and choose

\[
 J=k+1
\]

distinct global labels

\[
 \lambda_0,\ldots,\lambda_k.
\]

For every \(j\), independently choose a full rational circle-Haar character

\[
 \chi_j:\mathbb Q^\times\to S^1,
\]

so that for every nonzero rational \(q\),

\[
 \mathbb E_{\chi_j}\chi_j(q)
 =
 {\bf1}_{q=1}.                                                         \tag{5}
\]

Define the true edge phase

\[
 \omega_{\boldsymbol\chi}(E,F)
 =
 \prod_{j=0}^{k}
 \chi_j\!\left(N_{\lambda_j}(E,F)\right).                               \tag{6}
\]

On any retained physical graph \(G\), define

\[
 \boxed{
 K_{\boldsymbol\chi}(E,F)
 =
 {\bf1}_G(E,F)
 \sqrt{b_Eb_F}\,
 \omega_{\boldsymbol\chi}(E,F).
 }                                                                      \tag{7}
\]

Arbitrary deterministic unit-modulus physical decorations may be multiplied
into (7).

## 4. Haar survival forces exact equality of secant multisets

Expand the \(2k\)-th Schatten moment on the standard alternating closed word

\[
 E_1F_1,\ E_2F_1,\ E_2F_2,\ldots,E_kF_k,\ E_1F_k,
 \qquad E_{k+1}=E_1.                                                    \tag{8}
\]

For one projector label \(\lambda_j\), exact full-Haar orthogonality retains
the word only if

\[
 \prod_{i=1}^k
 N_{\lambda_j}(E_i,F_i)
 =
 \prod_{i=1}^k
 N_{\lambda_j}(E_{i+1},F_i).                                            \tag{9}
\]

By (2), the factors \(d_Ed_F\) cancel between the two sides.  Put

\[
 X(E,F)=d_E-d_F,
 \qquad
 Y(E,F)=\rho_E-\rho_F.
\]

Then

\[
 r_\lambda(E)-r_\lambda(F)
 =
 Y(E,F)+\lambda X(E,F).                                                 \tag{10}
\]

Define two degree-at-most-\(k\) polynomials

\[
 P_+(\lambda)
 =
 \prod_{i=1}^k
 \bigl(
   Y(E_i,F_i)+\lambda X(E_i,F_i)
 \bigr),                                                               \tag{11}
\]

\[
 P_-(\lambda)
 =
 \prod_{i=1}^k
 \bigl(
   Y(E_{i+1},F_i)+\lambda X(E_{i+1},F_i)
 \bigr).                                                               \tag{12}
\]

Equation (9) holds at the \(k+1\) distinct values
\(\lambda_0,\ldots,\lambda_k\).  Hence

\[
 \boxed{
 P_+\equiv P_-.
 }                                                                      \tag{13}
\]

On the nonvertical branch define the exact rational moment secant

\[
 s(E,F)
 =
 {Y(E,F)\over X(E,F)}.
\]

Comparing leading coefficients in (13) and then the monic factorizations
gives

\[
 \boxed{
 \{s(E_i,F_i):1\le i\le k\}_{\rm multi}
 =
 \{s(E_{i+1},F_i):1\le i\le k\}_{\rm multi}.
 }                                                                      \tag{14}
\]

Therefore every exact slope occurring in the \(2k\)-edge word occurs on
both halves; the word uses at most

\[
                              k                                         \tag{15}
\]

different exact slope classes.

This is a characteristic-zero interpolation statement.  No prime-name
decoder or finite-field approximation appears.

## 5. Fixed exact slope has subpower rooted degree

Fix one true row \(E\) and one exact rational slope \(s\).  Every physical
neighbour \(F\) with secant \(s\) lies on the unique exact nonvertical line

\[
 \rho_F
 =
 s\,d_F+
 \bigl(\rho_E-sd_E\bigr).
\]

The current exact secant receiver gives

\[
 \boxed{
 \#\{F:s(E,F)=s\}\le L.
 }                                                                      \tag{16}
\]

This is the only physical continuation input needed below.

## 6. Weighted traversal of one surviving slope pattern

The absolute product of the \(2k\) square-root edge atoms in (7) is exactly

\[
 \prod_{\ell=0}^{2k-1}b_{v_\ell}                                       \tag{17}
\]

for the \(2k\) vertex positions of the closed alternating word.  Every
genuine row weight occurs exactly once in that product.

Fix one slope-equality pattern with \(r\le k\) distinct exact slope classes.
Traverse the word cyclically.

- The initial vertex costs
  \[
  \sum_Eb_E=B.
  \]
- At the first occurrence of each of the \(r\) slope classes, ignore every
  restriction on the next vertex.  Its total weight costs at most \(B\).
- At every later occurrence of a previously fixed slope, (16) leaves only
  \(L\) possible next physical rows, whose total weight is at most
  \(L\beta\).

After the initial vertex there are \(2k-1\) newly chosen vertex positions.
At least \(2k-1-r\) are repeated-slope positions.  Hence one fixed pattern
has total weighted mass

\[
 \le
 L_k\,
 B^{r+1}
 \beta^{\,2k-1-r}.                                                      \tag{18}
\]

Because \(B\ge\beta\) and \(r\le k\),

\[
 \boxed{
 B^{r+1}\beta^{2k-1-r}
 \le
 B^{k+1}\beta^{k-1}.
 }                                                                      \tag{19}
\]

The \(O_k(1)\) slope multiplicity patterns are absorbed into \(L_k\).

## 7. Exact original-weight Schatten theorem

Average the full Schatten expansion before taking absolute values.
Equations (14)--(19) give

\[
 \boxed{
 \mathbb E_{\boldsymbol\chi}
 \|K_{\boldsymbol\chi}\|_{S_{2k}}^{2k}
 \le
 L_k\,
 B^{k+1}\beta^{k-1}.
 }                                                                      \tag{20}
\]

Consequently one single tuple of the \(k+1\) full rational Haar characters
satisfies

\[
 \boxed{
 \|K_{\boldsymbol\chi}\|_{2\to2}
 \le
 \|K_{\boldsymbol\chi}\|_{S_{2k}}
 \le
 L_k\,
 B^{\frac12+\frac1{2k}}
 \beta^{\frac12-\frac1{2k}}.
 }                                                                      \tag{21}
\]

Equivalently,

\[
 \boxed{
 \|K_{\boldsymbol\chi}\|
 \le
 L_k\sqrt{B\beta}
 \left({B\over\beta}\right)^{1/(2k)}.
 }                                                                      \tag{22}
\]

For every fixed \(\varepsilon>0\), choose fixed
\(k>1/(2\varepsilon)\).  Then

\[
 \boxed{
 \|K_{\boldsymbol\chi}\|
 \le
 L_\varepsilon
 \sqrt{B\beta}
 \left({B\over\beta}\right)^\varepsilon.
 }                                                                      \tag{23}
\]

No parameter in the projector tuple grows with \(n\).

## 8. Zero-projector branches with the same original weights

For one fixed label \(\lambda\), the relation

\[
 r_\lambda(E)=r_\lambda(F)
\]

has rooted degree \(L\).  Therefore its total weighted edge mass is at most

\[
 \sum_E b_E
 \left(
   \sum_{\substack{F\\r_\lambda(F)=r_\lambda(E)}}b_F
 \right)
 \le
 L\beta B.                                                             \tag{24}
\]

There are only \(k+1=O_k(1)\) labels.  Hence deleting all zero-projector
edges costs

\[
                         L_k\beta B,                                   \tag{25}
\]

the natural diagonal scale.  No unweighted \(LU\) replacement is needed.

The vertical branch \(d_E=d_F\) is separately in the already-paid exact
moment/vertical lane and is not repriced here.

## 9. Genuine reciprocal-row specialization

Insert (3).  On one exact level,

\[
 B
 =
 {1\over n^2}
 \sum_g{C_g(t)\over N_g}
 =
 {A_t\over n^2},                                                       \tag{26}
\]

in the current spectral notation, and

\[
 \beta
 \le
 {1\over n^2}.                                                         \tag{27}
\]

Therefore

\[
 \boxed{
 \sqrt{B\beta}
 \le
 {\sqrt{A_t}\over n^2}.
 }                                                                      \tag{28}
\]

The complete-projector tuple thus has one auxiliary mode with

\[
 \boxed{
 \|K_{\boldsymbol\chi}\|
 \le
 L_\varepsilon
 {\sqrt{A_t}\over n^2}
 \left({B\over\beta}\right)^\varepsilon.
 }                                                                      \tag{29}
\]

Every original reciprocal-row atom is retained exactly.

## 10. Relation to the prime-name entropy problem

This theorem is stronger than an actual-name menu theorem.

The dense hard source is already known to occupy
\(U^{1-o(1)}\) different exact secants and hence polynomially many genuine
prime-name vectors.  A short global codebook is therefore the wrong target.

Instead, the **complete physical projector integers themselves** have
near-random-matrix even-moment expansion:

\[
 \boxed{
 \text{full projector valuation Haar}
 \Longrightarrow
 \text{exact polynomial interpolation in }\lambda
 \Longrightarrow
 \text{balanced exact-secant multiset}
 \Longrightarrow
 \text{subpower repeated-slope continuation}.
 }                                                                      \tag{30}
\]

Thus neither selected-name entropy nor divisor-packet entropy remains an
upper-side obstruction.

## 11. Exact remaining obstruction

The \(k+1\) characters in (6) are independent auxiliary rational Haar
characters.  The original positive scalar/B09 source does not automatically
supply a coherent lower in that same product mode.

The recent incidence rank theorem also proves that the canonical exact
secant direction is generically algebraically independent of the literal
B09 checkerboard on the unrestricted physical pair variety.  Hence no
universal one-variable algebraic recoding can provide the missing lower.

The remaining task is therefore a **source/observable transfer under extra
multi-record structure**, not another entropy or prime-menu estimate.

The unrestricted scalar eighth remains OPEN.
