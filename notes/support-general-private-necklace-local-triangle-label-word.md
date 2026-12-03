# General private necklaces: local six-root triangle labels give a zero-sum word with \(n^{2+o(1)}\) fixed-word fibre

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** PROVED exact true-root word reduction. The unrestricted code budget remains OPEN only on the broad physical-label sector.

This note imports the role-separated local triangle moment label from the
private-\(C_4\) branch at every transition of a genuine endpoint-private long
necklace.  The resulting two-dimensional labels close exactly around the
cycle, and a fixed complete label word has only
\[
M^{o(1)}n^2
\]
physical realizations, independent of the necklace length.

The reduction preserves the true integer roots, both translated rosters, the
original hard scalar weights, and every full-support missing corner.

## 1. Actual witness and shore chord states

After the fixed integral depression write
\[
P(x)=x^3+\kappa x.
\]

For the ordered complementary witness on cycle edge \(j\), use the actual
chord state
\[
e_j=(v_j,u_j),
\qquad
d_j=P(u_j)-P(v_j)\ne0.
\]
Attach
\[
J_j=u_j-v_j,\qquad
Q_j=u_j^2-v_j^2,\qquad
C_j=u_j^3-v_j^3,
\]
so
\[
d_j=C_j+\kappa J_j.
\tag{1}
\]

Use the usual cycle order
\[
d_{2i}=t-X_i+Y_i,\qquad
d_{2i+1}=t-X_{i+1}+Y_i.
\tag{2}
\]
Then
\[
d_{2i+1}-d_{2i}=P(a_i)-P(a_{i+1}),
\tag{3}
\]
and
\[
d_{2i+2}-d_{2i+1}=P(b_{i+1})-P(b_i).
\tag{4}
\]

Define the actual shore chord at transition \(j\) by
\[
g_{2i}:=(a_{i+1},a_i),
\qquad
g_{2i+1}:=(b_i,b_{i+1}),
\tag{5}
\]
with the convention that a chord state \((x,y)\) has score \(P(y)-P(x)\).
Thus
\[
\boxed{d_{j+1}=d_j+d(g_j)}
\tag{6}
\]
for every \(j\in\mathbf Z/(2\ell)\mathbf Z\).

On the endpoint-private long branch, the six integer roots in
\[
(e_j,e_{j+1},g_j)
\]
are pairwise distinct.

## 2. The true local two-dimensional moment label

Define
\[
\boxed{
\alpha_j:=J_{j+1}-J_j-J(g_j),
}
\tag{7}
\]
\[
\boxed{
\beta_j:=Q_{j+1}-Q_j-Q(g_j),
}
\tag{8}
\]
and
\[
\lambda_j:=(\alpha_j,\beta_j)\in\mathbf Z^2.
\tag{9}
\]

From the exact score relation (6),
\[
0=d_{j+1}-d_j-d(g_j),
\]
hence
\[
\boxed{
C_{j+1}-C_j-C(g_j)=-\kappa\alpha_j.
}
\tag{10}
\]

Thus the six actual roots in one turn have the fixed signed
degree-\((1,2,3)\) moment vector
\[
\boxed{
(\alpha_j,\beta_j,-\kappa\alpha_j).
}
\tag{11}
\]

This is exactly the role-separated local triangle label already proved
divisor-thin in the private-\(C_4\) analysis.

## 3. The local-label word closes exactly

The witness tags telescope:
\[
\sum_j(J_{j+1}-J_j)=0,
\qquad
\sum_j(Q_{j+1}-Q_j)=0.
\tag{12}
\]

The physical shore chords close separately on the two true root rosters:
\[
\sum_iJ(g_{2i})=\sum_i(a_i-a_{i+1})=0,
\]
\[
\sum_iJ(g_{2i+1})=\sum_i(b_{i+1}-b_i)=0,
\tag{13}
\]
and likewise
\[
\sum_iQ(g_{2i})=\sum_iQ(g_{2i+1})=0.
\tag{14}
\]

Therefore
\[
\boxed{
\sum_{j=0}^{2\ell-1}\lambda_j=(0,0).
}
\tag{15}
\]

This is an exact integer identity on the physical six-root labels.

## 4. Fixed source witness edge and fixed label have subpower continuation

Fix the complete current witness state \(e_j\) and one exact local label
\[
\lambda_j=(\alpha_j,\beta_j).
\]
The two unknown chord states \(e_{j+1}\) and \(g_j\) satisfy
\[
J_{j+1}-J(g_j)=J_j+\alpha_j,
\]
\[
Q_{j+1}-Q(g_j)=Q_j+\beta_j,
\]
\[
C_{j+1}-C(g_j)=C_j-\kappa\alpha_j.
\tag{16}
\]

Viewed as one ordered four-root record, the four unknown roots have fixed
ordinary, quadratic and cubic defects.  On the six-distinct private branch
the standard four-root resultant identity is nonzero.  Divisor enumeration,
followed by the lower moments fixing the common translation, gives
\[
\boxed{
\#\{(e_{j+1},g_j)\text{ completing fixed }e_j,\lambda_j\}
\ll M^{o(1)}.
}
\tag{17}
\]

This is the fixed-source/fixed-local-label theorem already established in
the local \(C_4\) triangle work.

For comparison, fixing only \(\lambda_j\) and not the source edge gives the
independent six-root Vinogradov bound
\[
\ll M^{o(1)}n^3,
\]
but the fixed-source form (17) is the sharper input for a necklace word.

## 5. A fixed complete local-label word has only \(M^{o(1)}n^2\) necklaces

Fix
\[
\boldsymbol\lambda
=
(\lambda_0,\ldots,\lambda_{2\ell-1}),
\qquad
\sum_j\lambda_j=0.
\tag{18}
\]

Choose the initial actual witness chord
\[
e_0=(v_0,u_0)
\]
freely.  There are at most \(n^2\) choices.

Apply (17) with \(\lambda_0\) to obtain \((e_1,g_0)\), and then successively
for
\[
j=1,\ldots,2\ell-2.
\]
For fixed \(\ell\), the accumulated multiplicity remains \(M^{o(1)}\).  This
determines
\[
e_0,\ldots,e_{2\ell-1},
\qquad
g_0,\ldots,g_{2\ell-2}.
\]

The final transition back to \(e_0\) is only a closure test.  The data
\[
e_{2\ell-1},\quad e_0,\quad \lambda_{2\ell-1}
\]
determine the ordinary/quadratic tag and score of \(g_{2\ell-1}\).  If these
do not come from one genuine ordered root pair in the required role, the
candidate is discarded.

The shore chords must also stitch into the two cyclic root rosters, and every
off-cycle mark must remain missing from the full original difference support.
These conditions only delete candidates.

The witness score stream \(d_j\) then reconstructs the complete normalized
necklace code.  Hence
\[
\boxed{
\#\{\text{private normalized necklaces with fixed }
\boldsymbol\lambda\}
\ll
M^{o(1)}n^2.
}
\tag{19}
\]

## 6. Exact zero-sum label budget

For an exact label set
\[
\mathcal L\subset\mathbf Z^2
\]
put
\[
Z_{2\ell}(\mathcal L)
=
\#\left\{
(\lambda_0,\ldots,\lambda_{2\ell-1})\in\mathcal L^{2\ell}:
\sum_j\lambda_j=0
\right\}.
\tag{20}
\]

By (19),
\[
\boxed{
\mathcal I_{\ell,\mathcal L}^{\rm priv}(U)
\ll
M^{o(1)}n^2 Z_{2\ell}(\mathcal L).
}
\tag{21}
\]

Writing
\[
d:=U/n,
\]
the desired code budget follows on every sector satisfying
\[
\boxed{
Z_{2\ell}(\mathcal L)
\ll
M^{o(1)}n\,d^{2\ell-2}.
}
\tag{22}
\]

The crude support estimate
\[
Z_{2\ell}(\mathcal L)\le|\mathcal L|^{2\ell-1}
\]
already pays whenever
\[
\boxed{
|\mathcal L|
\le
\bigl(n\,d^{2\ell-2}\bigr)^{1/(2\ell-1)}.
}
\tag{23}
\]

In particular a global exact menu of size \(O(d)\) is target-scale throughout
the natural hard range \(d\le nM^{o(1)}\).

## 7. Adaptive prefix menus

The same sequential proof gives a prefix-measurable version.  If, after all
already exposed physical data at step \(j\), the next exact local label lies
in a genuine menu of size \(K_j\), then the final label is forced by (15) and
\[
\boxed{
\mathcal I_{\ell,\mathrm{menus}}^{\rm priv}(U)
\ll
M^{o(1)}n^2
\prod_{j=0}^{2\ell-2}K_j.
}
\tag{24}
\]

Thus menus of the natural degree scale \(d\) at all but the final transition
already give
\[
M^{o(1)}n^2d^{2\ell-1}
\le
M^{o(1)}n^3d^{2\ell-2}
\]
whenever \(d\le nM^{o(1)}\).

A congruence class without its integer lift width paid is not an exact menu.

## 8. Rooted proper books force local-label breadth

Fix one physical shore chord \(g\).  For one exact local label
\(\lambda=(\alpha,\beta)\), equation (16) is one four-root full-moment fibre,
so only \(M^{o(1)}\) actual adjacent witness-pair transitions occur over this
anchor and label.

Consequently
\[
\boxed{
B_g
\ll
M^{o(1)}
\#\operatorname{supp}_g(\lambda).
}
\tag{25}
\]

The high-book residual from the two-roster pruning is therefore broad in the
same exact local labels used in (21).  At the top hard scale, all but possibly
one turn on each shore have at least \(n^{3/2-o(1)}\) distinct such labels.

## 9. Relation to the full transition word

The previous full transition word records
\[
L_j=(\Delta J_j,\Delta Q_j,\Delta d_j).
\]
The present label subtracts the actual physical shore chord:
\[
\lambda_j
=
(\Delta J_j-J(g_j),\ \Delta Q_j-Q(g_j)).
\tag{26}
\]

This subtraction is what improves the startup.  A fixed local-label word
starts from one free witness chord (\(n^2\) choices); every later root is
propagated by a divisor-thin fixed-source completion.  This leaves one full
factor \(n\) of slack relative to the desired \(n^3\) prefactor.

## 10. Bare Fourier in the local label is a gauge, not a saving

The exact closure (15) must not be counted as an independent spectral phase.

For \(\theta=(\theta_1,\theta_2)\),
\[
e(\theta\cdot\lambda_j)
=
e\!\left(\theta\cdot(J_{j+1},Q_{j+1})\right)
e\!\left(-\theta\cdot(J_j,Q_j)\right)
e\!\left(-\theta\cdot(J(g_j),Q(g_j))\right).
\tag{27}
\]
Around a closed physical necklace, the witness factors telescope.  The
shore-chord factors telescope separately on the true \(X\)- and \(Y\)-root
rosters.  Their product is identically one.

Therefore a naked Fourier projector onto
\[
\sum_j\lambda_j=0
\]
is a two-sided diagonal gauge.  It cannot by itself create cancellation on
the physical closed-word trace.

The fixed-word and short-menu estimates above are still genuine because they
use divisor-thin fibres **before** summing the words.  On the broad-label
branch the next gain must use label-resolved operator distribution, a
nonlinear carrier, the missing corners, or a genuine multi-center coupling.

## 11. Current residual and successor

The code-budget problem has been reduced to a sharply typed broad-label
residual.

A counterexample must contain a power-large family of actual labels
\[
\lambda_j=(\alpha_j,\beta_j)
\]
which simultaneously:

1. has more than \(n\,d^{2\ell-2}\) exact zero-sum word mass after the
   \(n^2\) fixed-word fibre is paid;
2. is broad at essentially every high rooted turn on both true rosters;
3. comes from one shared physical witness chain rather than independent
   six-root triangles;
4. retains every full-support missing corner;
5. retains the original hard scalar weights.

The highest-value successor is a **label-resolved multi-turn operator /
inverse theorem**: prove a power saving over the broad union of the
fixed-label sparse transition operators, or show that super-target
concentration forces a bounded-degree characteristic-zero carrier, a paid
private \(C_4\), or a switched scalar family already controlled elsewhere.
