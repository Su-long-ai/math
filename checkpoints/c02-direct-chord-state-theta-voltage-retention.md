# C02 checkpoint — direct chord-state theta retains polynomial voltage diversity

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED selector-retention theorem. Scalar eighth remains OPEN.

The previous weighted voltage checkpoint left one selector question:

> does the common-boundary/path extraction preserve a power-sized portion of
> the already-proved multi-level voltage diversity?

For the B04 role-switch voltage this question can be bypassed completely.
A superlinear physical chord carrier itself contains a **length-two
common-boundary theta in chord-state space** with polynomially many arms,
pairwise private internal chords, and pairwise distinct exact arm voltages.

No Janzer re-extraction and no path-code pigeonhole is required.

Let
\[
c=(X,Y),\qquad J(c)=X-Y,\qquad W(c)=P(X)-P(Y),
\]
and for two clean chords put
\[
\Phi(c_i,c_j)
=
\frac{(W_i-W_j)(X_i-X_j)}{J_i-J_j}.
\tag{1}
\]
C04 checkpoint 16 proves that the role-switched B04 edge from the chord state
\(c_j\) to \(c_i\) has exact multi-level all-unity contribution \(\Phi(c_i,c_j)\).

For three chords define
\[
\mathcal H(c_1,c_2,c_3)
=
\Phi(c_1,c_2)+\Phi(c_2,c_3)+\Phi(c_3,c_1).
\tag{2}
\]

C02 checkpoint \`c02-multilevel-voltage-value-diversity.md\` proves the
uniform fixed-pair/fixed-value fibre
\[
\boxed{
\#\{c_3\in A^2:
\mathcal H(c_1,c_2,c_3)=H\}\le 4n
}
\tag{3}
\]
whenever \(c_1,c_2\) are clean with \(X_1\ne X_2\) and \(J_1\ne J_2\).

The new point is to turn (3) directly into a common-boundary theta.

## 1. Choose one clean boundary pair

Let \(\mathcal C\) be a family of \(N\) distinct ordered physical chords.

Assume
\[
N\ge n^{1+\gamma-o(1)}
\tag{4}
\]
for some fixed \(\gamma>0\).

C04 checkpoint 16 already counts all pair/triple degeneracies. In particular:

- a fixed endpoint is contained in at most \(2n\) oriented chords;
- a fixed gap \(J\) contains at most \(n\) chords;
- a fixed exact score \(W\) has only \(M^{o(1)}\) chord lifts.

Since \(N\gg n\), choose two chords
\[
c_1=(X_1,Y_1),\qquad c_2=(X_2,Y_2)
\]
such that

\[
V(c_1)\cap V(c_2)=\varnothing,
\qquad
X_1\ne X_2,
\qquad
J_1\ne J_2,
\qquad
W_1\ne W_2.
\tag{5}
\]

Delete from \(\mathcal C\) every chord that

1. meets either boundary chord in a physical endpoint;
2. has gap \(J_1\) or \(J_2\);
3. has exact score \(W_1\) or \(W_2\).

The first two deletions cost \(O(n)\) chords and the score deletion costs
\(M^{o(1)}\). Thus the surviving set
\[
\mathcal C_0
\]
still has
\[
|\mathcal C_0|=N-o(N).
\tag{6}
\]

For every \(c\in\mathcal C_0\), both role-switched transitions
\[
e_{2c}:c_2\longrightarrow c,
\qquad
e_{c1}:c\longrightarrow c_1
\tag{7}
\]
are genuine four-distinct B04 edges with nonzero graph gap, companion gap,
ordinary defect, and exact switched level.

Hence
\[
\boxed{
\mathcal P_c:\quad c_2\to c\to c_1
}
\tag{8}
\]
is a physical length-two path in the chord-state transition graph, with the
**same two full boundary chords** \(c_2,c_1\) for every \(c\).

Adjacent transitions share exactly the intended internal chord \(c\).

## 2. Arm voltage is the triangle voltage minus one fixed constant

The native role-switched edge \(e_{ij}\) runs from chord state \(c_j\)
to chord state \(c_i\) and contributes \(\Phi(c_i,c_j)\).  Therefore,
when the arm in (8) is oriented from \(c_2\) to \(c_1\), both of its
role-switched edges are traversed in reverse.  Its exact multi-level
all-unity voltage is
\[
\mathcal V_{\rm arm}(c)
=
-\Phi(c_2,c)-\Phi(c,c_1).
\tag{9}
\]

By (2),
\[
\boxed{
\mathcal V_{\rm arm}(c)
=
\Phi(c_1,c_2)-\mathcal H(c_1,c_2,c).
}
\tag{10}
\]

The subtracted term depends only on the two fixed boundary chords.
Therefore
\[
\boxed{
\mathcal V_{\rm arm}(c)=\mathcal V_{\rm arm}(c')
\iff
\mathcal H(c_1,c_2,c)=\mathcal H(c_1,c_2,c').
}
\tag{11}
\]

Combining with (3), every exact arm-voltage value is used by at most
\[
\boxed{4n}
\tag{12}
\]
candidate internal chords before any privacy thinning.

## 3. One internal chord conflicts with only \(O(n)\) candidates

Build a conflict graph on \(\mathcal C_0\).

Join two distinct internal chords \(c,c'\) if either

1. they share a physical endpoint; or
2. they have the same exact arm voltage.

For one chord \(c=(X,Y)\), all chords sharing \(X\) or \(Y\) in either
orientation number at most
\[
4n.
\tag{13}
\]

By (12), its same-voltage class has size at most \(4n\).

Hence
\[
\boxed{
\Delta_{\rm conf}\le 8n+O(1).
}
\tag{14}
\]

A greedy independent set therefore gives
\[
\boxed{
|\mathcal A|
\ge
\frac{|\mathcal C_0|}{8n+1}
\gg \frac Nn.
}
\tag{15}
\]

For \(c\in\mathcal A\):

- the internal chord root sets \(V(c)\) are pairwise disjoint;
- they avoid the two boundary chords;
- the exact arm voltages \(\mathcal V_{\rm arm}(c)\) are pairwise distinct.

At most one arm can have voltage \(0\), so deleting it leaves the same
asymptotic size and all remaining arm voltages are nonzero.

## 4. Direct theta theorem

The paths
\[
\{\mathcal P_c:c\in\mathcal A\}
\]
form a chord-state
\[
\theta_{2,L}
\]
with
\[
L=|\mathcal A|.
\]

The two boundary states are the **full physical chords**
\[
c_2,\qquad c_1,
\]
not merely one graph root.

The only cross-arm physical overlaps are the fixed boundary chord roots.
Every internal full chord is private across arms.

Thus:

\[
\boxed{
\begin{array}{c}
\text{a physical chord family of size }N\gg n\\[1mm]
\Longrightarrow\\[1mm]
\text{a common-boundary length-two chord-state theta with}\\
L\gg N/n\text{ internally root-private arms and}\\
L\text{ pairwise distinct exact arm voltages.}
\end{array}
}
\tag{16}
\]

If
\[
N\ge n^{1+\gamma-o(1)},
\]
then
\[
\boxed{
L\ge n^{\gamma-o(1)}.
}
\tag{17}
\]

No finite-menu hypersurface avoidance is needed to obtain (17).

## 5. Application to the C08/C03 hard exact level

C03 checkpoint 44 proves that the C08 hard level \(t_*\) contains, after
only subpower primitive-determinant/lifted-shift refinements, an A05 physical
graph with
\[
N\ge n^{1+\delta-o(1)}
\tag{18}
\]
distinct row-coloured physical graph chords.

Apply (16) to those very chords.

We obtain on the **same exact hard level and the same physical carrier**
\[
\boxed{
L\ge n^{\delta-o(1)}
}
\tag{19}
\]
common-boundary chord-state arms with:

- the same two full physical boundary chords;
- pairwise private internal chord roots;
- genuine nonzero crossed levels on both transitions;
- pairwise distinct nonzero exact multi-level B04 arm voltages;
- the original row colour / primitive determinant / lifted-shift provenance
  retained as external decoration.

Therefore the selector-retention problem from the preceding C02 weighted
voltage checkpoint is solved in a stronger form: one does not need to prove
that A05's pre-existing long theta happens to retain the voltage support.
The hard chord carrier contains a new short theta whose construction is
forced directly by the voltage fibre theorem.

## 6. Relation to the one-character B09 carrier

For two distinct arms \(c,c'\in\mathcal A\), concatenate
\[
\mathcal P_c\cdot\mathcal P_{c'}^{-1}.
\]

This is a four-transition common-boundary closed word in the chord-state
role-switch graph. Its multi-level voltage is exactly
\[
\boxed{
\mathcal V_{\rm arm}(c)-\mathcal V_{\rm arm}(c')\ne0.
}
\tag{20}
\]

Thus **every pair of distinct selected arms lies on the nonzero-return
branch**. There is no zero-voltage pair inside this theta.

All individual crossed transitions are still genuine physical B09
transitions between different original row colours on the hard level, so the
single physical quotient-character label may be retained on every edge.
No new character or voltage projector is asserted here.

## 7. What remains

Checkpoint (16) closes the voltage-selector issue but does not by itself
turn nonzero voltage into scalar cancellation.

The live object is now sharper:

> a common-boundary family of
> \(n^{\delta-o(1)}\) **length-two** physical chord-state paths with
> pairwise distinct arm voltages, so every two-arm return word has nonzero
> voltage.

This removes three former difficulties simultaneously:

1. no long-cycle finite-jet flatness issue;
2. no selector concentration onto a subpower voltage menu;
3. no prefix/boundary replication: both full boundary chords are fixed.

The next theorem should exploit the actual one-character B09 holonomy on
these two-edge arms.  The strongest current local input is C04's
single-character common-boundary closing theorem: once three decorated
transitions and the physical character holonomy are fixed, the fourth has
\(M^{o(1)}\) completions even without an additive voltage projector.

The remaining task is therefore a **signed weighted aggregation theorem on
this short full-boundary theta**, not another support/selector theorem.

No scalar-eighth closure is claimed.
