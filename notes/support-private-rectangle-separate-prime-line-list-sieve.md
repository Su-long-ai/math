# Recovering exact affine prediction menus from separate prime banks on one true three-root prefix

**Conditional original-code bound.** A [private true rectangle](support-private-rectangle-affine-moment-completion.md) can be completed at subpower cost per three exposed roots if its genuine ordinary defect \(h\), quadratic defect \(q\), and opposite balanced split \(a'\) have paid exact affine menus as functions of the unread true fourth root \(z\). It is enough to supply a short **modular line menu** for each of these three observables at many primes; all three prime banks may be disjoint, as long as they apply to the **same retained actual rectangles and the same three exposed roots**. The proof recovers exact rational affine menus rather than identifying a modular lift with an integer value. The original positive reduction has not supplied the modular line menus or their required repeated agreement.

## 1. A separate line-list larger sieve

Fix a finite set \(T\subset [-H,H]^2\cap\mathbb Z^2\) of distinct points, \(H\ge2\). The two allowed types, used consistently throughout an application, are all graphs \(y=u x+v\), or only such graphs with \(u\ne0\). Vertical graphs are disallowed in both versions. For a fixed bank of distinct primes, let \(W=\sum_p\log p\). At each prime give a menu of at most \(B\ge1\) allowed affine graphs over \(\mathbb F_p\). Suppose each point of \(T\) belongs to the supplied union at primes of total log-weight at least \(\rho W\), \(0<\rho\le1\). If
\[
 W\ge 2 B^2\rho^{-3}\log(8H^2),
\]
then \(T\) is covered over \(\mathbb Q\) by \(O(B^2\rho^{-3}\log(2H))\) allowed affine graphs. The coefficients can be taken of height \(O(H^2)\). No injectivity of the projected points modulo a prime is needed.

Indeed the hypothesis is hereditary under deleting points. For any nonempty subset with \(K\) points, assign each point that hits a menu at \(p\) to one such graph and let \(N_{p,j}\) be the resulting bin populations. Fill up to \(B\) with empty bins; weighted Hölder gives
\[
 \sum_{p,j}(\log p)N_{p,j}^3
 \ \ge\ \rho^3 W K^3/B^2.
\]
This counts ordered triples in the **same assigned bin**. A triple with a repeated point contributes at most \(W\), costing at most \(3WK^2\) in all. For a triple of distinct points not on an allowed rational graph, every contributing prime divides an explicit nonzero integer of size at most \(8H^2\):

* If they are noncollinear, take the determinant of their augmented two-coordinate vectors.
* If their common rational line is vertical, at least two ordinates differ. A single graph over \(\mathbb F_p\) assigns a unique ordinate at their common abscissa, so that difference is divisible by \(p\).
* If horizontal but the slope has been required nonzero, take the difference of any two distinct abscissae; a nonzero modular slope with equal ordinates forces it to vanish modulo \(p\).

The weighted cost of each bad triple is thus at most \(\log(8H^2)\), not \(W\). Let \(L\) be the largest number of these \(K\) points on one allowed rational graph. A good distinct triple may be charged to its first two points and one of at most \(L\) choices for the last point, then to \(W\), giving total at most \(WK^2L\). Comparing with Hölder, the assumed weight threshold yields \(K\le 2B^2\rho^{-3}(3+L)\). Singletons lie on allowed graphs, so \(3+L\le4L\). Thus one can greedily remove at least a \( \rho^3/(8B^2)\) fraction of the remaining points on an actual graph at every step; at most \(O(B^2\rho^{-3}\log(2H))\) steps cover all \(O(H^2)\) points. A nonsingleton line is given by two distinct rational points with different first coordinates, and for a singleton choose slope 1, giving the claimed height control.

This is a three-point determinant extension of the log-divisor calculation in [Gallagher, *A larger sieve*, Theorem 1](https://matwbn.icm.edu.pl/ksiazki/aa/aa18/aa1819.pdf#page=1), not an application of its integer residue-class statement directly to affine graphs. The [previous five-root list recovery](support-adaptive-five-root-modular-prediction-terminal.md) used exact point labels and the second moment. Here one true coordinate is deliberately still unread, varying along an unknown affine relation.

**Optional common physical anchor.** If every modular graph passes through the reduction of one known polynomial-height rational point \((z_0,y_0)\), omit denominator primes from the bank. Aside from \(z=z_0\), each true point defines slope \((y-y_0)/(z-z_0)\). A prime where its normed denominator vanishes can be ignored for that point at cost \(O(\log H_*)\), with \(H_*\) any polynomial height bound including the anchor. The earlier exact-label second-moment sieve applied to these slope labels then gives \(O(B/\rho^2)\) exact lines as soon as \(W\gg B\rho^{-2}\log H_*\). In the nonzero-slope version a point of true slope zero cannot qualify after these deletions. If \(z=z_0\) and \(y\ne y_0\), all agreements are prime divisors of their nonzero numerator difference and cannot meet this weight threshold; add one line for the reference point itself if present. A different anchor for each prime is *not* this special case and need not be assumed for the three-point statement.

## 2. Three independent applications on the same actual prefix

Fix the actual three roots called \(x_1,x_2,x_3\) in the rectangle completion note. On any selected physical family of true private completions, form three sets of distinct integer projections:
\[
 T_h=\{(z,h)\},\qquad T_q=\{(z,q)\},\qquad T_a=\{(z,a')\}.
\]
These are always of polynomial height. For each observable individually, its fixed-for-this-prefix prime bank and modular line menus must apply to every selected actual completion with total log-agreement \(\rho_\bullet W_\bullet\). They can depend on the three known roots and the observable. Apply §1 to each projection, choosing the nonzero-slope version for \(T_a\) only. The resulting three lists are legitimate **exact** affine predictions of polynomial height from this one left prefix. Taking their product costs
\[
 O\!\left((\log(2M))^3
    \prod_{\bullet\in\{h,q,a\}}\left(B_\bullet^2\rho_\bullet^{-3}\right)\right)
\]
menus. The arithmetic completion note applies to each of those menus on the same witness stream: the third cubic score difference is the original exact zero, no modular substitute; each code is reconstructed from the ordered complete witnesses, no independent \(t\)-summation. The total selected code count is therefore
\[
 \ll M^\epsilon n^3
 \prod_{\bullet\in\{h,q,a\}}\left(B_\bullet^2\rho_\bullet^{-3}\right),
\]
with the fixed logarithms absorbed in \(M^\epsilon\). Subpower menu/reliability cost meets the original \(nU^2\) short-rectangle budget for all hard dyads. One may also use one joint bank of graph-valued affine predictions in four coordinates, with the same determinant proof using a nonzero two-coordinate minor; the three separate applications do not require such simultaneous prime support.

These are per-record agreements on a common retained family, not three marginal mean agreements on potentially disjoint physical data. If a single average over the original measure is used to produce each success set, they must be checked for an actual intersection before applying this bound. Choosing a prime or slope separately *after* reading the unread \(z\) is not a bank or a line menu of this theorem. In particular the primes dividing one literal original \(t\) do not automatically have the required log length (their log sum is at most \(\log|t|\)).

[Regression](../experiments/check_support_private_rectangle_line_list_sieve.js) tests actual pair projections, independent banks, the repeated-point ledger and the noncollinear, vertical and forbidden-horizontal determinant charges. A true twelve-positive-root rectangle with unequal lower moments is also kept as a physical control. The separate projected test catalogue is a finite regression of the sieve, not a claim that it arises as a thick original witness family. The unrestricted eighth moment is still open.
