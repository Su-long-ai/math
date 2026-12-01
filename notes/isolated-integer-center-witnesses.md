# Nonzero defects supported at a single macro center

The averaged sharp sixth/eighth estimates fix the actual index set before varying the physical center. The following genuine pointwise constructions show why that quantifier cannot simply be reversed or replaced by continuity: individual nonzero-defect collisions may be supported at exactly one macro integer center even at the critical scale. They are not a counterexample to any uniform \(n^4\) or \(n^5\) aggregate bound.

## Zero ordinary defect, nonzero square defect

For integer \(t\ge 3\), take the index octuple
\[
(t+2,2t,4t,7t)\ ;\ (0,3t+2,5t,6t).
\]
The positive and negative indices are all distinct, and the signed moments are
\[
(H_1,K,L)=(0,-8t,48t^3-48t^2-24t).
\]
At pitch one, equality of the translated cubes is \(3CK+L=0\). Thus this octuple is a genuine collision only at \(C=2t^2-2t-1>0\). Its index width is \(7t\). It may lie in any larger actual index set of size \(n\asymp t\) inside this span.

## Nonzero ordinary defect

The identity
\[
(t^2-r^2+rt)^3+(t^2-r^2-rt)^3=2(t^6-r^6)
\]
supplies one four-root block with positive roots \(3(t^2-9^2\pm9t)\), negative roots \(3(t^2-23^2\pm23t)\), and a second with positive roots \(4(s^2-11^2\pm11s)\), negative roots \(4(s^2-20^2\pm20s)\). Both have the same nonzero scalar defect, for every choice of \(t,s\), since
\[
27(23^6-9^6)=64(20^6-11^6).
\]
Their ordinary defects are \(2688\) and \(2232\), respectively. Reverse the second orientation and join the blocks. The resulting pure-cube equality has four roots per side and whole ordinary defect \(H_1=456\).

For each large \(t\), let \(s\) lie in 17 consecutive integers starting at \(\lfloor(\sqrt 3/2)t\rfloor\). Every possible cross-block coincidence forbids only one \(s\), by strict monotonicity of each of the four second-block entries on that range, so at least one \(s\) has no cross-block coincidence. Within each block the four roots also become distinct for large parameter. All eight physical roots equal \(3t^2+O(t)\); take \(C_t=\lfloor 3t^2-A t\rfloor\) for a sufficiently large fixed \(A\) and subtract \(C_t\) from the roots to get actual distinct indices in \([0,O(t)]\). Pad to \(n\asymp t\) if desired.

For this fixed index octuple, the collision as a function of center is the quadratic \(3H_1 C^2+3KC+L=0\). Its known root is \(C_t\asymp t^2\), and its second root, if counted algebraically, has absolute value \(|L/(3H_1 C_t)|=O(t)\), since the indices have width \(O(t)\) and \(H_1=456\). Hence the displayed true tuple occurs at exactly one center in any fixed macro range of order \(t^2\). Merely shifting the zero point of the indices changes this fixed index set, and such shifts cannot average this tuple out on its physical root set.

One may also put a growing number of distinct collisions at the same center when \(t\ll H\ll t^{4/3}\). Let the two block parameters range over matched intervals of length \(\asymp H/t\); physical variation is \(O(H)\), while the level on each block remains exactly constant. For each first block at most 16 second parameters are forbidden by cross coincidences. The union of all block roots has \(O(H/t)\) elements, and the combined blocks produce \(\gg(H/t)^2\) distinct all-disjoint nonzero-\(H_1\) collisions at the chosen center. Their possible second center is \(O(H^3/t^2)=o(t^2)\). This still falls very far short of obstructing a uniform aggregate energy bound.
