# The actual fixed-level positive source has row-principal mass only on tiny rows

Date: 2026-12-04.

This note uses the exact row-centering projection of
\`research/spectral-signed-positive-transfer\`, but specializes it to the
**actual positive fixed-level source** rather than an arbitrary coefficient.

That specialization supplies an extra theorem absent from the abstract
centering note:

\[
 \boxed{
 \text{on an original score row of size }N_g,
 \quad
 \frac{\text{principal source mass}}
      {\text{total source mass}}
 \le
 {M^{o(1)}\over N_g}.
 }
\]

Thus a fixed-power row-principal obstruction can live only on genuinely
tiny original rows.

No auxiliary character, projector menu, or C4 supplier is used.

## 1. Genuine fixed-\(t\) source inside one original score row

Fix the physical first-prime score row

\[
                         \mathcal R_g,
 \qquad
                         N_g=|\mathcal R_g|.
\]

For a chord \(c\), write its exact integer cubic score

\[
                         \omega(c)=P(c_1)-P(c_2).
\]

At one exact nonzero level \(t\), the true record set is

\[
 \boxed{
 \mathcal E_g(t)
 =
 \{(c,c')\in\mathcal R_g^2:
   \omega(c)-\omega(c')=t\}.
 }                                                                      \tag{1}
\]

Put

\[
                         C_g(t)=|\mathcal E_g(t)|.
\]

The standard fixed-score binary cubic fibre theorem gives the exact
row-degree bound

\[
 \boxed{
 C_g(t)\le D N_g,
 \qquad D=M^{o(1)}.
 }                                                                      \tag{2}
\]

Indeed fixing either chord fixes the exact score of the other chord and
leaves only \(D\) physical possibilities.

## 2. The original reciprocal-row Hilbert atom

The spectral row space is

\[
 \mathsf H_g
 =
 \ell^2(\mathcal R_g^2,\omega_g),
 \qquad
 \omega_g={1\over n^2N_g}.                                              \tag{3}
\]

The actual positive fixed-\(t\) source vector is simply

\[
 \boxed{
 f_{g,t}(e)
 =
 {\bf1}_{\mathcal E_g(t)}(e).
 }                                                                      \tag{4}
\]

Its exact weighted norm is

\[
 \boxed{
 \|f_{g,t}\|_{\mathsf H_g}^2
 =
 {C_g(t)\over n^2N_g}.
 }                                                                      \tag{5}
\]

This is precisely the \(g\)-row contribution to the genuine positive mass

\[
 W_p(t)
 =
 {1\over n^2}
 \sum_g{C_g(t)\over N_g}.                                               \tag{6}
\]

So no artificial source vector has been introduced.

## 3. Exact row-principal projection of the actual source

The orthogonal row-principal projection is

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

For (4),

\[
 \boxed{
 \bar f_{g,t}
 =
 {C_g(t)\over N_g^2}.
 }                                                                      \tag{7}
\]

Since

\[
 \|\mathbf1_g\|_{\mathsf H_g}^2
 =
 {N_g\over n^2},
\]

we get the exact identity

\[
 \boxed{
 \|P_gf_{g,t}\|_{\mathsf H_g}^2
 =
 {C_g(t)^2\over n^2N_g^3}.
 }                                                                      \tag{8}
\]

Dividing (8) by (5),

\[
 \boxed{
 {
  \|P_gf_{g,t}\|^2
  \over
  \|f_{g,t}\|^2
 }
 =
 {C_g(t)\over N_g^2}.
 }                                                                      \tag{9}
\]

Now use (2):

\[
 \boxed{
 {
  \|P_gf_{g,t}\|^2
  \over
  \|f_{g,t}\|^2
 }
 \le
 {D\over N_g}
 =
 {M^{o(1)}\over N_g}.
 }                                                                      \tag{10}
\]

This is a source theorem, not an arbitrary-\(f\) operator theorem.

## 4. Large original rows have automatically centered positive source

Fix any threshold \(H\ge1\) and split

\[
 \mathcal G_{\rm large}
 =
 \{g:N_g\ge H\}.
\]

Summing (10),

\[
 \boxed{
 \sum_{g\in\mathcal G_{\rm large}}
 \|P_gf_{g,t}\|^2
 \le
 {D\over H}
 \sum_{g\in\mathcal G_{\rm large}}
 \|f_{g,t}\|^2.
 }                                                                      \tag{11}
\]

Therefore, for \(H=n^\eta\) with fixed \(\eta>0\),

\[
 \boxed{
 \text{large-row principal fraction}
 \le
 n^{-\eta+o(1)}.
 }                                                                      \tag{12}
\]

Equivalently almost all positive source norm on such rows lies in the
row-centered subspace:

\[
 \sum_{g:N_g\ge H}
 \|Q_gf_{g,t}\|^2
 =
 \left(1-O(D/H)\right)
 \sum_{g:N_g\ge H}
 \|f_{g,t}\|^2.                                                         \tag{13}
\]

This is exactly the component for which the spectral branch already has the
Hilbert-valued all-\(\delta\) \(n^{-1+o(1)}\) upper once legally placed.

## 5. Vector-valued exact-level formulation

If outer records or additional physical data are retained in a Hilbert
space \(\mathsf K\), attach to every actual record
\(e\in\mathcal E_g(t)\) a vector \(u_e\in\mathsf K\).

The support size alone gives

\[
 \left\|
 {1\over N_g^2}
 \sum_{e\in\mathcal E_g(t)}u_e
 \right\|^2
 \le
 {C_g(t)\over N_g^4}
 \sum_{e\in\mathcal E_g(t)}\|u_e\|^2.                                  \tag{14}
\]

Multiplying by the constant-vector norm \(N_g/n^2\),

\[
 \boxed{
 \|P_g u\|^2
 \le
 {C_g(t)\over N_g^2}
 \|u\|^2
 \le
 {D\over N_g}\|u\|^2.
 }                                                                      \tag{15}
\]

Thus the large-row principal suppression survives arbitrary Hilbert-valued
outer continuation **provided the physical coefficient is supported on the
true exact-\(t\) record graph**.

No Hilbert dimension appears.

## 6. Why the abstract centering note could not state this

For an arbitrary coefficient on all of

\[
                         \mathcal R_g^2,
\]

the row mean can of course be constant and maximal.  The abstract spectral
centering theorem correctly made no claim that \(P_g\) is small.

The actual positive source has the additional sparse support (1):

\[
 |\mathcal E_g(t)|
 \le
 D N_g
 \ll
 N_g^2
\]

when \(N_g\) is large.

Equation (10) is exactly the gain from using that physical support before
forgetting the exact level.

So one must distinguish

\[
 \boxed{
 \begin{array}{ll}
 \text{arbitrary row coefficient}
   & P_g\text{ may be maximal},\\[1mm]
 \text{actual exact-}t\text{ positive source}
   & P_g\text{ is }D/N_g\text{-small}.
 \end{array}
 }                                                                      \tag{16}
\]

## 7. The principal residual is now a tiny-row problem

After choosing \(H=n^\eta\), any fixed-power surviving row-principal mass
must come from

\[
 \boxed{
                         N_g<n^\eta.
 }                                                                      \tag{17}
\]

This aligns with the older C01 conclusion that, after exact-\(t\) Hadamard
compression, the remaining global obstruction is row-level aggregation on
a superlinear active-row set rather than internal record geometry.

The present theorem says more specifically that the newly isolated
spectral principal zero mode cannot be a large-row phenomenon.

## 8. What is still needed on tiny rows

Equation (17) does not by itself pay a superlinear number of tiny active
rows.

If many rows have

\[
                         N_g<n^\eta,
\]

then each fixed row-pair exact-\(t\) operator is already
\(n^{-2+o(1)}\) by the Hadamard/matching theorem, but coherent aggregation
over many distinct row pairs can still be the live power.

Thus the remaining principal-routing target is now:

\[
 \boxed{
 \text{many tiny active rows}
 \Longrightarrow
 \text{row-level phase/codegree/incidence saving}.
 }                                                                      \tag{18}
\]

Natural existing coordinates are the crossed residue
\(\delta=g-h\), the native one-character B09 phase, the C01 row-difference
square function, and the bank-first hollow-\(C_4\) transition graph.

This is a strictly narrower residual than an unrestricted row-principal
Gram.

## 9. Relation to the complete-projector entropy branch

The proof of (10) uses only exact-score sparsity and the true positive
source.  It does not multiply a projector-Haar saving into the zero mode.

So it is fully compatible with
\`no-go-complete-projector-haar-does-not-pay-row-principal-zero-mode.md\`.

The division is now:

\[
 \boxed{
 \begin{array}{ll}
 \text{complete-projector entropy upper}
   & \textbf{CLOSED},\\
 \text{large-row principal source}
   & \textbf{PAID by exact-}t\text{ sparsity},\\
 \text{tiny-row principal aggregation}
   & \textbf{OPEN}.
 \end{array}
 }
\]

The unrestricted scalar eighth remains OPEN only through the downstream
tiny-row aggregation / source-routing residual.
