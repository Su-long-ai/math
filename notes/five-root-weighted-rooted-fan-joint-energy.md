# Operator excess forces a weighted rooted fan with \(n^{-1-\sigma}\) joint-label collision ratio

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** weighted inverse theorem for the broad-\(\tau\) cross-row synthesis.  It upgrades the rooted-fan cardinality statement to the original operator mass.  Scalar eighth remains OPEN at placement of the joint-label fourth moment.

The previous rooted-fan theorem proves that, after one physical C01
conditional state is fixed, a genuine joint
\[
                         (\zeta,\nu)
\]
cell contains only \(M^{o(1)}\) complete output conditional states.

The cross-\(\delta\) Schur inverse originally used only the number of
incident row colours.  For normalization it is better to keep the actual
absolute operator mass on the rooted fan.

A power-large union operator automatically supplies such a heavy rooted
row or column.  Combining this with the subpower joint-label fibre gives a
relative collision saving
\[
                         n^{-1-\sigma+o(1)}
\]
at the same rooted physical state.

## 1. Weighted cross-row operator

Let
\[
 K(x,y)
 =
 1_E(x,y)\,
 u_{xy}\sqrt{\omega_x\omega_y},
 \qquad |u_{xy}|=1,                                       \tag{1}
\]
be the genuine cross-row union operator after every desired physical
restriction, including the broad exact-\(\tau\) cut.

The conditional-state weights satisfy
\[
                         0<\omega_x,\omega_y\le n^{-2}.     \tag{2}
\]
Hence every matrix entry obeys
\[
 \boxed{
                         |K(x,y)|\le n^{-2}.
 }                                                           \tag{3}
\]

Define the absolute row and column sums
\[
 R(x)=\sum_y|K(x,y)|,
\qquad
 C(y)=\sum_x|K(x,y)|,
\]
and
\[
 R_*=\max_xR(x),
\qquad
 C_*=\max_yC(y).
\]

Schur gives
\[
                         \|K\|_{2\to2}^2\le R_*C_*.         \tag{4}
\]

## 2. Power operator excess produces one heavy physical fan

Assume
\[
 \boxed{
                         \|K\|_{2\to2}
             \ge n^{-1+\sigma-o(1)}
 }                                                           \tag{5}
\]
for some fixed \(\sigma>0\).

By (4),
\[
                         \max(R_*,C_*)
             \ge n^{-1+\sigma-o(1)}.                        \tag{6}
\]

Reverse the physical relation if necessary.  We may therefore fix one
actual input conditional state \(x_*\) with
\[
 \boxed{
 P_{\rm fan}
 :=\sum_y|K(x_*,y)|
 \ge n^{-1+\sigma-o(1)}.
 }                                                           \tag{7}
\]

This is stronger than merely knowing that \(x_*\) has many neighbours.
It is a lower bound in the original square-root row-weight normalization of
the operator itself.

Every output edge remains a genuine broad-\(\tau\) physical atom and
retains all A02/B03/B09 decorations.

## 3. Joint-label measure with the actual operator weights

Fix one physical source chord contained in the rooted state \(x_*\).
For every fan leaf \(y\), use the genuine rooted label
\[
                         \lambda_y=(\zeta_y,\nu_y)
       \in \mathbf F_p\times\mathbf F_p^\times.
\]

Give the leaf its actual absolute operator weight
\[
                         w_y=|K(x_*,y)|.                    \tag{8}
\]
By (3),
\[
                         w_y\le n^{-2}.                     \tag{9}
\]

Define
\[
 \mu(\lambda)
   =\sum_{y:\lambda_y=\lambda}w_y.
\]
Then
\[
                         \|\mu\|_1=P_{\rm fan}.             \tag{10}
\]

The complete rooted joint-label fibre theorem gives
\[
 \#\{y:\lambda_y=\lambda\}
 \le M^{o(1)}.
\]
Consequently
\[
 \boxed{
                         \|\mu\|_\infty
             \le M^{o(1)}n^{-2}.
 }                                                           \tag{11}
\]

Therefore
\[
 \boxed{
                         \|\mu\|_2^2
             \le M^{o(1)}n^{-2}P_{\rm fan}.
 }                                                           \tag{12}
\]

## 4. Relative joint-label fourth energy

Let
\[
                         \rho=\mu*\widetilde\mu
\]
on the physical additive–multiplicative label group, where
\[
                         \widetilde\mu(z,q)=\mu(-z,q^{-1}).
\]

Young gives
\[
 \|\rho\|_2^2
 \le
 \|\mu\|_1^2\|\mu\|_2^2.
\]
Using (10)--(12),
\[
 \boxed{
 \sum_\lambda\rho(\lambda)^2
 \le
 M^{o(1)}n^{-2}P_{\rm fan}^3.
 }                                                           \tag{13}
\]

Relative to the completely coherent rooted pair scale
\[
                         P_{\rm fan}^4,
\]
the collision ratio is
\[
 \boxed{
 { \sum_\lambda\rho(\lambda)^2
   \over P_{\rm fan}^4}
 \le
 M^{o(1)}{n^{-2}\over P_{\rm fan}}.
 }                                                           \tag{14}
\]

Insert the operator-excess lower (7):
\[
 \boxed{
 { \sum_\lambda\rho(\lambda)^2
   \over P_{\rm fan}^4}
 \le
 n^{-1-\sigma+o(1)}.
 }                                                           \tag{15}
\]

So a cross-row operator which exceeds the \(n^{-1}\) target by
\(n^\sigma\) automatically produces a rooted fan whose genuine
voltage/quotient relative-label collisions save **more than one full
linear factor**.

## 5. Cardinality consequence is recovered for free

Equation (11) and (7) also imply
\[
 \#\operatorname{supp}\mu
 \ge
 {P_{\rm fan}\over\|\mu\|_\infty}
 \ge
 n^{1+\sigma-o(1)}.                                        \tag{16}
\]

Thus the earlier superlinear rooted-row / joint-label fan is contained in
the weighted theorem.

The new information is that the same \(n^{1+\sigma}\) scale is encoded in
the actual operator mass, not only in an unweighted neighbour count.

## 6. Column-heavy case

If (6) is realized on the output side instead, reverse the physical
conditional-state relation.

The C01 rooted fibre theorem is symmetric after the fixed finite
orientation switch: fix a physical chord in the heavy output state and
view the former inputs as leaves.  The fixed-\(\delta\) degree theorem is
also forward/reverse symmetric.

Hence (7)--(15) hold with rows and columns exchanged.

## 7. Existing Fourier coordinates are exactly the right ones

Finite-group Plancherel rewrites (13) as the fourth moment of
\[
 \sum_y
 w_y\,
 e_p(\xi\zeta_y)\,
 \chi(\nu_y)                                                 \tag{17}
\]
over the already-existing B04 voltage frequency and B09 multiplicative
character.

No Fourier transform in the row colour \(\delta\) is used.

This distinction is essential:

* row-\(\delta\) Fourier is a diagonal gauge and has no saving;
* \((\zeta,\nu)\) is a genuine non-coboundary physical label with the
  subpower rooted fibre proved above.

## 8. Exact remaining normalization question

The weighted inverse leaves one sharply typed task.

The original broad-\(\tau\) operator lower must be expressed so that the
same rooted leaf-pair mass appears inside the legal
\[
                         (\xi,\chi)
\]
fourth moment (17), with no fresh copy map and with the original
\(1/(N_gN_h)\) normalization retained exactly once.

If this insertion is lossless, (15) rules out a fixed-power cross-row
operator excess.

If the insertion loses a factor \(n^\alpha\), then \(n^\alpha\) is the
precise remaining normalization obstruction.  No further prime supplier,
short \(\tau\)-menu or local fibre theorem is required before that ledger
is settled.
