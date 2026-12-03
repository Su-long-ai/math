# General private necklaces: exact-score Kummer holonomy is a non-gauge long-word interface

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** PROVED exact trace/holonomy interface; closure is conditional on the current C4 square-root Kummer norm and on a short holonomy menu. No claim that a general necklace has Ceva holonomy \(1\).

The local linear moment label of the preceding checkpoint is a useful
fixed-word code, but its Fourier character is a gauge on a closed physical
necklace.  The critical-point Kummer ratio from the current private-\(C_4\)
branch supplies a genuinely nonlinear alternative.

For every local score-additive transition
\[
e_j\longrightarrow e_{j+1}
\quad\text{with physical companion }g_j,
\qquad
d_{j+1}=d_j+d(g_j),
\]
define the critical-point Kummer ratio
\[
\boxed{
\rho_j
=
\frac{Z_{g_j}-Z_{e_{j+1}}}
     {Z_{g_j}-Z_{e_j}}
}
\tag{1}
\]
on a modularly clean split Cayley chart.  The long-word holonomy is
\[
\boxed{
\mathcal H
=
\prod_{j=0}^{2\ell-1}\rho_j.
}
\tag{2}
\]

Unlike the local linear label, (2) does not telescope in general.  The
private-\(C_4\) Ceva identity \(\mathcal H=1\) is a special four-position
critical relation and must not be imposed on an arbitrary induced necklace.

What is true is that fixing \(\mathcal H\) turns the long word into the same
exact-score Kummer operator trace that appears in the \(C_4\) problem.

## 1. Physical transition state spaces

After a fixed role-colouring, let \(\mathscr E_j\) denote the actual ordered
root-pair states allowed at witness position \(j\).  Keep the exact integer
score
\[
d_e=P(y_e)-P(x_e)\ne0
\]
and the critical-point Cayley label
\[
Z_e=z(x_e)z(y_e)
\]
at a split measuring prime \(p\asymp n\), away from the already-paid Cayley
poles/collisions.

For a multiplicative character \(\chi\bmod p\), define the rectangular
transition kernel
\[
\boxed{
K_{\chi,j}(e,f)
=
\sum_{\substack{g\in\mathscr G_j\\ d_g=d_f-d_e}}
\chi\!\left(
\frac{Z_g-Z_f}{Z_g-Z_e}
\right),
}
\tag{3}
\]
where \(\mathscr G_j\) is the actual physical shore-chord role space at
transition \(j\).

The score equation in (3) is an equality over \(\mathbf Z\), not a congruence.
Every fixed nonzero score row has only \(M^{o(1)}\) actual root-pair lifts.

The long-private root roles can be separated by a fixed random colouring at
constant cost because all selected roots are distinct.

## 2. Character-weighted long chains are exact trace products

Expand
\[
\operatorname{tr}
\left(
K_{\chi,0}K_{\chi,1}\cdots K_{\chi,2\ell-1}
\right).
\tag{4}
\]
A term chooses an actual closed witness chain
\[
e_0,e_1,\ldots,e_{2\ell-1},e_{2\ell}=e_0
\]
and one actual physical companion \(g_j\) at every transition with the exact
score transport
\[
d_{j+1}-d_j=d(g_j).
\]
Its character weight is exactly
\[
\prod_j\chi(\rho_j)
=
\chi(\mathcal H).
\]
Therefore
\[
\boxed{
\operatorname{tr}
\left(
\prod_{j=0}^{2\ell-1}K_{\chi,j}
\right)
=
\sum_{\text{role-separated exact-score closed chains}}
\chi(\mathcal H).
}
\tag{5}
\]

The trace contains a larger family than the actual private necklaces because
it does not require the shore companions to stitch into the two translated
root rosters and does not impose the off-cycle holes.  This enlargement is
legal for the principal term and for any conditional absolute trace bound.

## 3. Fixed holonomy is detected by one character average

For one nonzero target
\[
h_*\in\mathbf F_p^\times
\]
and on the modularly clean sector,
\[
1_{\mathcal H=h_*}
=
\frac1{p-1}
\sum_{\chi\bmod p}
\chi(\mathcal Hh_*^{-1}).
\tag{6}
\]
Hence the number of physical long chains with fixed Kummer holonomy is
bounded by
\[
\frac1{p-1}
\sum_\chi
\left|
\operatorname{tr}
\left(
\prod_jK_{\chi,j}
\right)
\right|.
\tag{7}
\]

This is a family-level measuring prime, chosen before the character average,
exactly as in the current \(C_4\) Cayley-Ceva argument.

## 4. Conditional top-scale terminal from the C4 square-root theorem

The current role-separated \(C_4\) P0 asks for
\[
\boxed{
\|K_{\chi,j}\|_{2\to2}
\ll M^{o(1)}n
\qquad(\chi\ne1)
}
\tag{8}
\]
uniformly for arbitrary six role subsets, while
\[
\|K_{\chi,j}\|_{HS}\ll M^{o(1)}n^2.
\tag{9}
\]

If (8) is proved, then for every nonprincipal \(\chi\),
\[
\left|
\operatorname{tr}
\left(
\prod_{j=0}^{2\ell-1}K_{\chi,j}
\right)
\right|
\le
\|K_{\chi,0}\|_{HS}
\|K_{\chi,1}\|_{HS}
\prod_{j=2}^{2\ell-1}\|K_{\chi,j}\|_{2\to2},
\]
so
\[
\boxed{
\left|
\operatorname{tr}
\left(
\prod_jK_{\chi,j}
\right)
\right|
\ll
M^{o(1)}n^{2\ell+2}.
}
\tag{10}
\]

The principal character has the same crude exact-score scale:
choose the \(2\ell\) witness states with at most \(n^{4\ell}\) naively, but
the exact companion rows and the cyclic trace reduce to the corresponding
unweighted closed-walk count.  For the fixed-holonomy terminal one only needs
the same \(n^{2\ell+2+o(1)}\) ambient trace scale; any sharper private masks
can be retained.

Dividing by
\[
p-1\asymp n
\]
in (7) gives
\[
\boxed{
N_{\mathcal H=h_*}
\ll
M^{o(1)}n^{2\ell+1}.
}
\tag{11}
\]

At the top hard dyad
\[
U\asymp n^2,
\]
the requested necklace budget is exactly
\[
n^3(U/n)^{2\ell-2}
\asymp
n^{2\ell+1}.
\tag{12}
\]
Thus one fixed Kummer holonomy class is at the correct top-scale budget,
conditional only on the same square-root operator theorem already isolated
by the \(C_4\) branch.

## 5. Short holonomy menus

If a private long-necklace family is known, before the unread roots are
exposed, to occupy a menu
\[
\mathcal H_0\subset\mathbf F_p^\times
\]
of \(J\) possible holonomy values, then summing (11) gives
\[
N_{\mathcal H\in\mathcal H_0}
\ll
M^{o(1)}J\,n^{2\ell+1}.
\tag{13}
\]

Therefore a subpower holonomy menu is harmless at the top dyad once (8) is
available.

A menu selected separately after seeing the full target word is not a legal
forecast and cannot be inserted here.

## 6. Why the general necklace is not automatically Ceva

The private-\(C_4\) identity
\[
\mathcal R_{\rm Ceva}=1
\]
comes from the four physical positions and their tangent-critical determinant.
It is not a formal consequence of the local score equations
\[
d_{j+1}=d_j+d(g_j).
\]

For a general polygon the product (2) is a genuine nonlinear holonomy.  The
linear witness and shore raw tags telescope, but the Kummer denominators use
different \(g_j\)'s and do not cancel.

Accordingly this note does **not** claim
\[
\mathcal H=1
\]
for a private long necklace.

The correct residual fork is:

1. **holonomy compressed:** a short menu plus the C4 square-root theorem
   closes the top-scale sector by (13);
2. **holonomy broad:** exploit distribution of the nonlinear holonomy or
   derive a multi-turn inverse/carrier theorem.

## 7. Relation to the local moment-label word

The two interfaces are complementary.

- The local moment label
  \[
  \lambda_j=(\alpha_j,\beta_j)
  \]
  has divisor-thin fixed-label transitions and an \(n^{2+o(1)}\) fixed-word
  fibre, but its Fourier character is a gauge on closed physical rosters.
- The Kummer ratio \(\rho_j\) is not a gauge, but a fixed holonomy class needs
  the still-open square-root operator bound (8).

Thus a particularly strong successor is a **joint label/Kummer inverse**:
on the broad local-moment-label sector, prove either square-root Kummer
cancellation or force the holonomy into a short menu / bounded-degree exact
carrier.

That successor reuses the current C4 P0 rather than creating a separate long
necklace operator from scratch.
