# A single inert prime does not itself supply any of the private-rectangle line menus

**Finite-field obstruction, not an integer counterexample.** In the original twelve-slot *local algebra* of a private rectangle, keep the same marked prime with \(t=0\pmod p\), the same three exposed left *witness* roots, and signed raw/score privacy on all twelve slots. Even under all these conditions a good inert prime allows \(\gg p^4\) different literal four-label vectors \((z,h_{\rm ord},q_{\rm ord},a')\), and \(\gg p^3\) extensions for each permissible \(z\). Here \(z\) is the fourth left witness root, \(h_{\rm ord},q_{\rm ord}\) are the true two lower-moment defects and \(a'\) is the true opposite balanced split, all as in [the arithmetic completion gate](support-private-rectangle-affine-moment-completion.md). A short modular line menu for any one of these observables therefore does not follow just from the one-prime polynomial identities, score routing and distinctness flags. The ambient *integer* hereditary/hollow condition and the selected original weights are not imposed by this finite-field model. In particular this does not disprove a genuine bank supplier on the original retained integer records.

## 1. The full actual witness label coordinates over the residue field

Work with the pure cube \(f(x)=x^3\) over \(k=\mathbb F_p\), \(p\equiv2\bmod3\), \(p\) sufficiently large. The cube map is a permutation, and signed cube injectivity is equivalent to signed raw injectivity. Fix any nonzero \(x_1,x_2,x_3\in k\) pairwise distinct up to sign, and choose \(z=x_4\) outside zero and their six signed values. Write \(w=\sum x_i^3\). A right quadruple \(\mathbf y\) must have \(\sum y_i^3=w\). Let \(s=\sum y_i,\ R=\sum y_i^2,\ a'=y_1+y_2-y_3-y_4\). The desired labels differ from \(s,R\) only by subtracting the now fixed left moments. Put
\[
 U=(s+a')/2,\ V=(s-a')/2,\quad
 B=2R-U^2-V^2,\quad C=(4w-U^3-V^3)/3.
\]
As in the original moment identities, there is a solution with gaps \(X=y_1-y_2\), \(Y=y_3-y_4\) precisely when
\[
 X^2=(C-VB)/(U-V),\qquad Y^2=(UB-C)/(U-V)
\]
on the locus \(U\ne V\); recovery of the ordered roots is \(y=((U+X)/2,(U-X)/2,(V+Y)/2,(V-Y)/2)\). No equality of lower moments has been silently added.

As \((U,V)\) vary over \(k^2\), exclude \(UV(U-V)=0\) and \(C=0\); altogether at most \(O(p)\) pairs. For the last exclusion fix \(U\) and solve one cubic in \(V\). For every remaining pair, the two right sides above are nonconstant affine polynomials in \(R\) with **distinct roots**: their two zero values of \(B\) are \(C/V\) and \(C/U\). For two affine polynomials \(L_1,L_2\) with different zeros and nonzero slopes, the number of \(R\) where both are nonzero squares is \(p/4+O(1)\). To see this, expand the product of the two square indicators away from the zeros; the two individual quadratic characters sum to zero and the product character has sum of absolute value one. The latter identity follows by an affine change to \(\sum_T\chi(T(T-1))=-1\): count \(\ell^2=T(T-1)\) by the nonzero-norm factorization \((2T-1-2\ell)(2T-1+2\ell)=1\). The omitted zeros cost only a constant. Thus there are \(\gg p^3\) distinct triples \((s,R,a')\) for this \(z\) before privacy.

## 2. All collision equations and the four true base slots in \(k\)

For fixed \(\mathbf x\), each forbidden equality \(y_i=0\), \(y_i=\pm x_j\), or \(y_i=\pm y_j\ (i\ne j)\) holds on at most \(p^2\) possible ordered right quadruples with the cube constraint. Indeed, in the cube-value variables this adds one nontrivial independent linear equation to the total four-variable sum. In the two-right-variable alias cases the added equation has support on just those two slots, so is not a multiple of the full sum (also when \(y_i=-y_j\)). Invertibility of the cube returns the same count for actual field roots. Thus deleting all labels that even admit a bad right tuple in one of these collisions loses only \(O(p^2)\) labels, using the map from a tuple to its genuine labels. This handles both sorts of privacy without estimating a finite-field extension as if it were a true integer lift.

For each surviving tuple the four complementary marks, in consecutive actual order, are
\[
 d_0=f(x_1)-f(y_1),\quad d_1=f(y_2)-f(x_2),\quad
 d_2=f(x_3)-f(y_3),\quad d_3=f(y_4)-f(x_4).
\]
They are nonzero and \(d_0-d_1+d_2-d_3=0\). The two authentic graph secants are \(H_0=d_0-d_1\) and \(G_0=d_2-d_1\), **not** either moment defect denoted by \(h_{\rm ord},q_{\rm ord}\). Each unwanted equation \(H_0=0\) or \(G_0=0\) fixes the sum of exactly two right cube values and is still independent of the four-variable score constraint. Thus they cost at most \(p^2\) tuples each, and we may discard all their labels too. The finite-field precursor still has \(\gg p^3\) labels for every allowed \(z\).

The four actual base scores at \(t=0\) may now be taken as
\[
 X_0=b,\quad X_1=b+H_0,\qquad
 Y_0=b+d_0,\quad Y_1=b+d_0+G_0,
\]
with one free score \(b\). All four differences \(t-X_i+Y_j\) are exactly the prescribed \(d\)'s (with the same consecutive ordering), and the six unordered differences of the four base slots are exactly the two secants and the four differences, up to sign. In particular no two base scores agree for any \(b\). Each zero base score excludes one \(b\), each negative equality between two base slots excludes one (since \(p\ne2\)), and each equality up to sign with one of the eight already chosen witness scores excludes at most two. At most \(4+6+4\cdot 8\cdot2=74\) choices are lost. Taking cube preimages gives twelve nonzero genuine field roots with signed raw **and** signed cubic scores injective, not arbitrary unrelated output coordinates. The two actual secants/faces have not been filled with any new formal unknown values besides the one freely varied real residue slot \(b\).

## 3. Quantified limit of a one-prime conclusion

With over \(p-O(1)\) exposed \(z\)'s this gives \(\gg p^4\) distinct four-label vectors. For a simultaneous affine graph from \(z\) to the three observables, one such graph has only \(p\) points; \(B\) graphs explain at most \(O(B/p^3)\) of the displayed uniform label census. Even for a graph of only **one** observable each \(z\) allows at most \(p^2\) remaining label choices, so \(B\) graphs explain at most \(O(B/p)\) of it. Both are true even with a slope menu depending on the three known roots, and without choosing the other two label projections independently in the proof of abundance. Unrestricted extra original arithmetic predicates or actual nonuniform weights may of course pick special subsets. No claim is made about the extent of such a subset after imposing full ordered native phase gates beyond the stated local polynomial/score and privacy equations.

The caveat is essential: in this residue field every nonzero score difference has \(p\) representations, so the original *integer* predicate that complete complementary witness pools be disjoint is **not** a modulo-\(p\) predicate satisfied throughout this family. A single fixed local prime is not a list-recovery bank. The result identifies a missing hypothesis for the [separate-prime line-list bridge](support-private-rectangle-separate-prime-line-list-sieve.md), rather than refuting the bridge or the original theorem.

[Regression](../experiments/check_support_private_rectangle_native_prime_line_obstruction.js) independently enumerates the field roots by actual square gaps, checks the two-character square count, enforces signed privacy, and builds all four base roots through the original difference routing. It also rechecks the genuine positive integer rectangle at \(t=15255,p=113\), as a separate finite arithmetic control, not an integer realization of the dense modular catalogue.
