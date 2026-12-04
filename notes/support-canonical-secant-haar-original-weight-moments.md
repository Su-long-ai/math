# Canonical secant Haar: exact original-weight moment bound without dyadic equalization

Date: 2026-12-04.

This strengthens
\`support-canonical-secant-polynomial-rational-haar.md\`.
The previous operator statement was presented on a comparable-weight dyad.
That localization is not needed.

The high-moment proof can be run directly with the genuine positive vertex
weights.  For the original reciprocal-row atoms this gives the natural
near-\(\sqrt{B\beta}\) random-sign scale, where

\[
 B=\sum_E b_E,
 \qquad
 \beta=\max_E b_E.
\]

No row weight is replaced or equalized.

## 1. Weighted physical row graph

Fix one exact nonzero level and a genuine retained row set
\(\mathcal E\).  Give every physical row \(E\) its actual nonnegative weight

\[
                         b_E.
\]

The intended scalar normalization is exactly

\[
                         b_E={1\over n^2N_{g(E)}}.                       \tag{1}
\]

Put

\[
                         B=\sum_{E\in\mathcal E}b_E,
 \qquad
                         \beta=\max_Eb_E.                               \tag{2}
\]

Use the same unconditional multi-prime secant source, the same fixed global
projection tuple, and the same one-time \((J+1)\)-color extraction from
\`support-canonical-secant-polynomial-rational-haar.md\`.
The extraction only deletes edges; it does not alter \(b_E\).

On every retained nonvertical pair define

\[
 \mathcal S_\Lambda(s(E,F))
 =
 \prod_{j=1}^J(s(E,F)+\lambda_j).                                      \tag{3}
\]

For one sufficiently high fixed rational-prime Haar order \(m\), let
\(\eta\) be a random \(m\)-power character.

Define the **original-weight** matrix

\[
 \boxed{
 K_\eta(E,F)
 =
 {\bf1}_G(E,F)\,
 \sqrt{b_Eb_F}\,
 \eta(\mathcal S_\Lambda(s(E,F))).
 }                                                                      \tag{4}
\]

Arbitrary deterministic unit phases and physical masks can be inserted in
(4); they only decrease the absolute moment bound below.

## 2. Haar survival still gives at most \(k\) exact slope classes

Fix an even Schatten moment \(2k\).  Choose the fixed supplier size

\[
                         J\ge kJ_0
\]

and Haar order above the bounded bank valuation as in the canonical theorem.

For every Haar-surviving alternating closed \(2k\)-word, exact bank
valuation balance plus the global role coloring imply:

> every positive-orientation edge has the same exact secant slope as at
> least one negative-orientation edge.

Therefore the \(2k\) edge positions use at most

\[
                              k                                         \tag{5}
\]

different exact secant slopes.

For one current physical row \(E\) and one prescribed exact slope \(\tau\),
the affine \((d,\rho)\)-line receiver gives

\[
 \#\{F:(E,F)\in G,\ s(E,F)=\tau\}
 \le L=M^{o(1)}.                                                        \tag{6}
\]

Equations (5)--(6) are independent of the weights.

## 3. Exact vertex weight of a closed word

Write one alternating closed \(2k\)-word as

\[
 v_0\to v_1\to\cdots\to v_{2k-1}\to v_0.
\]

The absolute product of the matrix amplitudes (4) is

\[
 \prod_{i=0}^{2k-1}
 \sqrt{b_{v_i}b_{v_{i+1}}}
 =
 \boxed{
   \prod_{i=0}^{2k-1}b_{v_i}.
 }                                                                      \tag{7}
\]

Thus every vertex position carries its genuine atom **exactly once**.
There is no square-root or dyadic normalization mismatch.

## 4. Weighted traversal of one slope-equality pattern

Fix one of the \(O_k(1)\) possible equality patterns of the \(2k\) edge
slopes, with \(r\le k\) classes.

Traverse the word starting at \(v_0\).

### Initial vertex

Summing its weight costs

\[
                              \sum_{v_0}b_{v_0}=B.                       \tag{8}
\]

### First occurrence of a slope class

If the current edge is the first occurrence of its class and its next
vertex is not the already fixed closing vertex, ignore every restriction on
that next vertex.  Its weighted sum costs at most

\[
                              B.                                        \tag{9}
\]

There are at most \(r\) such free introductions.

### Repeated occurrence of a slope class

The exact slope is already known.  By (6) there are at most \(L\) possible
next physical rows, so their total vertex weight is at most

\[
                              L\beta.                                   \tag{10}
\]

Among the \(2k-1\) newly chosen vertex positions after \(v_0\), at least

\[
                         2k-1-r
\]

are of this repeated type.  Ignoring the final closure equation only
enlarges the bound.

Therefore the weighted mass of all words with this fixed slope pattern is

\[
 \le
 L\,B^{r+1}\beta^{\,2k-1-r}.                                           \tag{11}
\]

Because \(B\ge\beta\) and \(r\le k\), the right side is maximal at \(r=k\):

\[
 \boxed{
  \text{pattern mass}
  \le
  L\,B^{k+1}\beta^{k-1}.
 }                                                                      \tag{12}
\]

All fixed-\(k\) powers of the subpower receiver constant are absorbed into
\(L\).

## 5. Original-weight Schatten theorem

Average the exact \(2k\)-th Schatten expansion over \(\eta\), then take
absolute values.  Summing the \(O_k(1)\) slope patterns and using (12),

\[
 \boxed{
 \mathbb E_\eta
   \|K_\eta\|_{S_{2k}}^{2k}
 \le
 L_k\,B^{k+1}\beta^{k-1}.
 }                                                                      \tag{13}
\]

Consequently some single finite-order rational-prime Haar character obeys

\[
 \boxed{
 \|K_\eta\|_{2\to2}
 \le
 L_k\,
 B^{\frac12+\frac1{2k}}
 \beta^{\frac12-\frac1{2k}}.
 }                                                                      \tag{14}
\]

Equivalently,

\[
 \boxed{
 \|K_\eta\|_{2\to2}
 \le
 L_k\,
 \sqrt{B\beta}\,
 \left({B\over\beta}\right)^{1/(2k)}.
 }                                                                      \tag{15}
\]

Given any fixed \(\epsilon>0\), choose fixed \(k\) sufficiently large.  Then

\[
 \boxed{
 \|K_\eta\|_{2\to2}
 \le
 L_\epsilon\,
 \sqrt{B\beta}\,
 \left({B\over\beta}\right)^\epsilon.
 }                                                                      \tag{16}
\]

This is the weighted random-sign scale up to an arbitrarily small fixed
power of the effective weighted support \(B/\beta\).

## 6. Insert the genuine reciprocal-row weights

For (1),

\[
 \beta
 \le
 {1\over n^2}
\]

and, on one exact level,

\[
 B
 =
 {1\over n^2}
 \sum_g{C_g(t)\over N_g}
 =
 {A_t\over n^2}                                                        \tag{17}
\]

in the current spectral notation.

Hence

\[
 \boxed{
 \sqrt{B\beta}
 \le
 { \sqrt{A_t}\over n^2}.
 }                                                                      \tag{18}
\]

Also

\[
 {B\over\beta}
 \le
 A_t\,\max_E N_{g(E)}
\]

under the literal maximum, and in any case it is at most the number of
positive-weight physical rows after normalizing by the smallest occupied
atom.  All model heights are polynomial, so the fixed-\(\epsilon\) factor
is explicit and may be ledgered rather than hidden in a dyadic copy loss.

On a hard level the direct statement is therefore

\[
 \boxed{
 \|K_\eta\|_{2\to2}
 \le
 L_\epsilon\,
 { \sqrt{A_t}\over n^2}
 \left({B\over\beta}\right)^\epsilon.
 }                                                                      \tag{19}
\]

No replacement of \(1/N_g\) by a common row size was used.

## 7. Comparison with the crude dyadic theorem

If \(b_E\asymp b\) on \(U\) rows, then

\[
 B\asymp Ub,\qquad \beta\asymp b.
\]

Equation (14) becomes

\[
 b\,U^{1/2+1/(2k)},
\]

which is exactly the earlier comparable-weight estimate with
\(A=b\).

Thus (13) is a strict extension, not a different normalization.

## 8. Tensor warning remains

The weighted theorem lives on the record-pair matrix whose **vertices** are
individual physical rows and whose **edges** carry the exact secant.

After the spectral tensor-square lift the pair \((E,F)\) becomes one
covariance-state vertex.  As proved in
\`no-go-secant-haar-becomes-gauge-on-covariance-state-space.md\`,
the same factor (3) is then a diagonal state gauge and cannot simply be
counted as a second covariance-cycle saving.

So (13)--(19) solve the original-weight entropy upper, not the final
positive-to-signed state-space bridge.

The unrestricted scalar eighth remains OPEN.
