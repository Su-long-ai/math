# High-center supplier: full-correspondence rainbow is unconditional, and the remaining loss is selected-branch placement

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** integration strengthening + normalization obstruction. The unrestricted scalar eighth remains OPEN.

This supersedes the five-jet/rank-drop split in
\`five-root-high-center-five-jet-dichotomy.md\` as the primary structural
description of the high auxiliary-center branch.

The reason is that main now contains a stronger global physical theorem:

> one prescribed **full exact two-edge B04 correspondence** has only
> \(M^{o(1)}\) physical length-two path realizations globally, before fixing
> any center, boundary, or outer records.

Therefore the high-center fixed-outer-pair book is automatically rainbow in
the full correspondence, with no Jacobian exceptional locus.  The only
remaining possible coherence is created later when the full correspondence
is projected to the selected canonical unit branch / legitimate spectral
return.

## 1. High-center input

Use the high-load side of
\`five-root-heavy-derivative-attachment-dichotomy.md\`.

Fix one ordered underlying outer pair
\[
                         (R,S)
\]
and one of the at most sixteen common graph boundary values.  Let
\[
                         \mathcal C
\]
be the retained set of physical auxiliary centers in this boundary class.

Every center
\[
                         e\in\mathcal C
\]
produces one genuine clean length-two two-port walk
\[
                         W_e=W_e(R,S)
\]
with

* the same fixed outer records \(R,S\);
* the same ordered graph boundary;
* one physical center record \(e\);
* original exact-level / first-prime / port provenance;
* the original reciprocal-row weight.

The synchronized source is root-private, so distinct centers give genuinely
different physical walks and only share the prescribed fixed outer/boundary
core.

Let
\[
                         \mathscr C(W_e)
\]
denote the complete exact composed B04 correspondence, retaining the physical
branch/orientation data.

## 2. Full-correspondence fibre is globally subpower

Main checkpoint
\`c03-critical-clean-core-full-correspondence-rainbow.md\` invokes C01's
global projective-spectrum factorization theorem and proves
\[
 \boxed{
 \#\{W:\mathscr C(W)=C\}\le M^{o(1)}
 }
 \tag{1}
\]
for every prescribed full exact two-edge correspondence \(C\), over all
graph endpoints and all physical length-two paths on the live chart.

The high-center restrictions only thin this global fibre.  Hence
\[
 \boxed{
 \#\{e\in\mathcal C:\mathscr C(W_e)=C\}\le M^{o(1)}.
 }
 \tag{2}
\]

Consequently
\[
 \boxed{
 \#\{\mathscr C(W_e):e\in\mathcal C\}
 \ge |\mathcal C|\,M^{-o(1)}.
 }
 \tag{3}
\]

Thus a polynomial high-center book is automatically a polynomial
**full-correspondence rainbow**.

No generic/rank-drop split is needed to reach (3).

## 3. Weighted collision form

Let the center arms have their genuine nonnegative physical weights
\[
                         w_e.
\]
Put
\[
                         A=\sum_{e\in\mathcal C}w_e
\]
and, for one full correspondence colour \(C\),
\[
                         \nu(C)
   =\sum_{\mathscr C(W_e)=C}w_e .
\]

By (2),
\[
 \nu(C)^2
 \le
 M^{o(1)}
 \sum_{\mathscr C(W_e)=C} w_e^2.
\]
Summing the colours gives
\[
 \boxed{
 \sum_C \nu(C)^2
 \le
 M^{o(1)}
 \sum_{e\in\mathcal C}w_e^2 .
 }
 \tag{4}
\]

In particular, whenever the high-load condition is genuinely off-diagonal,
\[
                         A^2
 \gg
 M^{o(1)}\sum_e w_e^2,
\]
almost all of its positive center-pair mass lies between **different** full
correspondence colours.

So the high-load branch cannot be explained by concentration on one full
B04 correspondence.

## 4. This strictly supersedes the five-jet rank-drop split

The five-jet note retained
\[
(c_2,c_5,c_8,c_{11},c_{14})
\]
and obtained
\[
\text{five-jet rainbow}
\quad\text{or}\quad
\{J_{11}=J_{14}=0\}.
\]

That statement remains correct as a finite-coordinate theorem.  But for the
actual high-center supplier carrier it is weaker than (3):

* equality of the full correspondence implies equality of every jet;
* one full correspondence already has global subpower physical fibre;
* therefore no codimension-two rank-drop component can support a
  polynomial **single-full-colour** high-center family.

The codimension-two set may still be useful in another finite-jet argument,
but it is not the primary replication obstruction here.

Hence the supplier routing should no longer spend P0 effort proving the
pullbacks of \(J_{11},J_{14}\) nonidentical merely to obtain a rainbow:
the exact correspondence already supplies the rainbow unconditionally.

## 5. What the full correspondence does not do for free

The scalar spectral selector does not test equality of
\[
                         \mathscr C(W_e).
\]

For one arm write its actual two-port relative labels as
\[
                         (Z(W_e),Q(W_e)),
\]
where \(Z\) is the genuine additive B04 voltage coordinate and \(Q\) is the
single physical B09 quotient/character coordinate.

For two center arms \(e,e'\), the legitimate closed-word spectral condition
is
\[
                         Z(W_e)=Z(W_{e'}),
\qquad
                         Q(W_e)=Q(W_{e'}).
\tag{5}
\]

Distinct full correspondences may still satisfy (5).

Therefore (4) is **not** an extra Fourier saving.  The correspondence colour
may be retained as a deterministic/Hilbert/conflict coordinate only when the
proof order already preserves it; it cannot be assigned a fictitious
orthogonality projector.

The exact remaining map is
\[
 \boxed{
 \mathscr C(W)
 \longmapsto
 \bigl(F_W^{\rm unit},\,Z(W),\,Q(W)\bigr),
 }
 \tag{6}
\]
and the live question is the multiplicity/correlation created by this
projection on the fixed-outer-pair center book.

## 6. Why the generic four-edge closing bound is not enough

Main's joint-holonomy closing theorem says that for arbitrary decorated
edge weights
\[
                         0\le w(f)\le\beta,
\qquad
                         \sum_f w(f)=\mu,
\]
the total common-boundary four-word weight satisfying the genuine two
holonomies is
\[
 \ll M^{o(1)}\beta\mu^3.
\tag{7}
\]

This theorem is correct and type-safe.  However, using it with only the
coarse total edge mass loses the special fixed-outer-pair structure.

To see the exponent sharply, localize the synchronized center book to one
dyadic original row population
\[
                         N_g\asymp G.
\]
For a fixed outer pair \((R,S)\), one center arm has two decorated edge
weights of scale
\[
                         G^{-2}
\]
and the complete walk has weight
\[
                         G^{-4}.
\]
If there are \(K\) comparable centers, the positive common-boundary
center-pair reservoir has scale
\[
 \boxed{
                         K^2G^{-8}.
 }
 \tag{8}
\]

On the other hand, the crude decorated-edge parameters are
\[
                         \beta\asymp G^{-2},
\qquad
                         \mu\asymp KG^{-2}.
\]
Equation (7) then only gives
\[
                         M^{o(1)}K^3G^{-8}.
\tag{9}
\]

This is **larger** than (8) by a factor \(K\).

Hence:

\[
\boxed{
\text{generic four-edge closing fibre}
+\text{ coarse }\beta,\mu
\text{ cannot pay the fixed-outer high-center reservoir}.
}
\tag{10}
\]

This is a normalization obstruction, not a defect of the closing theorem.

A successful proof must use the fact that one center supplies an entire
two-edge arm and that the two edges are not independent free choices.

## 7. Arm-level label collision is the correct spectral object

For the fixed outer pair and boundary, define the weighted arm-label measure
\[
 \rho(z,q)
   =
 \sum_{\substack{e\in\mathcal C\\
                  Z(W_e)=z,\ Q(W_e)=q}}
     w_e .
\tag{11}
\]

The genuine joint-holonomy pair mass on this center book is exactly
\[
 \boxed{
 \sum_{z,q}\rho(z,q)^2
 -
 \sum_e w_e^2 .
 }
 \tag{12}
\]

Thus the high-center spectral problem is an **arm-label collision problem**,
not a four-independent-edge completion problem.

Main's critical joint-label Sidon checkpoint shows that cardinality/fibre
dispersion of the same \((Z,Q)\) label can be sharp at the square-root
threshold.  Therefore (12) cannot be paid merely by proving that
\((Z,Q)\) has many values.

The new information available on this particular book is (3): those arms
are simultaneously full-correspondence rainbow.

So the exact remaining problem is:

> control the collision measure (12) for a family which is nearly injective
> in the full exact B04 correspondence.

This is strictly stronger data than the abstract joint-label problem.

## 8. Canonical unit-germ merge is the only local branch issue left

Main proves for one simple unit edge germ, without pre-fixing the exact
level,
\[
\text{prescribed exact unit edge germ}
\Longrightarrow
M^{o(1)}
\text{ physical edges}.
\tag{13}
\]

It also proves in a rooted synchronized book that a prescribed two-edge unit
composite germ has subpower **forward and reverse leaf degree**.

Those theorems do not mechanically give a global subpower fibre for the
present fixed-outer-pair center family, because both edge germs vary with
the center.

Therefore the precise local question is now:

\[
 \boxed{
 \#\{e\in\mathcal C:
       F_{W_e}^{\rm unit}=F_*\}
 \stackrel{?}{\le}
 M^{o(1)}.
 }
 \tag{14}
\]

If (14) holds, then the high-center book is also unit-germ rainbow.  Main's
return/voltage machinery can then split:

* \(m=2\): the first return coefficient is the already-existing physical
  voltage, so its Fourier/Sidon use is legitimate;
* \(m>2\): voltage is constant and one must use the higher return only as a
  deterministic exact colour unless another physical spectral coordinate is
  identified.

If (14) fails polynomially, that failure itself is the exact new
characteristic-zero carrier to classify.

## 9. Updated generic supplier routing

The generic p-score-unit branch now has the sharper routing

\[
\boxed{
\begin{array}{c}
\text{heavy q-derivative branch}\\
\Downarrow\\
\text{low center attachment}
\quad\text{or}\quad
\text{high center attachment}\\
\Downarrow\hspace{26mm}\Downarrow\\
\text{five-root paid}
\quad
\text{full-correspondence-rainbow fixed-outer book}.
\end{array}
}
\tag{15}
\]

The right branch no longer has a five-jet rank-drop alternative.

Its live successor is selected-branch / spectral placement:

\[
\boxed{
\text{full-correspondence rainbow}
+
\text{fixed outer pair}
\Longrightarrow
\text{control of }(Z,Q)\text{ collisions or unit-germ merge}.
}
\tag{16}
\]

This is now the highest-value supplier-side continuation.
