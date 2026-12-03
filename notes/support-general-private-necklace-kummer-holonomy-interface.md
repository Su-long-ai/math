# General private necklaces: exact-score Kummer holonomy interface and the remaining one-power gap

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** CORRECTED exact trace interface + no-go. A general necklace is not automatically Ceva. The current C4 \(O(n)\) Kummer norm alone still misses the long-necklace top-scale target by one factor \(n\).

The local moment word
\[
\lambda_j=(\alpha_j,\beta_j)
\]
has divisor-thin fixed-label transitions, but its additive Fourier character is
a gauge on a closed physical necklace.  The critical-point Kummer ratio from
the private-\(C_4\) branch is genuinely nonlinear and therefore supplies a
different interface.

For every score-additive physical transition
\[
e_j\longrightarrow e_{j+1}
\quad\text{with companion }g_j,
\qquad
d_{j+1}=d_j+d(g_j),
\]
define, on a modularly clean split Cayley chart,
\[
\boxed{
\rho_j
=
\frac{Z_{g_j}-Z_{e_{j+1}}}
     {Z_{g_j}-Z_{e_j}}.
}
\tag{1}
\]
The long-word Kummer holonomy is
\[
\boxed{
\mathcal H=\prod_{j=0}^{2\ell-1}\rho_j.
}
\tag{2}
\]

The \(C_4\) tangent-critical Ceva identity \(\mathcal H=1\) is a special
four-position geometric relation.  It is **not** a formal consequence of the
score-additive transition equations and is not asserted for a general
induced necklace.

## 1. Exact character trace

After fixed role separation, let \(\mathscr E_j\) be the actual ordered
witness-chord states at position \(j\), and \(\mathscr G_j\) the actual
physical shore-chord role space.  Keep the exact integer score
\[
d_e=P(y_e)-P(x_e)\ne0
\]
and the Cayley pair label \(Z_e\).

For a multiplicative character \(\chi\bmod p\), define
\[
\boxed{
K_{\chi,j}(e,f)
=
\sum_{\substack{g\in\mathscr G_j\\ d_g=d_f-d_e}}
\chi\!\left(
\frac{Z_g-Z_f}{Z_g-Z_e}
\right).
}
\tag{3}
\]
The score equation is over \(\mathbf Z\), not modulo \(p\).

Expanding the cyclic product gives
\[
\boxed{
\operatorname{tr}
\left(
K_{\chi,0}\cdots K_{\chi,2\ell-1}
\right)
=
\sum_{\text{role-separated exact-score closed chains}}
\chi(\mathcal H).
}
\tag{4}
\]
This identity is exact on the enlarged score-additive chain space.

The enlarged trace does not enforce the two physical translated rosters or
the off-cycle holes.  Therefore it is an upper only after an absolute trace
estimate; one must not drop those masks inside a complex signed sum and then
use positivity.

## 2. Fixed holonomy character orthogonality does not itself save \(p\)

For one \(h_*\in\mathbf F_p^\times\),
\[
1_{\mathcal H=h_*}
=
\frac1{p-1}
\sum_{\chi\bmod p}\chi(\mathcal Hh_*^{-1}).
\tag{5}
\]
The \(1/(p-1)\) normalization is cancelled by the presence of \(p-1\)
nonprincipal characters if each is bounded separately.  Thus there is no
automatic extra factor \(p^{-1}\) in the error term.

This is the correction to the earlier version of this note.

## 3. The C4 square-root norm alone is still short by exactly one \(n\)

The current role-separated C4 target is
\[
\boxed{
\|K_{\chi,j}\|_{2\to2}
\ll M^{o(1)}n
\qquad(\chi\ne1),
}
\tag{6}
\]
with the Hilbert--Schmidt bound
\[
\|K_{\chi,j}\|_{HS}\ll M^{o(1)}n^2.
\tag{7}
\]

Assuming (6), for every nonprincipal \(\chi\),
\[
\begin{aligned}
\left|
\operatorname{tr}
\left(
K_{\chi,0}\cdots K_{\chi,2\ell-1}
\right)
\right|
&\le
\|K_{\chi,0}\|_{HS}
\|K_{\chi,1}\|_{HS}
\prod_{j=2}^{2\ell-1}\|K_{\chi,j}\|_{2\to2}\\
&\ll
M^{o(1)}n^{2\ell+2}.
\end{aligned}
\tag{8}
\]
Averaging (8) over characters via (5) leaves the same
\(n^{2\ell+2+o(1)}\) error scale.

At the top hard dyad \(U\asymp n^2\), the requested code budget is
\[
n^3(U/n)^{2\ell-2}
\asymp
n^{2\ell+1}.
\tag{9}
\]
Hence the local Kummer square-root theorem by itself is still short by the
exact factor
\[
\boxed{n.}
\tag{10}
\]

This matches the one-power obstruction now isolated independently by the
score-Hilbert/PGL2 C4 analysis.

## 4. One fixed true local moment label removes exactly that operator factor

Let
\[
K_{\chi,j;\lambda}
\]
be the same role-separated Kummer kernel restricted to one exact local
moment label
\[
\lambda=(\alpha,\beta).
\]
The private-C4 local triangle theorem gives
\[
\boxed{
\|K_{\chi,j;\lambda}\|_{2\to2}
\ll M^{o(1)}
}
\tag{11}
\]
because fixed source + fixed label and fixed target + fixed label both have
subpower degree.

Therefore, if one position \(j_*\) is restricted to one exact local label
while every other nonprincipal Kummer factor satisfies (6), then
\[
\boxed{
\left|
\operatorname{tr}
\left(
K_{\chi,0}\cdots
K_{\chi,j_*;\lambda_*}\cdots
K_{\chi,2\ell-1}
\right)
\right|
\ll
M^{o(1)}n^{2\ell+1}.
}
\tag{12}
\]
Indeed use two Hilbert--Schmidt factors of size \(n^2\), the fixed-label
factor of size \(1\), and \(2\ell-3\) remaining operator factors of size
\(n\).

Thus the **nonprincipal trace** reaches the exact top-dyad target as soon as
one physical transition is fixed in a true local moment label.

This is a real interaction between B16 and the C4 Kummer operator; it is not
a new Fourier projector.

## 5. Why (12) is not yet a positive necklace closure

There are two remaining placement issues.

First, fixed-holonomy character orthogonality still contains the principal
character.  Its contribution must be estimated on the actual physical
two-roster/hollow family or represented in a common score-Hilbert state; it
cannot be replaced by the larger unmasked score-additive chain and then
declared target-scale.

Second, a broad necklace family need not have one preassigned transition
label.  Summing (12) trivially over all labels at that position loses exactly
the label-support factor that B16 isolated.

Therefore the lawful conclusion is:

> one fixed physical local label pays the last nonprincipal Kummer factor
> \(n\); the unresolved branch is the broad-label/principal physical
> placement problem.

## 6. General polygon holonomy is a genuine nonlinear variable

The product (2) does not telescope for a generic score-additive polygon.
Only the linear witness/shore raw tags telescope.  The denominators in (1)
involve different physical companion states.

Accordingly none of the following may be assumed without a separate theorem:

- \(\mathcal H=1\);
- \(\mathcal H\) lies in a subpower menu;
- averaging over \(\mathcal H\) supplies \(p^{-1}\);
- the C4 Ceva relation extends formally to \(2\ell\)-gons.

If a short physical holonomy menu is later proved before the unread roots are
exposed, it may be combined with the operator interface, but the menu itself
is an additional input.

## 7. Correct successor

The strongest current joint interface is now:

1. fixed local moment label \(\lambda\): subpower sparse transition operator;
2. broad union of labels: still open;
3. nonprincipal Kummer norm: \(O(n)\) is the C4 P0;
4. one fixed label + Kummer \(O(n)\): exact \(n^{2\ell+1+o(1)}\)
   nonprincipal trace at the top dyad;
5. the missing positive step is to exploit the **physical broad-label
   distribution together with two-roster stitching / holes**, rather than
   sum the fixed-label norms.

A useful next theorem is therefore a label-resolved multi-turn \(TT^*\) or
return theorem: show that two or three consecutive fixed-label transitions
with the actual same-shore root stitching have only \(n^{1+o(1)}\) possible
starting witness states, or else force a bounded-degree exact carrier already
paid elsewhere.

That theorem would supply the same missing one power without relying on a
formal polygon-Ceva identity.
