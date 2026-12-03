# C03 checkpoint 20 — arbitrary sparse Jacobi restriction is false: cardinality/rainbow information cannot give the last cancellation

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED obstruction/audit for the current C01 incomplete Jacobi successor. Scalar eighth remains OPEN.

C01 has reduced one maximal-band carrier to a voltage-rainbow, full-label-rainbow, boundary-code-injective theta whose complete-field Jacobi phase is a non-power shifted ratio

\[
\chi\!\left(\frac{R(X-a)}{R(X-b)}\right),
\qquad a\ne b.
\]

The remaining physical coordinate set has size on the order of the root scale

\[
n\asymp \sqrt p.
\]

This checkpoint records a necessary warning stronger than a literature-level Paley heuristic:

> **there is no uniform power-saving character bound for an arbitrary \(n\)-point subset of the physical coordinate line, even when the complete rational character sum has Weil cancellation.**

Indeed, the positive-character level set itself has density \(1/2+O(p^{-1/2})\), so it contains far more than \(n\) points when \(p\asymp n^2\). Choosing any \(n\) of them makes the incomplete sum equal to \(n\).

Therefore no argument using only

- support cardinality;
- injectivity of edge labels;
- rainbow full labels;
- rainbow exact voltages;
- injectivity of an *unrelated* boundary code

can close the Jacobi restriction.

The boundary/full-label package must enter through an **algebraic relation to the Jacobi coordinate** or through a genuine energy/covering theorem that forbids concentration inside one character level set.

## 1. Complete non-power Jacobi kernel

Let

\[
\chi
\]

be the quadratic character of \(\mathbf F_p\), and let

\[
F(X)
=
\frac{R(X-a)}{R(X-b)}
\]

be the current shifted-ratio rational function on a nondegenerate C01 trace coordinate, with \(a\ne b\).

C01 has already removed the only algebraic power/identity branch, so \(F\) is not a square in \(\overline{\mathbf F_p}(X)\).

By the standard Weil bound for multiplicative character sums of a fixed-degree non-power rational function,

\[
\boxed{
\left|
\sum_{x\in\mathbf F_p\setminus\mathcal P}
\chi(F(x))
\right|
\ll_R
\sqrt p,
}
\tag{1}
\]

where \(\mathcal P\) is the \(O_R(1)\) pole/zero exceptional set.

This is the complete-field cancellation already used by C01.

## 2. The positive character level has density one half

On the regular set

\[
\Omega
=
\mathbf F_p\setminus
\{x:F(x)=0,\infty\},
\]

let

\[
N_+
=
\#\{x\in\Omega:\chi(F(x))=1\},
\]

\[
N_-
=
\#\{x\in\Omega:\chi(F(x))=-1\}.
\]

Then

\[
N_++N_-
=
p-O_R(1),
\tag{2}
\]

while (1) gives

\[
N_+-N_-
=
O_R(\sqrt p).
\tag{3}
\]

Hence

\[
\boxed{
N_+
=
\frac p2+O_R(\sqrt p).
}
\tag{4}
\]

Similarly

\[
N_-
=
\frac p2+O_R(\sqrt p).
\]

Thus either character sign occurs on a positive-density subset of the field.

## 3. At the live scale there are many more positive points than physical roots

The genuine first-prime scale is

\[
p=n^{2+o(1)}.
\]

Therefore

\[
N_+
=
n^{2+o(1)}/2,
\]

whereas the physical root-supported coordinate set has cardinality only

\[
O(n).
\]

For sufficiently large \(n\),

\[
\boxed{
N_+\gg n.
}
\tag{5}
\]

Choose any subset

\[
S\subseteq
\{x:\chi(F(x))=1\}
\]

with

\[
|S|=n.
\]

Then

\[
\boxed{
\left|
\sum_{x\in S}\chi(F(x))
\right|
=
n.
}
\tag{6}
\]

So no bound of the form

\[
\left|
\sum_{x\in S}\chi(F(x))
\right|
\le
n^{1-\delta}
\]

can hold uniformly over arbitrary \(n\)-point subsets \(S\).

This remains true although the **complete** sum has square-root cancellation.

## 4. Injective auxiliary labels do not change the obstruction

Suppose one decorates every \(x\in S\) by a distinct auxiliary label

\[
\mathfrak B(x)
\]

in an arbitrarily large label set.

Then the map

\[
x\mapsto\mathfrak B(x)
\]

is injective, but the character sum (6) is unchanged.

Therefore the abstract facts

\[
\mathfrak B(x)\ne\mathfrak B(y)
\quad(x\ne y)
\]

or

\[
\text{all full labels / edge voltages are rainbow}
\]

cannot by themselves imply cancellation.

For C01's actual theta, the boundary code

\[
\mathfrak B
=
(\Delta\Psi,\Delta\Sigma,\Delta\Tau)
\]

must be used through a **specific algebraic dependence**

\[
x
\longleftrightarrow
\mathfrak B
\]

or a collision-energy theorem, not merely through its injectivity.

## 5. The same warning applies to exact-shift Sidon information

C01's current two-center book theorem gives an exact-shift Sidon/near-injective property.

That is valuable structural information, but a one-dimensional character sign can still be constant on a large set whose elements are all distinct and whose auxiliary shift labels are distinct.

Thus

\[
\boxed{
\text{distinct shifts}
\not\Rightarrow
\text{character cancellation}.
}
\tag{7}
\]

To use the shift theorem analytically, one needs the shift coordinate to enter the character kernel itself, or a higher-order energy relation that forces the physical support to sample many character signs.

## 6. Relation to known character-sum barriers

This elementary obstruction is consistent with the classical landscape:

- Burgess-type bounds exploit intervals, progressions, boxes, or other structured supports;
- general character cancellation on arbitrary medium-size subsets is not available;
- Paley-type problems ask for cancellation on substantially broader arbitrary-set configurations and are well beyond plain Weil completion.

The present checkpoint does **not** claim that C01's physical theta is an arbitrary subset. It proves that the extra physical codes must be used essentially if one wants to show otherwise.

## 7. What a valid successor must prove

A sufficient next theorem must have at least one of the following forms.

### A. Algebraic parameterization

Show that after fixing the neighboring turn/full-label data, the Jacobi coordinate \(x\) is a bounded-degree rational function of one boundary-code coordinate, and that the admissible boundary-code values form a complete/long enough algebraic fibre on which Weil/Burgess applies.

### B. Character-level anti-concentration

Show directly that, on the physical theta,

\[
\#\{e:\chi(F(x_e))=1\}
\]

and

\[
\#\{e:\chi(F(x_e))=-1\}
\]

cannot differ by a power-scale amount, using exact carry/lift/boundary relations.

### C. Higher-order signed energy

Avoid a one-variable incomplete sum and keep two or more physical coordinates until a complete-field Deligne/Weil sum is available. The current cross-affine-center wedge from C03 checkpoint 19 is a natural carrier for such a two-variable completion.

## 8. C03 decision

**REFUTED AS A STRATEGY**

> “The theta is rainbow / boundary-code-injective / voltage-distinct, so apply complete-field Weil to the sparse Jacobi coordinate.”

This implication is false.

**STILL VIABLE**

> Use the boundary/full-label coordinates to prove that the physical support is an algebraically controlled subset rather than an arbitrary sparse mask, or keep a second variable and complete in that variable.

The preferred C03 successor is C: retain the cross-affine-center pair from checkpoint 19 and search for a two-variable character kernel before projecting to one Jacobi coordinate.