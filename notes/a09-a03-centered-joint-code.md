# A09 × A03 — maximal outer-shift dispersion upgrades the centered joint code to \(n^{6-o(1)}\)

Status: **PROVED cross-workstream integration**.

This note combines A09 checkpoint 7 with A03 checkpoint 5.  It improves the
current exact colored code by a full power of \(n\).

## 1. A09 input: almost unique outer moment shifts

A09 checkpoint 7 proves that, after trimming a power-smaller set of popular
outer pair-pairs, there remains a family
\[
\mathcal P_{\rm pop}
\]
of size
\[
|\mathcal P_{\rm pop}|=n^{4-o(1)}
\tag{1}
\]
such that:

1. every \(U=(U_0,U_1)\in\mathcal P_{\rm pop}\) has
   \[
   k_U=|N(U_0)\cap N(U_1)|=n^{2-o(1)};
   \tag{2}
   \]
2. its outer moment shift
   \[
   \sigma(U)=(\Delta t,\Delta h,\Delta q)
   \tag{3}
   \]
   is nonresonant;
3. the multiplicity of every surviving shift among
   \(\mathcal P_{\rm pop}\) is
   \[
   n^{o(1)}.
   \tag{4}
   \]

Equivalently,
\[
\#\sigma(\mathcal P_{\rm pop})=n^{4-o(1)}.
\tag{5}
\]

The key input is the hereditary physical pair-moment energy theorem
\[
E_+(\Phi(\mathcal U))\le n^{4+o(1)}
\]
proved by adapting Jing--Wu and removing the ruling-line loss.

## 2. A03 input: every popular fan has \(n^{2-o(1)}\) centered values

A03 checkpoint 5 defines, on a rectangle inside one popular outer fan,
the centered mixed-resultant label
\[
W_\square.
\]
For a fixed nonresonant outer pair \(U\),
\[
W_\square
=
-\xi_U\,[\Theta(V_1)-\Theta(V_0)],
\qquad
\xi_U\ne0.
\tag{6}
\]

A03 proves that the global exact \(\Theta\)-difference fibre is
\(M^\eta n^2\).  Since one fan contains
\[
k_U^2=n^{4-o(1)}
\]
ordered inner-neighbor pairs, it follows that:

- every fixed \(W_\square\) has at most
  \[
  n^{2+o(1)}
  \tag{7}
  \]
  rectangles in that fan;
- the fan attains at least
  \[
  n^{2-o(1)}
  \tag{8}
  \]
  exact centered \(W_\square\)-values;
- its centered energy is at most
  \[
  n^{6+o(1)}.
  \tag{9}
  \]

## 3. Joint support is \(n^{6-o(1)}\)

Choose one popular outer pair
\[
U_\sigma
\]
for each distinct surviving shift
\[
\sigma\in\sigma(\mathcal P_{\rm pop}).
\]
By (5), there are
\[
n^{4-o(1)}
\]
such shifts.

For each selected \(U_\sigma\), equation (8) supplies
\[
n^{2-o(1)}
\]
values of \(W_\square\).  Different shifts give different ordered tuples
\[
(\sigma,W_\square).
\]
Therefore
\[
\boxed{
\#\{(\Delta t,\Delta h,\Delta q,W_\square)
\text{ attained on genuine popular rectangles}\}
\ge
n^{6-o(1)}.
}
\tag{10}
\]

This improves A03 checkpoint 5's previous \(n^{5-o(1)}\) joint support.

## 4. Joint fixed-value fibre and energy

For a fixed surviving shift \(\sigma\), there are only
\[
n^{o(1)}
\]
popular outer pair-pairs realizing it by (4).

For each such outer pair, a fixed \(W_\square\) has
\(n^{2+o(1)}\) rectangles by (7).  Hence globally on the retained popular
family,
\[
\boxed{
N(\sigma,W_\square)\le n^{2+o(1)}.
}
\tag{11}
\]

The retained rectangle mass is
\[
\sum_{\sigma,W}N(\sigma,W)
=
n^{8-o(1)}.
\tag{12}
\]
Thus
\[
\boxed{
\sum_{\sigma,W}N(\sigma,W)^2
\le
n^{10+o(1)}.
}
\tag{13}
\]

This improves the previous A03 \(n^{11+o(1)}\) joint-energy upper by one
full power of \(n\).

## 5. Interpretation

The exact centered/root-level code is now almost optimally dispersed in the
outer shift coordinate:

- \(n^{4-o(1)}\) outer shifts;
- \(n^{2-o(1)}\) centered values per selected shift;
- \(n^{6-o(1)}\) joint exact values;
- at most \(n^{2+o(1)}\) rectangles per joint value;
- \(n^{10+o(1)}\) joint energy.

The remaining obstruction cannot be a repeated exact
\((\Delta t,\Delta h,\Delta q,W_\square)\) label.

As A03 already observed, the missing ingredient is now genuinely
**cross-prime**: the real first-prime mark is local to records and does not
yet impose a residue/divisibility condition on \(W_\square\).
