# C03 checkpoint 09 — anatomy of one coarse B03 label across projected defects

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exact coarse-state parameterization. Scalar eighth remains OPEN. **Concurrent strengthening:** C04 checkpoint 07 proves that for the deterministic canonical single full label ((a,U,V)), fixed ((p,t)) and the off-diagonal-capable branch (a\ne1,U\ne0), the entire anchor-free physical fibre is (M^{o(1)}) via a positive-definite norm equation. Thus §§7–10 below remain useful for arbitrary representatives, while the canonical multiplicity problem itself is now stronger than the per-(h) bound proved here.

Checkpoint 08 showed that C04 needs a genuinely coarse shared state: a fine canonical pair-code is too informative because it fixes the projected defect \(h\). The natural candidate is one B03 full label
\[
\sigma=(k,m,U,V)
\]
at fixed first prime \(p\) and exact nonzero level
\[
D=pK.
\]

This checkpoint solves the internal algebra of one such coarse state on the generic p-unit branch. It does **not** prove that the global state degree is subpower. Instead it identifies exactly how a coarse state can meet many projected defects:

- labels with \(k=m\) or \(U=0\) fix \(h\) and cannot contribute to the \(h\ne h'\) off-diagonal;
- every genuinely off-diagonal label has \(k\ne m\) and \(U\ne0\);
- for such a label, the four chord invariants \((j,j',q,q')\) are explicit affine functions of \(h\);
- each fixed \(h\) has at most four physical records;
- the canonical residue slope, hence the cofactor phase, is fixed throughout the coarse state;
- any large \(h\)-support is therefore forced into canonical **lift** spread, not phase spread.

This converts the unresolved cross-anchor degree into a one-dimensional exact lift-line problem.

## 1. Coarse B03 equations

For one four-root transition write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w].
\]

Fix a primitive B03 direction \((k,m)\) and exact lifts
\[
\boxed{
U=\frac{kj-mj'}p,
\qquad
V=\frac{kq'-mq}p.
}
\tag{1}
\]

The exact scalar level is
\[
\boxed{
D=jq-j'q'=pK\ne0.
}
\tag{2}
\]

In the C02 projected orientation,
\[
\boxed{
h=j-j'.
}
\tag{3}
\]

Work on the cleaned p-unit branch
\[
p\nmid jj'qq'.
\]
Then the direction congruences force \(p\nmid km\) as well.

## 2. Degenerate coarse directions cannot carry the projected off-diagonal

### 2.1 The case \(k=m\)

Equation (1) gives
\[
pU=k(j-j')=kh.
\]
Hence
\[
\boxed{
h=\frac{pU}{k}
}
\tag{4}
\]
is fixed by the coarse state.

Therefore one state with \(k=m\) is incident to only one projected defect \(h\) and contributes nothing to the same-\(D\), different-\(h\) codegree.

### 2.2 The case \(U=0\)

Assume \(k\ne m\) but
\[
U=0.
\]
Then
\[
kj=mj'.
\]
Using (2) and the second lift equation,
\[
\begin{aligned}
D
&=jq-j'q'\\
&=
-\frac{j'}k(kq'-mq)\\
&=
-\frac{pVj'}k.
\end{aligned}
\]
Thus
\[
j'=-\frac{kK}{V},
\qquad
j=-\frac{mK}{V},
\]
and
\[
\boxed{
h=\frac{(k-m)K}{V}.
}
\tag{5}
\]

Because \(K\ne0\), this branch necessarily has \(V\ne0\).

Again \(h\) is fixed by the coarse label and exact level. Hence \(U=0\) cannot support a projected off-diagonal pair.

Therefore every coarse state actually contributing to
\[
h\ne h'
\]
must satisfy
\[
\boxed{
k\ne m,\qquad U\ne0.
}
\tag{6}
\]

## 3. On the live branch, \(h\) determines all four chord invariants

Assume (6).

From
\[
j-j'=h,
\qquad
kj-mj'=pU,
\]
solve
\[
\boxed{
j(h)=\frac{pU-mh}{k-m},
\qquad
j'(h)=\frac{pU-kh}{k-m}.
}
\tag{7}
\]

Now use
\[
jq-j'q'=pK,
\qquad
-mq+kq'=pV.
\]
The determinant of this \(2\times2\) system is
\[
kj-mj'=pU\ne0.
\]
Hence
\[
\boxed{
q(h)=\frac{kK+Vj'(h)}U,
}
\tag{8}
\]
\[
\boxed{
q'(h)=\frac{mK+Vj(h)}U.
}
\tag{9}
\]

Thus
\[
\boxed{
(k,m,U,V,K,h)
\longmapsto
(j,j',q,q')
}
\tag{10}
\]
is single-valued on the live off-diagonal branch.

All four invariants are affine functions of \(h\).

## 4. Fixed projected defect has absolute physical fibre at most four

For a cubic polynomial and one nonzero chord gap \(j\), the divided difference
\[
P[y+j,y]
\]
is a genuine quadratic polynomial in the base endpoint \(y\).

Therefore prescribed
\[
(j,q)
\]
has at most two ordered physical chord lifts. The same holds for
\[
(j',q').
\]

By (10), fixed
\[
(p,K,k,m,U,V,h)
\]
determines both chord-invariant pairs. Hence
\[
\boxed{
\#\{\text{physical records with fixed }
(p,K,k,m,U,V,h)\}
\le4.
}
\tag{11}
\]

This is an anchor-free **per-projected-vertex** fibre theorem.

It is not the C04 hypothesis
\[
|\{h:a_{\sigma h}>0\}|\le\Delta.
\]
A single coarse state may still meet linearly many different \(h\)'s, each with \(O(1)\) physical multiplicity. This is exactly why the old global \(4n\) B03 bound does not imply \(\Delta=4\).

## 5. Canonical slope is fixed throughout one coarse state

Let
\[
a\in\{1,\dots,p-1\}
\]
be the canonical residue slope
\[
j\equiv a j'\pmod p.
\]

From
\[
kj\equiv mj'\pmod p
\]
and \(p\nmid kj'\),
\[
\boxed{
a\equiv mk^{-1}\pmod p.
}
\tag{12}
\]

Thus \(a\), and therefore the B01/C01 cofactor phase
\[
\lambda=a-a^{-1},
\]
is constant on the whole coarse state.

Consequently a high-degree coarse state is **not phase-rich** internally. Its only possible useful spread is in exact lift/anchor coordinates.

## 6. Exact relation between a coarse direction and the canonical lift line

Write the exact integer decomposition
\[
\boxed{
m=ka+ps,
\qquad s\in\mathbf Z.
}
\tag{13}
\]

Let the first canonical representative be \((1,a)\), with exact lifts
\[
A_0=\frac{j-aj'}p,
\qquad
B_0=\frac{q'-aq}p.
\tag{14}
\]

Using (1) and (13),
\[
\boxed{
U=kA_0-sj',
}
\tag{15}
\]
\[
\boxed{
V=kB_0-sq.
}
\tag{16}
\]

Therefore
\[
\boxed{
A_0(h)=\frac{U+s\,j'(h)}k,
}
\tag{17}
\]
\[
\boxed{
B_0(h)=\frac{V+s\,q(h)}k.
}
\tag{18}
\]

The second canonical representative is \((1,a-p)\), so
\[
A_1-A_0=j',
\qquad
B_1-B_0=q.
\tag{19}
\]

All canonical lift coordinates are therefore affine functions of \(h\).

## 7. Noncanonical representative: h-spread forces first-lift spread

If
\[
s\ne0,
\]
then by (7) and (17),
\[
A_0(h)
\]
has nonzero slope
\[
-\frac{s}{k-m}.
\]

Hence
\[
\boxed{
h\mapsto A_0(h)
\text{ is injective}.
}
\tag{20}
\]

So a coarse state incident to \(R\) distinct projected defects automatically realizes \(R\) distinct canonical first lifts \(A_0\).

No loss, divisor bound or asymptotic estimate is involved.

## 8. Canonical representative: h-spread forces second-lift/gap spread

If
\[
s=0,
\]
then
\[
m=ka.
\]
Since \((k,m)\) is primitive,
\[
|k|=1.
\]

Equations (15)--(18) show that
\[
A_0,\ B_0
\]
are fixed throughout the coarse state.

But (7) gives injective variation of
\[
j'(h),
\]
and by (19)
\[
\boxed{
A_1-A_0=j'(h).
}
\tag{21}
\]

Therefore \(R\) distinct defects give \(R\) distinct second-lift differences.

This is exactly the fixed-canonical-line / second-lift-rich branch already visible in C04's carry trichotomy.

## 9. Exact global dichotomy for one coarse state

For one fixed
\[
(p,K,k,m,U,V)
\]
that contributes to the projected off-diagonal, let
\[
\mathcal H_\sigma
=
\{h:\text{the coarse state is physically realized at }h\}.
\]

Then:

1. every \(h\in\mathcal H_\sigma\) has at most four physical records;
2. the canonical phase is constant on \(\mathcal H_\sigma\);
3. if the coarse representative is noncanonical (\(s\ne0\)),
   \[
   |\{A_0(h)\}|
   =
   |\mathcal H_\sigma|;
   \]
4. if it is canonical (\(s=0\)),
   \[
   |\{A_1(h)-A_0\}|
   =
   |\mathcal H_\sigma|.
   \]

Thus
\[
\boxed{
\text{large coarse-state degree}
\Longrightarrow
\text{equally large exact canonical lift spread}.
}
\tag{22}
\]

The unresolved cross-anchor factor is now an exact one-dimensional lift-line multiplicity, not a vague anchor count.

## 10. Consequence for C04

C04's abstract \(\Delta\)-lemma still cannot take
\[
\Delta=4
\]
globally: equation (11) controls physical multiplicity **per \(h\)**, not the number of \(h\)'s.

But checkpoint 08 says the correct alternative is to retain the fine lift coordinate before the positive coarsening. Equation (22) supplies exactly that coordinate.

Therefore the next valid global route is:

- low-degree coarse states: use the positive C04 codegree lemma directly;
- high-degree coarse states: do **not** sum their many \(h\)'s positively; Fourier/Hilbert analyze the injective lift parameter \(A_0\) or \(A_1-A_0\) first.

This avoids both invalid extremes:
- deleting the off-diagonal by using the full pair-code as common state;
- paying an \(O(n)\) cross-anchor factor by summing the coarse state absolutely.

## 11. Updated successor

For the **canonical** state, do not spend further effort on pointwise/global fibre counting: C04 checkpoint 07 supplies the (M^{o(1)}) global physical fibre whenever the state can connect distinct projected defects. The unresolved interface is reverse charging/coarsening: interactions carrying different canonical labels are part of the original positive off-diagonal and cannot be discarded.

For noncanonical coarse representations, the lift-line parameterization above remains an exact diagnostic.

The valid next operator question is therefore to keep the canonical single-label coordinate before the positive label coarsening, or prove a bounded/subpower reverse charge from each original off-diagonal pair to a compatible shared coarse label. A bare Fourier transform of the lift coordinate is not sufficient unless a genuine physical conjugate phase is retained.

The earlier exploratory target was to build the weighted coarse-state incidence operator on the residual \(GH<n\) box and Fourier transform the one-dimensional lift coordinate supplied by (20) or (21).

A falsifiable target is a square-function estimate of the form
\[
\sum_\xi
\left\|
\sum_{h\in\mathcal H_\sigma}
a_{\sigma,h}
e(\xi L_\sigma(h))
\right\|^2
\]
with the genuine row amplitudes retained, where \(L_\sigma(h)\) is the injective canonical lift coordinate.

If the zero Fourier mode saturates this estimate, identify the corresponding positive lift-line energy and feed it to the C01 exact-\(K\) determinant relation
\[
K=A_0B_1-A_1B_0.
\]

No further pointwise fibre theorem is needed inside one coarse state.