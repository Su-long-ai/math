# C01 checkpoint — the generic m=5 two-edge rank-drop locus can be pre-deleted by the existing B03/C06 hypersurface-avoidance mechanism

**Status: PROVED integration of the C02 shortest-path rank condition with the hard-theta avoidance code. Scalar eighth remains OPEN at global m=5 state synthesis, not at the local rank-drop branch.**

C02 proves that a clean fixed-boundary length-two block is generically finite under the physical state
\[
(V_1,\Theta_{\rm B09},V_2).
\]
After pushing through the irreducible finite shortest-path decoder, the failure of generic rank is represented by one fixed nonzero bounded-degree code polynomial
\[
\Delta_{\rm joint}(X,D,Q).
\]

C06 proves anchor-augmented B03 hypersurface avoidance: any pre-supplied menu of at most
\[
n^{\gamma-\varepsilon}
\]
nonzero bounded-degree polynomials in
\[
(X_2,D_1,Q_1,D_2,Q_2)
\]
may be excluded while retaining the full \(n^{1+3\gamma-o(1)}\) root-private three-edge path exponent.

The C02 rank-drop polynomial is exactly of this permitted type: regard
\[
F(X_2,D_1,Q_1,D_2,Q_2)
=
\Delta_{\rm joint}(X_2,D_1,Q_1),
\]
independent of the unused second-turn coordinates.

Since \(\Delta_{\rm joint}\) is a fixed nonzero polynomial, it may be placed in the avoidance menu before the common-boundary theta / return extraction.

For a six-edge m=5 return word split into three two-edge blocks, only finitely many cyclic block positions occur, so the finite menu
\[
\{\Delta_{\rm joint}^{(0)},\Delta_{\rm joint}^{(1)},\Delta_{\rm joint}^{(2)}\}
\]
is still far below the allowed menu size.

Therefore the hard-level path family may be assumed, at subpower cost, to satisfy
\[
\boxed{
\Delta_{\rm joint}(B_i)\ne0
\quad
\text{for every designated two-edge block }B_i.
}
\]

Consequently C02's two-edge closing theorem and the three-block Loomis--Whitney theorem apply on the retained generic m=5 carrier without leaving a separate polynomial-mass rank-drop branch.

The only remaining m=5 obstruction is global synthesis across the structurally different \(V_2\) return values / total states.

---

## 1. C02 supplies one fixed nonzero code polynomial

On a fixed-boundary two-edge block, C02 uses the actual B03 shortest-path variables:
- one internal graph anchor \(X\);
- the exact turn/code variables \((D,Q)\);
- the fixed signed edge levels and common boundary.

The finite decoder has constant algebraic degree.

The Jacobian rank condition for
\[
(V_1,\Theta_{\rm B09},V_2)
\]
pushes through the decoder norm/resultant to a single polynomial
\[
\boxed{
\Delta_{\rm joint}(X,D,Q)
}
\tag{1}
\]
of bounded degree depending only on the fixed cubic/role convention.

C02 supplies an exact live witness with nonzero Jacobian, hence
\[
\boxed{
\Delta_{\rm joint}\not\equiv0.
}
\tag{2}
\]

This is essential: the condition is a pre-supplied algebraic hypersurface, not an adaptive level of \(V_2\).

---

## 2. Embed the rank condition in the C06 five-coordinate avoidance code

C06's permitted augmented code is
\[
(X_2,D_1,Q_1,D_2,Q_2).
\]

Define
\[
F(X_2,D_1,Q_1,D_2,Q_2)
=
\Delta_{\rm joint}(X_2,D_1,Q_1).
\tag{3}
\]

Because of (2), \(F\) is a nonzero bounded-degree polynomial.

It is therefore a valid member of the C06 avoidance menu.

The fact that \(F\) ignores \(D_2,Q_2\) causes no problem: C06 only requires the polynomial to be nonzero, not to depend essentially on every coordinate.

---

## 3. Exceptional anchor slices cost only a constant number of graph vertices

C06's anchor-augmented theorem expands a nonzero polynomial in the turn variables and proves that only \(O(1)\) middle-anchor values can make the entire sliced polynomial vanish identically.

Applied to (3), only \(O_P(1)\) anchors can have
\[
\Delta_{\rm joint}(X_2,\cdot,\cdot)\equiv0.
\]

Deleting those graph vertices removes at most
\[
O_P(n)
\]
edges, negligible against the hard-level superlinear graph
\[
n^{1+\gamma-o(1)}.
\]

On every remaining anchor slice, the sliced rank-drop polynomial is genuinely nonzero and B03 sequential avoidance applies.

---

## 4. Finite cyclic block menu

A clean six-edge return word is cut cyclically as
\[
B_0B_1B_2,
\]
with each \(B_i\) a consecutive two-edge block.

For the three-block Schur/Loomis--Whitney theorem, we need every block used as a closing block to lie on
\[
\Delta_{\rm joint}\ne0.
\]

The three cyclic placements correspond to at most three fixed pullbacks
\[
F_0,F_1,F_2
\]
of the same bounded-degree rank-drop condition to the augmented path code.

Thus the avoidance menu has size
\[
S\le3.
\]

For every fixed hard-level exponent \(\gamma>0\) and any fixed
\[
0<\varepsilon<\gamma,
\]
one has
\[
3\ll n^{\gamma-\varepsilon}.
\]

Hence C06 avoids all three conditions simultaneously with no exponent loss.

---

## 5. Compatibility with common-boundary extraction

The avoidance is performed **before** the final theta/return selection.

Therefore no postselection on an adaptive \(V_2\)-value is being made.

After avoidance, the retained path family still has the same polynomial root-private exponent and every subsequent common-boundary/theta thinning only removes paths.

Hence every retained m=5 return word may be assumed to satisfy
\[
\boxed{
\Delta_{\rm joint}(B_0)
\Delta_{\rm joint}(B_1)
\Delta_{\rm joint}(B_2)
\ne0.
}
\tag{4}
\]

This puts the entire retained six-edge carrier inside the generic support of C02's two-edge closing theorem.

---

## 6. Consequence for the m=5 frontier

The earlier split
\[
\text{generic block relation}
\quad\text{vs}\quad
\Delta_{\rm joint}=0
\]
is no longer a terminal dichotomy on the hard theta.

The fixed rank-drop hypersurface is legally removable using already-proved B03/C06 machinery.

Thus, after subpower refinement,
\[
\boxed{
\text{all designated two-edge blocks are generic.}
}
\]

C01's three-block weighted Loomis--Whitney theorem therefore applies uniformly on the retained m=5 carrier.

The sole remaining problem is now:

\[
\boxed{
\text{global synthesis across the exact physical total states }
T=(V_1,\Theta_{\rm B09},V_2),
}
\]
without inventing a \(V_2\)-Fourier projector.

No local algebraic exceptional branch remains at the shortest-block level.

---

## 7. Scope

This checkpoint does not claim:
- that \(V_2\) is an existing spectral coordinate;
- that different total states are Hilbert-orthogonal;
- that the scalar trace already contains equality of \(T\).

It proves only that any future m=5 aggregation argument may use the generic two-edge block closing theorem everywhere on the retained hard theta.

So no further work should be spent classifying \(\Delta_{\rm joint}=0\) unless a later operation reintroduces paths outside the pre-deleted carrier.

No global STATUS.md or HANDOFF.md edit is made.
