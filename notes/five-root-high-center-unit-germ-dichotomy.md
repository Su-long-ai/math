# High-center attachment refines to unit-germ rainbow or bounded-degree rank drop

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** deterministic refinement of the high-load branch in the heavy-derivative attachment dichotomy.  Scalar eighth remains OPEN on the full-germ rainbow / rank-drop successors.

The heavy-derivative attachment theorem gives
\[
\text{high auxiliary-center load on one fixed outer pair}
\Longrightarrow
\text{a clean common-boundary shortest-theta book}.
\]

The remaining two-port spectral problem uses only the joint
voltage/character labels.  There is, however, more exact geometry on every
theta arm: the full canonical alternating two-edge unit germ.

C08 already proves that this four-coordinate germ has a generically finite
shape-factorization fibre.  Therefore a polynomial center book cannot be
both high-load and full-germ concentrated away from one explicit
bounded-degree rank-drop hypersurface.

## 1. Fixed outer pair and common boundary

Fix one ordered outer pair
\[
                         (R,S)
\]
in the high-load branch of
\`five-root-heavy-derivative-attachment-dichotomy.md\`.

After pigeonholing one of the at most 16 graph boundary values, retain a
center set
\[
                         \mathcal C
\]
of size / positive load \(L\).

For each
\[
                         e\in\mathcal C,
\]
the two-port construction gives a shortest alternating walk
\[
                         W_e(R,S)
\]
with

* the same ordered graph boundary;
* the same two fixed outer records \(R,S\);
* one full physical center record \(e\);
* alternating nonzero exact edge levels;
* all usual generic denominator and endpoint-disjoint masks.

Any two distinct centers give one clean shortest theta.

## 2. Full canonical unit germ of one arm

On the live all-unity chart, write the two edge shapes as
\[
                         (B_1,L_1),
\qquad
                         (B_2,L_2),
\]
with alternating oriented level parameter
\[
                         (+K,-K).
\]

The canonical two-edge unit germ keeps the first four normalized
coordinates
\[
                         \Gamma(W)
      =(C,E,Z,Y).                                           \tag{1}
\]

C08's finite-factorization theorem proves that the rational map
\[
 \Psi_K:
 (B_1,L_1,B_2,L_2)
 \longmapsto
 (C,E,Z,Y)                                                  \tag{2}
\]
has nonzero Jacobian on the live chart.

At the exact witness
\[
                         (1,1,2,1)
\]
one has
\[
                         \det D\Psi_K
 =
 -{4419345\over128}K^{10}\ne0.                             \tag{3}
\]

Hence the critical locus
\[
                         \mathcal X_{\rm rank}
     =\{\det D\Psi_K=0\}                                   \tag{4}
\]
is a proper bounded-degree hypersurface.

## 3. One prescribed full germ has only subpower physical arms off rank drop

Away from (4), a prescribed value
\[
                         \Gamma_0=(C_0,E_0,Z_0,Y_0)
\]
has only
\[
                         O_P(1)
\]
ordered two-edge shape factorizations.

Restoring the fixed nonzero exact-level physical edge provenance costs only
the standard divisor factor.  Therefore
\[
 \boxed{
 \#\{e\in\mathcal C:
       \Gamma(W_e)=\Gamma_0,\ 
       W_e\notin\mathcal X_{\rm rank}\}
 \le M^{o(1)}.
 }                                                            \tag{5}
\]

The fixed outer pair and boundary only delete candidates, so they do not
weaken (5).

## 4. High center load gives a full-germ rainbow unless rank drop carries mass

Split
\[
                         \mathcal C
  =
                         \mathcal C_{\rm gen}
  \sqcup
                         \mathcal C_{\rm rank}.
\]

If
\[
                         |\mathcal C_{\rm rank}|
 \ge
                         {1\over2}|\mathcal C|,
\]
then a positive fraction of the high center load is carried by the
bounded-degree rank-drop hypersurface (4).  This is the explicit algebraic
exceptional branch.

Otherwise
\[
                         |\mathcal C_{\rm gen}|
 \ge
                         {1\over2}|\mathcal C|.
\]
By (5),
\[
 \boxed{
 \#\{\Gamma(W_e):e\in\mathcal C_{\rm gen}\}
 \ge
 L\,M^{-o(1)}.
 }                                                            \tag{6}
\]

Thus the generic high-load book is nearly rainbow in the **full** canonical
unit germ, not merely in the two spectral coordinates \((H,\nu)\).

## 5. Weighted version

Let the retained center arms have nonnegative weights
\[
                         w_e.
\]
Put
\[
                         A=\sum_{e\in\mathcal C}w_e.
\]

On one dyadic center-weight block,
\[
                         w_e\asymp\beta.
\]

Equation (5) gives the full-germ cell cap
\[
 \boxed{
 \mu_\Gamma(\Gamma_0)
 :=
 \sum_{e:\Gamma(W_e)=\Gamma_0}w_e
 \le
 M^{o(1)}\beta
 }
\tag{7}
\]
off the rank-drop branch.

Hence
\[
 \boxed{
 \|\mu_\Gamma\|_2^2
 \le
 M^{o(1)}\beta A.
 }
\tag{8}
\]

Equivalently, if the generic center book has \(L\) comparable-weight arms,
its full-germ collision probability is
\[
                         L^{-1}M^{o(1)}.                    \tag{9}
\]

This is a true geometric dispersion statement; no new Fourier projector is
being counted as a saving.

## 6. Why this is stronger than the existing one-port spectral gain

The one-port \(S_4\) theorem already saves a fixed power
\[
                         A_t/B_t
\]
after averaging the physical \((\xi,\chi)\) spectrum.

The remaining obstruction is diagonal correlation of the two ports at the
same \((\xi,\chi)\).  Another application of the same projector cannot
supply an independent power.

The full unit germ contains two additional normalized coefficient
coordinates beyond the visible joint voltage/character pair.

Therefore (6)--(9) identify the correct extra source of independence on
the generic high-center branch:

\[
\boxed{
\text{full two-edge coefficient germ, not a second copy of the same
shared character projector}.
}
\tag{10}
\]

## 7. Updated high-load routing

Combining the q-side supplier and the center-attachment theorem:

\[
\boxed{
\begin{array}{c}
\text{generic p-score-unit heavy derivative}\\
\Downarrow\\
\text{low center load}
\quad\text{or}\quad
\text{high center load}\\
\Downarrow\hspace{24mm}\Downarrow\\
\text{five-root paid}
\quad
\left[
\begin{array}{c}
\text{full-unit-germ rainbow}\\
\text{or}\\
\text{bounded-degree rank drop}
\end{array}
\right].
\end{array}
}
\tag{11}
\]

So the high-load residual is no longer just “same-frequency two-port
correlation”.

It has a concrete arithmetic-geometric dichotomy.

## 8. Exact successors

### Generic full-germ rainbow

Use the broad values of
\[
                         (C,E,Z,Y)
\]
as a genuine coefficient-state Hilbert coordinate in the two-port
factorization, or prove that broad full germs force a paid return-code /
full-correspondence rainbow carrier.

Do **not** Fourier-transform these four coordinates independently unless a
physical group law supplies the corresponding projector.

### Rank-drop branch

Pull the explicit Jacobian
\[
                         \det D\Psi_K
\]
back to the genuine B03/A05 two-edge turn-code component.

Prove the pullback is nonzero, or classify the bounded-degree physical
components on which it vanishes identically.

This is now the only algebraic concentration alternative created by
high auxiliary-center load.
