# Dimension-free Hilbert-valued row contraction from true secant Haar

Date: 2026-12-04.  This strengthens
\`support-secant-squareclass-haar-entropy-transfer.md\`
in the form needed by signed/operator work.

It uses the same genuine row pairs, the same exact rational secant, and three fixed distinct labels from the unconditional projector tuple.  No row weight or outer coordinate is discarded: arbitrary coefficients can be placed inside the Hilbert vectors below.

Let

\[
  P_\Lambda(X)=\prod_{i=1}^3(X+\lambda_i),
  \qquad
  \Xi(s)=[P_\Lambda(s)]\in\mathbb Q^\times/\mathbb Q^{\times2}.
\]

Delete the three exact slopes \(s=-\lambda_i\).  By the exact affine-line receiver they cost only \(L n^4\) physical ordered pairs globally across all exact levels, so they are below the fifth scale.

## 1. Fixed source row + fixed squareclass has subpower physical target fibre

Fix one true source row \(E\) at exact nonzero level \(t\), and one realized squareclass \(\Delta\).

The uniform rational two-torsion argument in
\`support-secant-squareclass-haar-entropy-transfer.md\`
gives only \(L=M^{o(1)}\) polynomial-height exact rational slopes \(s\) with

\[
                         \Xi(s)=\Delta.                                 \tag{1}
\]

For each such exact \(s\), every physical target \(F\) lies on the one nonvertical exact moment line

\[
 \rho(F)=s\,d(F)+\bigl(\rho(E)-s\,d(E)\bigr),
\]

which has only \(L\) true private rows by the exact secant receiver.  Hence, after enlarging \(L\),

\[
 \boxed{
   \#\{F:t(F)=t(E),\ \Xi(s(E,F))=\Delta\}\le L .
 }                                                                      \tag{2}
\]

This is much stronger than the global class capacity \(L U_t\): it is a rooted codegree bound.

## 2. Exact Hilbert-valued Haar orthogonality

Let \(\mathsf H\) be an arbitrary Hilbert space.  On any genuine marked pair family \(G\), attach vectors

\[
                           v(E,F)\in\mathsf H
\]

with no dimensional restriction.  Original reciprocal-row weights, outer records, full-frequency coordinates, B09/carry phases, and deterministic masks may all be included in these vectors.

Let \(\chi\) be one random rational quadratic Haar character and define the signed row vector

\[
 S_\chi(E)
   =
   \sum_{F:(E,F)\in G}
     \chi(P_\Lambda(s(E,F)))\,v(E,F).                                   \tag{3}
\]

Rational-Haar orthogonality gives, exactly,

\[
 \mathbb E_\chi\|S_\chi(E)\|_{\mathsf H}^2
 =
 \sum_\Delta
 \left\|
    \sum_{\substack{F:(E,F)\in G\\\Xi(s(E,F))=\Delta}}
      v(E,F)
 \right\|_{\mathsf H}^2.                                                \tag{4}
\]

By Hilbert-space Cauchy inside each class and the rooted fibre (2),

\[
 \boxed{
 \mathbb E_\chi\|S_\chi(E)\|_{\mathsf H}^2
 \le
 L\sum_{F:(E,F)\in G}\|v(E,F)\|_{\mathsf H}^2.
 }                                                                      \tag{5}
\]

Summing the actual source rows and levels,

\[
 \boxed{
 \mathbb E_\chi
   \sum_E\|S_\chi(E)\|_{\mathsf H}^2
 \le
 L\sum_{(E,F)\in G}\|v(E,F)\|_{\mathsf H}^2.
 }                                                                      \tag{6}
\]

There is **no factor \(\dim\mathsf H\)** and no roster-size factor.

The same single rational Haar character is used in every row and every exact level.

## 3. Column form and arbitrary static gauges

The secant is symmetric under exchanging \(E,F\), so the same proof gives the column version

\[
 \mathbb E_\chi
   \sum_F
    \left\|
      \sum_E
        \chi(P_\Lambda(s(E,F)))v(E,F)
    \right\|_{\mathsf H}^2
 \le
 L\sum_{E,F}\|v(E,F)\|_{\mathsf H}^2.                                   \tag{7}
\]

Any static source/target unitary gauge can be absorbed into \(v(E,F)\).  Thus (5)--(7) survive arbitrary original row phases, full-frequency Hilbert coordinates, and deterministic outer-record decorations.  The estimate is a true code-fibre contraction, not cancellation obtained by first setting all coefficients equal.

## 4. Scalar consequence at a hard row

For scalar unit coefficients and a source row of marked degree \(D_E\),

\[
        \mathbb E_\chi |S_\chi(E)|^2\le L D_E.                          \tag{8}
\]

The unsigned row sum is \(D_E\).  Hence a row with
\(D_E\ge n^\eta\) has RMS relative rational-Haar correlation at most

\[
                         L D_E^{-1/2}.                                  \tag{9}
\]

This is the local version of the global \(n^{-(1+\delta)/2+o(1)}\) correlation bound from the preceding note.

## 5. Interface with the spectral signed branch

The parallel spectral branch has proved that its CP35 lower amplification is fully Hilbert-valued and does not lose dimension when genuine full-frequency / outer coordinates are retained.

Equations (5)--(7) show that the **upper** for the present secant rational-Haar observable is equally Hilbert-valued.  Therefore frequency dimension, outer records, projection order, and reciprocal-row weights are no longer an obstruction to comparing the two frameworks.

The remaining obstruction is structural and exact:

- CP35 currently transports a native B09 multiplicative character;
- (3) uses an independent rational-prime Haar character of the exact secant;
- no theorem yet identifies or intertwines these characters on the same physical atom.

One must not insert the rational Haar character independently into the positive CP35 source and call (6) a contradiction; that would create a new sign not supplied by the original lower.

Thus the live bridge is now an **intertwining / same-atom character-transfer theorem**, not an entropy or Hilbert-normalization theorem.

Main scalar eighth remains OPEN.
