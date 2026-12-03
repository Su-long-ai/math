# High-center theta: five-jet rainbow or codimension-two exact rank drop

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved refinement of the high-center heavy-derivative branch using the current exact two-edge jet theorem.  The old single Jacobian hypersurface is no longer the correct exceptional set.  Scalar eighth remains OPEN on the five-jet rainbow / codimension-two critical successors.

The previous checkpoint
\`five-root-high-center-unit-germ-dichotomy.md\` used the first four
canonical unit-germ coordinates and concluded

\[
\text{high center load}
\Longrightarrow
\text{four-germ rainbow}
\quad\text{or}\quad
\text{one bounded-degree Jacobian hypersurface}.
\]

Main has since proved the stronger exact-jet statement
\`checkpoints/c02-c14-removes-codimension-one-two-edge-critical-locus.md\`:

> after adjoining the exact coefficient \(c_{14}\), the two live
> four-by-four minors \(J_{11}\) and \(J_{14}\) have no common
> codimension-one component for any fixed cubic.

Thus the generic high-center carrier is rainbow in a **five-coordinate**
exact jet, and any failure is trapped in codimension at least two.

## 1. Five-coordinate exact jet

For one alternating shortest two-edge arm use the live shape variables
\[
                         (B_1,L_1,B_2,L_2),
\]
with fixed nonzero exact level parameter \(K\).

Retain the exact Laurent coefficients
\[
 \boxed{
 \mathfrak J(W)
 =
 (c_2,c_5,c_8,c_{11},c_{14}).
 }
\tag{1}
\]

The first four coordinates define the old Jacobian minor
\[
 J_{11}
 =
 \det{\partial(c_2,c_5,c_8,c_{11})
        \over
        \partial(B_1,L_1,B_2,L_2)}.
\tag{2}
\]

Using \(c_{14}\) in place of \(c_{11}\), define
\[
 J_{14}
 =
 \det{\partial(c_2,c_5,c_8,c_{14})
        \over
        \partial(B_1,L_1,B_2,L_2)}.
\tag{3}
\]

## 2. No live codimension-one common critical component

On the live chart, after removing the already-paid denominator factors,
main proves
\[
 J_{11}
 =
 {\rm unit}\cdot F(B_1,L_1,B_2,L_2),
\]
where
\[
                         F
\]
is irreducible of degree 16.

It also gives a live rational point
\[
                         B_1=B_2=-3/2,
\qquad
                         L_1=L_2=1
\]
for which
\[
                         F=0
\]
but
\[
                         J_{14}\ne0.
\]

Therefore \(F\) cannot divide \(J_{14}\), and
\[
 \boxed{
 \operatorname{codim}
 \{J_{11}=J_{14}=0\}
 \ge2
 }
\tag{4}
\]
on the live four-dimensional shape space.

This is uniform in the fixed cubic depression parameter and in every
nonzero exact level.

## 3. Finite fibre off the codimension-two critical set

Let
\[
                         \mathcal X_{\rm crit}
 =
 \{J_{11}=J_{14}=0\}.
\tag{5}
\]

If a point lies outside \(\mathcal X_{\rm crit}\), then at least one of the
two four-coordinate projections
\[
 (c_2,c_5,c_8,c_{11})
\quad\text{or}\quad
 (c_2,c_5,c_8,c_{14})
\]
has full rank four.

Hence the five-coordinate map
\[
 (B_1,L_1,B_2,L_2)
 \mapsto
 \mathfrak J(W)
\]
is locally finite-to-one there.  Because all degrees are bounded for the
fixed cubic,
\[
 \boxed{
 \text{one prescribed five-jet value}
 \Longrightarrow
 O_P(1)
 \text{ ordered shape pairs}
 }
\tag{6}
\]
away from \(\mathcal X_{\rm crit}\).

Restoring the fixed exact-level physical provenance gives
\[
 \boxed{
 \text{one prescribed five-jet}
 \Longrightarrow
 M^{o(1)}
 \text{ physical shortest-theta arms}
 }
\tag{7}
\]
off the critical set.

## 4. Apply to the high-center book

Use the high-center branch of
\`five-root-heavy-derivative-attachment-dichotomy.md\`.

Fix

* one ordered outer pair \((R,S)\);
* one common graph boundary;
* the resulting center-arm family
  \[
                           \mathcal C.
  \]

Split
\[
 \mathcal C
 =
 \mathcal C_{\rm reg}
 \sqcup
 \mathcal C_{\rm crit}
\]
according to whether the arm shape lies in (5).

### Critical concentration

If
\[
 |\mathcal C_{\rm crit}|
 \ge
 {1\over2}|\mathcal C|,
\]
then a positive fraction of the center load lies on the explicit
codimension-at-least-two algebraic set
\[
                         J_{11}=J_{14}=0.
\tag{8}
\]

### Regular branch

Otherwise
\[
 |\mathcal C_{\rm reg}|
 \ge
 {1\over2}|\mathcal C|.
\]

By (7), each fixed five-jet value occurs only \(M^{o(1)}\) times, so
\[
 \boxed{
 \#\{\mathfrak J(W_e):e\in\mathcal C_{\rm reg}\}
 \ge
 |\mathcal C|M^{-o(1)}.
 }
\tag{9}
\]

Thus the generic high-center theta book is nearly rainbow in the **full
five-coordinate exact jet**.

## 5. Weighted form

On one dyadic center-weight block let
\[
                         w_e\asymp\beta,
\qquad
                         A=\sum_e w_e.
\]

Define the five-jet measure
\[
 \mu_{\mathfrak J}(j)
 =
 \sum_{e:\mathfrak J(W_e)=j}w_e.
\]

On the regular branch, (7) gives
\[
 \boxed{
 \|\mu_{\mathfrak J}\|_\infty
 \le
 M^{o(1)}\beta.
 }
\tag{10}
\]

Therefore
\[
 \boxed{
 \|\mu_{\mathfrak J}\|_2^2
 \le
 M^{o(1)}\beta A.
 }
\tag{11}
\]

For \(L\) comparable-weight arms, the five-jet collision probability is
\[
                         L^{-1}M^{o(1)}.
\tag{12}
\]

## 6. Why this is stronger than the four-germ dichotomy

The old four-coordinate Jacobian zero set
\[
                         J_{11}=0
\]
is a genuine hypersurface and can support large physical families.

It is **not** a valid terminal exceptional branch anymore.

Main's \(c_{14}\) theorem shows that the full exact-germ map can remain
rank-deficient there only after imposing a second independent algebraic
condition.

Hence future work must not route every \(J_{11}=0\) arm to an exceptional
ledger.  Only
\[
                         J_{11}=J_{14}=0
\]
is still exceptional for the five-jet map.

## 7. Interface with B03/C06 algebraic avoidance

C06 proves that on the root-private path carrier a bounded-degree
polynomial condition in the augmented turn code
\[
                         (X_2,D_1,Q_1,D_2,Q_2)
\]
may be avoided uniformly over varying middle anchors, unless its pullback
is identically zero on the physical code variety.

Therefore, if the two minors
\[
                         J_{11},J_{14}
\]
are expressed as nonzero bounded-degree functions of the actual augmented
turn code on the shortest-theta component, the critical branch (8) becomes
a **two-condition avoidance problem**, not a generic high-multiplicity
carrier.

What is not yet proved is the needed nonidentity of both pullbacks on the
specific hard theta component.  This must not be inferred merely from
nonidentity on ambient shape space.

## 8. Exact next tasks

There are now only two local high-center successors.

### A. Five-jet rainbow branch

Exploit the broad exact coefficient values
\[
                         (c_2,c_5,c_8,c_{11},c_{14})
\]
inside the two-port center-state factorization.

These are genuine physical coefficient data and must not be converted into
five fictitious independent Fourier projectors.

A valid use is as a Hilbert/direct-sum coordinate or as input to a
finite-correspondence / return-code theorem.

### B. Codimension-two branch

Pull
\[
                         J_{11},J_{14}
\]
back to the genuine shortest-theta turn-code component and prove that their
common zero set is not an identity component.

Alternatively add \(c_{17}\) and prove a third independent minor, reducing
the critical locus to codimension at least three.

## 9. Updated high-center routing

The supplier-side routing is now
\[
\boxed{
\begin{array}{c}
\text{generic p-score-unit heavy derivative}\\
\Downarrow\\
\text{low auxiliary-center load}
\quad\text{or}\quad
\text{high auxiliary-center load}\\
\Downarrow\hspace{25mm}\Downarrow\\
\text{q-side five-root paid}
\quad
\left[
\begin{array}{c}
\text{five-jet rainbow}\\
\text{or}\\
\operatorname{codim}\ge2
\text{ exact rank drop}
\end{array}
\right].
\end{array}
}
\tag{13}
\]

This replaces the older “one Jacobian hypersurface” exceptional branch.
