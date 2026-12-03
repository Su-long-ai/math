# C01 checkpoint — dual-prime CRT zero-curl rectangles are exactly one integer-Fourier Schatten-fourth moment

**Status: PROVED exact operator identity + sharp support-only obstruction. Scalar eighth remains OPEN.**

Main now supplies a genuine doubly marked positive source with two independent
root-scale primes
\[
p\mid t,\qquad q\mid h,\qquad p\nmid h,\qquad q\nmid t,
\]
and a frozen physical CRT score array in which each occupied cell contains
at most one actual unordered pair of distinct roots.  Every row and every
column is a matching of physical roots.

Choose deterministic additive CRT residue lifts
\[
a_i\equiv i\pmod p,\ a_i\equiv0\pmod q,
\qquad
b_j\equiv0\pmod p,\ b_j\equiv j\pmod q,
\]
and for an occupied cell with exact integer pair score \(s_{ij}\) define
\[
\boxed{
L_{ij}=\frac{s_{ij}-a_i-b_j}{pq}\in\mathbb Z.
}
\tag{1}
\]

For any four occupied corners,
\[
s_{ij}-s_{ij'}-s_{i'j}+s_{i'j'}=0
\]
is equivalent to
\[
\boxed{
L_{ij}-L_{ij'}-L_{i'j}+L_{i'j'}=0.
}
\tag{2}
\]

This checkpoint gives the exact operator form of (2).

Let \(w_{ij}\) be arbitrary complex physical coefficients supported on the
occupied cells and define, for one **ordinary integer Fourier variable**
\(\beta\in\mathbb T=\mathbb R/\mathbb Z\),
\[
\boxed{
A_\beta(i,j)=w_{ij}\,e(\beta L_{ij}).
}
\tag{3}
\]

Then
\[
\boxed{
\int_{\mathbb T}\|A_\beta\|_{S_4}^4\,d\beta
=
\sum_{\substack{i,i',j,j'\\
L_{ij}-L_{ij'}-L_{i'j}+L_{i'j'}=0}}
w_{ij}\overline{w_{i'j}}
\overline{w_{ij'}}w_{i'j'}.
}
\tag{4}
\]

For nonnegative physical weights, (4) is exactly the weighted zero
mixed-carry rectangle mass.

Crucially, this uses **one** legitimate Fourier variable attached to the
actual integer lift.  The primes \(p,q\) are physical marks chosen before
the rectangle expansion; they are not two post-hoc character projectors.

The matching support gives the immediate Schur bound
\[
\boxed{
\int_{\mathbb T}\|A_\beta\|_{S_4}^4\,d\beta
\le
R\,C\,
\sum_{i,j}|w_{ij}|^2,
}
\tag{5}
\]
where
\[
R=\sup_i\sum_j|w_{ij}|,
\qquad
C=\sup_j\sum_i|w_{ij}|.
\tag{6}
\]

For unit coefficients on the selected physical cells,
\[
R\le\Delta_{\rm row},\qquad
C\le\Delta_{\rm col},
\]
and because every row and column is a matching on the \(n\) physical roots,
\[
\Delta_{\rm row},\Delta_{\rm col}\le n/2.
\]
Thus if \(E\) cells are occupied,
\[
\boxed{
\mathcal R_0
\le
\frac{n^2}{4}E.
}
\tag{7}
\]

This support-only estimate is essentially sharp on the exact
common-translate structure already forced by main: two fixed \(p\)-rows
whose exact score difference is one common integer \(h\) have
\[
L_{ij}-L_{i'j}=\text{constant}
\]
on every common \(q\)-column.  Hence **every pair of such columns forms a
zero-curl rectangle**.  A \(K\)-column translated clique therefore contains
\[
K^2
\]
ordered zero-curl column pairs (up to the diagonal/orientation convention),
despite every row and column being a genuine physical matching.

So the dual-prime CRT reduction has now removed cell multiplicity and
identified the exact remaining operator, but matching sparsity alone cannot
close it.

The next theorem must break this coherent two-row block with actual cubic
physical information: a signed native character, a voltage/return label,
or an arithmetic restriction on the integer lift sequence.  Further CRT
cell sparsification cannot help.

---

## 1. Exact Schatten expansion

By definition,
\[
\|A_\beta\|_{S_4}^4
=
\operatorname{Tr}\bigl((A_\beta A_\beta^*)^2\bigr)
=
\sum_{i,i'}
\left|
\sum_j A_\beta(i,j)\overline{A_\beta(i',j)}
\right|^2.
\]

Expanding the square,
\[
\begin{aligned}
\|A_\beta\|_{S_4}^4
={}&
\sum_{i,i',j,j'}
w_{ij}\overline{w_{i'j}}
\overline{w_{ij'}}w_{i'j'}\\
&\times
e\!\left(
\beta[
L_{ij}-L_{i'j}-L_{ij'}+L_{i'j'}
]
\right).
\end{aligned}
\tag{8}
\]

Integer Fourier orthogonality gives
\[
\int_{\mathbb T}e(\beta m)\,d\beta
=
1_{m=0},
\qquad m\in\mathbb Z.
\tag{9}
\]

Substituting (9) into (8) proves (4).

No finite-field reduction of \(L_{ij}\) occurs.

---

## 2. Why the Fourier coordinate is legitimately physical

The array construction starts from exact physical pair scores
\[
s_{ij}=P(x)+P(y)\in\mathbb Z
\]
and fixed physical marks \(p,q\).  Equation (1) is an exact integer
coordinate of that already-selected physical cell.

For a fixed \(p,q\), changing the arbitrary CRT lift convention
\[
a_i\mapsto a_i+pq\,u_i,
\qquad
b_j\mapsto b_j+pq\,v_j
\]
changes
\[
L_{ij}\mapsto L_{ij}-u_i-v_j.
\tag{10}
\]

Therefore
\[
A_\beta(i,j)
\mapsto
e(-\beta u_i)\,
A_\beta(i,j)\,
e(-\beta v_j),
\tag{11}
\]
which is left/right diagonal unitary conjugation.

Hence
\[
\boxed{
\|A_\beta\|_{S_4}
\text{ is independent of the chosen additive CRT lifts.}
}
\tag{12}
\]

This is the correct gauge invariance: the integer curl (2), not the
individual \(L_{ij}\), is intrinsic.

---

## 3. Weighted Schur bound

For every \(\beta\),
\[
|A_\beta(i,j)|=|w_{ij}|.
\]

Schur's test gives
\[
\|A_\beta\|_{2\to2}^2
\le
\left(\sup_i\sum_j|w_{ij}|\right)
\left(\sup_j\sum_i|w_{ij}|\right)
=
RC.
\tag{13}
\]

Also
\[
\|A_\beta\|_{S_2}^2
=
\sum_{i,j}|w_{ij}|^2.
\tag{14}
\]

For singular values \(\sigma_k\),
\[
\sum_k\sigma_k^4
\le
(\max_k\sigma_k^2)\sum_k\sigma_k^2.
\]
Thus
\[
\|A_\beta\|_{S_4}^4
\le
\|A_\beta\|_{2\to2}^2
\|A_\beta\|_{S_2}^2
\le
RC\sum_{i,j}|w_{ij}|^2.
\tag{15}
\]

Integrating proves (5).

This weighted form is the one to use when the original scalar/pad
coefficients are inserted.  One must compute \(R,C\) from those actual
weights; replacing them by unweighted degrees is only a fallback.

---

## 4. Unit-weight physical matching bound

After the main CRT sparsification, one occupied cell is one actual
unordered pair of distinct physical roots.

In a fixed row, occupied cells form a matching of the \(n\) roots, so
\[
\deg_{\rm row}(i)\le\lfloor n/2\rfloor.
\]
The same holds in every column.

For unit coefficients,
\[
R\le n/2,\qquad C\le n/2,
\qquad
\sum|w_{ij}|^2=E.
\]
Equation (7) follows.

Also
\[
E\le \frac n2\cdot O(p)
=
n^{2+o(1)}
\]
at root-scale \(p\asymp n\), so the purely support-based per-\((p,q)\)
bound may still be as large as
\[
n^{4+o(1)}.
\]

That is not enough by itself after summing the physical prime bank.

---

## 5. The common-translate clique is an exact sharpness model

Fix two distinct \(p\)-rows \(i,i'\) corresponding to the two score planes
in the main common-translate construction.  Let \(J\) be a set of common
\(q\)-columns such that the exact pair scores satisfy
\[
s_{ij}-s_{i'j}=h
\qquad(j\in J)
\tag{16}
\]
for one fixed nonzero integer \(h\).

Using (1),
\[
\begin{aligned}
h
&=
(a_i-a_{i'})
+pq(L_{ij}-L_{i'j}),
\end{aligned}
\]
because the same \(b_j\) cancels.

Therefore
\[
\boxed{
L_{ij}-L_{i'j}
=
\frac{h-(a_i-a_{i'})}{pq}
=:\ell_0
}
\tag{17}
\]
is independent of \(j\).

For any \(j,j'\in J\),
\[
L_{ij}-L_{ij'}-L_{i'j}+L_{i'j'}
=
\ell_0-\ell_0
=
0.
\tag{18}
\]

Thus all ordered column pairs produce zero-curl rectangles:
\[
\boxed{
\mathcal R_0(i,i';J)=|J|^2
}
\tag{19}
\]
for unit weights, including the diagonal pairs; the off-diagonal count is
\(|J|(|J|-1)\).

Equivalently, on the two selected rows,
\[
A_\beta(i,j)
=
e(\beta\ell_0)
\frac{w_{ij}}{w_{i'j}}
A_\beta(i',j)
\]
when the coefficient ratios also align.  For equal unit weights the two
rows are exactly proportional for every \(\beta\).

This shows why the matching hypothesis cannot yield a better universal
power: the forced physical extremizer already contains coherent
rank-one two-row blocks.

---

## 6. Relation to fixed exact-shift dispersion

C02 proves that for a fixed four-root base record and one exact pair-score
shift \(\tau\), the target record degree is only \(M^{o(1)}\), and globally
one fixed \(\tau\)-slice has fourth-scale mass.

That theorem does not contradict (19).

The translated clique uses many distinct exact base scores \(s_{ij}\), while
the same **vertical** shift \(h\) is repeated across different columns.  In
the two-row array, the variable base state changes with \(j\).

So another fixed-\(\tau\) local fibre theorem cannot remove the coherent
two-row block.  A closing argument must couple the different base columns.

---

## 7. Exact next target

The dual-prime reduction has now reached a faithful operator statement.

The unresolved object is a family of matrices
\[
A_\beta
=
\bigl(w_{ij}e(\beta L_{ij})\bigr)
\]
on a support whose rows/columns are true root matchings and whose dangerous
subblocks are genuine common integer translates.

Useful closing routes must add information which varies across the
translated columns, for example:

1. the native A03 split-product character of the actual pair states;
2. a B04/B09 voltage/quotient label that is already physical before the
   rectangle square;
3. an arithmetic theorem showing that a cubic physical common translate
   cannot support the required coherent weighted column sequence at the
   super-fifth scale.

What is no longer useful:

- further reducing CRT cell occupancy;
- another row/column matching theorem;
- adding independent \(p\)- and \(q\)-characters after the positive
  rectangle has been formed.

No global STATUS.md or HANDOFF.md edit is made.
