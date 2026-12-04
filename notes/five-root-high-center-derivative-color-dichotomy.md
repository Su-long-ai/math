# High-center attachment-color dichotomy: same-b concentration gives the two-center eight-divisor carrier

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** type-correct positive/arithmetic refinement of the high auxiliary-center branch. No CP20 two-port spectral identification is used. Scalar eighth remains OPEN on the derivative-dispersed fixed-outer branch and on final eight-divisor elimination.

The heavy-derivative attachment theorem leaves one difficult case:

> one fixed ordered outer pair \((R,S)\), \(S=R+d_*\), is realized by
> polynomially many auxiliary centers.

Every such attachment already belongs to a genuine heavy one-port carrier.
Therefore it carries a **deterministic derivative colour**
\[
b_e=b_e(R,S)=F_e(S)F_e(R)^{-1}\in G_q,
\qquad
G_q=\mathbf F_q\times\mathbf F_q^\times.
\tag{1}
\]

The colour is not an auxiliary choice: once the physical triple
\((e;R,S)\) and port role are fixed, \(b_e\) is fixed.

This note splits the high-center branch by the actual colour multiplicity.
The concentrated side lands directly in C01's two-center eight-divisor
arithmetic normal form.

## 1. Every attached center comes with a full heavy fibre

Work in one root-private synchronized book
\[
\mathcal B,
\qquad |\mathcal B|=K,
\]
at fixed genuine \((p,q,h)\), fixed canonical nonzero direction \(d_*\),
and one finite port convention.

For one center \(e\), the heavy-derivative inverse supplies one value
\[
b_e\in G_q
\]
and a base set
\[
A_e
=
\{T\in\mathcal B:
T+d_*\in\mathcal B,\ 
\partial_{d_*}F_e(T)=b_e\}
\]
with
\[
\boxed{|A_e|=K^{1-o(1)}}.
\tag{2}
\]

The attachment relation
\[
e\in\mathcal C(R,S)
\]
means precisely that
\[
R\in A_e,\qquad S=R+d_*.
\tag{3}
\]

Thus an attached center is not certified only at the one pair \((R,S)\);
it comes with its entire heavy fibre (2).

## 2. Colour decomposition at one high-load outer pair

Fix one high-load ordered outer pair
\[
(R,S),
\qquad
L:=|\mathcal C(R,S)|.
\]

For \(b\in G_q\), define
\[
\mathcal C_b(R,S)
=
\{e\in\mathcal C(R,S):b_e=b\},
\]
\[
m_b=|\mathcal C_b(R,S)|.
\tag{4}
\]

Then
\[
\sum_bm_b=L.
\tag{5}
\]

Define the effective derivative-colour support
\[
\boxed{
R_b^{\rm eff}
=
\frac{L^2}{\sum_bm_b^2}.
}
\tag{6}
\]

Fix any small constant
\[
0<\eta<1/10.
\]

Exactly one of the following occurs.

### A. Same-b concentration

\[
R_b^{\rm eff}<L^\eta.
\tag{7}
\]

Then
\[
\sum_bm_b^2>L^{2-\eta}.
\]
Since \(\sum_bm_b=L\),
\[
\max_bm_b
\ge
\frac{\sum_bm_b^2}{L}
>
L^{1-\eta}.
\]

Hence there is one genuine derivative value \(b_*\) with
\[
\boxed{
|\mathcal C_{b_*}(R,S)|
>
L^{1-\eta}.
}
\tag{8}
\]

### B. Derivative-colour dispersion

\[
\boxed{
R_b^{\rm eff}\ge L^\eta.
}
\tag{9}
\]

This is a genuine polynomial effective support of the physical one-port
derivative across the auxiliary centers attached to the **same** outer pair.

No Fourier interpretation is asserted.

## 3. Concentrated colour gives many pairs of heavy centers with the same \((d_*,b_*)\)

Assume Branch A.

Every
\[
e\in\mathcal C_{b_*}(R,S)
\]
has, by §1,
\[
|A_e|=K^{1-o(1)}
\]
and
\[
\partial_{d_*}F_e(T)=b_*
\qquad(T\in A_e).
\tag{10}
\]

Thus for any two distinct centers
\[
e,f\in\mathcal C_{b_*}(R,S)
\]
we have two power-large physical base sets
\[
A_e,\ A_f
\]
with the **same**
\[
\boxed{(d_*,b_*)}.
\tag{11}
\]

This is exactly the input of main checkpoint
\[
\texttt{c01-two-center-eight-divisor-heavy-derivative.md}.
\]

The number of ordered distinct same-colour center pairs is
\[
\boxed{
\gg L^{2-2\eta}
}
\tag{12}
\]
on the concentrated class, up to the center diagonal.

## 4. Invoke the exact two-center synchronization

For each pair \((e,f)\) from (12), C01 uses only the physical heavy fibres
(10) and the small-difference property of the canonical CRT carrier.

It produces:

* one exact translation \(v\);
* a near-linear family of base records \(T\);
* four genuine root-private strip records
  \[
  T,\ T+d_*,\ T+v,\ T+v+d_*;
  \]
* equal derivative values on the two horizontal edges,
  \[
  \partial_{d_*}F_e(T)
  =
  \partial_{d_*}F_f(T+v)
  =
  b_*;
  \]
* four exact upper scores
  \[
  S_0,\ S_0+U,\ S_0+V,\ S_0+U+V;
  \]
* eight literal divisor coordinates
  \[
  \{\sigma_r,\tau_r:
  r\in\{0,U,V,U+V\}\}.
  \]

Outside one fixed polynomial-height mask, the eight divisor coordinates
have pairwise disjoint prime support.

Therefore:
\[
\boxed{
\text{same-b high-center concentration}
\Longrightarrow
\text{two-center eight-divisor exact arithmetic carrier}.
}
\tag{13}
\]

No CP20 common-boundary holonomy, B09 character average, or synthetic
second projector is used in this implication.

## 5. Weighted form

Let the attached center \(e\) carry its genuine nonnegative physical weight
\[
w_e.
\]

Put
\[
A=\sum_{e\in\mathcal C(R,S)}w_e,
\qquad
A_b=\sum_{e\in\mathcal C_b(R,S)}w_e.
\tag{14}
\]

The weighted derivative-colour collision mass is
\[
\mathcal E_b
=
\sum_bA_b^2.
\tag{15}
\]

For any \(0<\eta<1/10\), either

\[
\boxed{
\max_bA_b\le L^{-\eta}A
}
\tag{16}
\]
and hence
\[
\boxed{
\mathcal E_b\le L^{-\eta}A^2,
}
\tag{17}
\]

or one colour \(b_*\) carries
\[
\boxed{
A_{b_*}>L^{-\eta}A.
}
\tag{18}
\]

After ordinary dyadic localization in the center weights, (18) produces a
power-sized unweighted center class with the same \(b_*\), so §§3--4 apply.

Equation (17) is a deterministic collision saving in the genuine
one-port derivative colour.  It is **not** automatically a scalar spectral
saving; whether the scalar proof order retains this colour is a separate
operator-placement question.

## 6. Relation to the earlier high-center theta routing

The previous attachment theorem routed every polynomial center load to a
positive common-boundary two-port theta reservoir.

That remains true, but the present split is sharper and entirely
one-port/arithmetic.

The high-center branch may now be routed first as
\[
\boxed{
\begin{array}{c}
\text{fixed outer pair with many heavy centers}\\
\Downarrow\\
\text{same derivative colour concentrated}
\quad\text{or}\quad
\text{derivative colour dispersed}\\
\Downarrow\hspace{28mm}\Downarrow\\
\text{eight-divisor arithmetic}
\quad
R_b^{\rm eff}\ge L^\eta .
\end{array}
}
\tag{19}
\]

Only after the dispersed side is reached is it useful to ask whether the
positive common-boundary theta structure or a legal operator retains enough
of the derivative colour to exploit (17).

## 7. Combine with the private-prime carrier barrier

On the concentrated side, the eight-divisor output can immediately be
refined by
\[
\texttt{five-root-eight-divisor-fully-coupled-carrier-barrier.md}.
\]

Thus any bounded-degree characteristic-zero carrier supporting a near-full
part of that output must be fully coupled at every one of the eight private
divisor boundaries.

Consequently the same-b concentrated branch has the exact arithmetic
frontier
\[
\boxed{
\text{common }(d_*,b_*)
\to
\text{eight private divisor directions}
\to
\text{only fully-coupled exact carriers can remain rich}.
}
\tag{20}
\]

## 8. Correct generic p-score-unit routing

Combining the existing low-center five-root payment with the present
high-center colour split gives the supplier-side routing

\[
\boxed{
\begin{array}{c}
\text{generic p-score-unit heavy derivative}\\
\Downarrow\\
\text{low center load}
\quad\text{or}\quad
\text{high center load}\\
\Downarrow\hspace{27mm}\Downarrow\\
\text{five-root paid}
\quad
\begin{cases}
\text{same-b concentration}\to\text{eight-divisor arithmetic},\\
\text{b-dispersion on one fixed outer pair}.
\end{cases}
\end{array}
}
\tag{21}
\]

This removes one more ambiguity from the high-load branch:

* the arithmetic concentrated sector is now separated before any two-port
  spectral argument;
* the genuinely unresolved high-load sector may be assumed to have
  polynomial effective support in the **actual one-port derivative value**
  across the attached centers.

That dispersed fixed-outer derivative family is the next high-center
supplier residual.
