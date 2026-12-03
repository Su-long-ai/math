# C02 checkpoint — many exact zero-curl rectangles do not force a large additive-rank-one CRT submatrix

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED abstract sharpness/no-go for a matrix-only inverse. This is deliberately not a cubic-score construction. Scalar eighth remains OPEN.

The canonical dual-prime source is a sparse/physical CRT matrix with

- at most one selected pair per cell;
- every row and column a matching of the physical roots;
- exact integer lifts
  \[
  L_{ij}=\frac{s_{ij}-a_i-b_j}{pq};
  \]
- zero-curl rectangles
  \[
  L_{ij}-L_{ij'}-L_{i'j}+L_{i'j'}=0.
  \]

A natural successor after the C02 root-private clique packing is to hope:

> \(N^{3+\delta}\) zero additive \(2\times2\) minors force a polynomial-size
> submatrix on which
> \[
> L_{ij}=r_i+c_j
> \]
> identically.

That is false from CRT geometry, one-cell occupancy and row/column root
matching alone.

For every fixed
\[
0<\delta<1
\]
there are arbitrarily large \(N\), an \(N\times N\) one-pair-per-cell
array using only \(2N\) abstract physical roots, and exact integer CRT
scores with:

\[
\boxed{
\#\{\text{proper zero-curl rectangles}\}
\asymp N^{3+\delta};
}
\tag{1}
\]

every row and every column is a perfect matching of the \(2N\) roots;

every proper horizontal record has
\[
p\mid t,\qquad q\nmid t,
\]
and every proper vertical record has
\[
q\mid h,\qquad p\nmid h;
\tag{2}
\]

but for a sufficiently large constant
\[
k=k(\delta)
\]
the lift matrix contains **no**
\[
k\times k
\]
additive-rank-one submatrix.

Thus the observed \(K_{2,L}\) common-translate books need not coalesce into
a genuine many-row × many-column additive flat purely for combinatorial
reasons.

The missing input in this model is exactly the physical identity
\[
s_{ij}=P(x_{ij})+P(y_{ij})
\]
for one common cubic root set.  Any successful rank-one/carrier theorem must
use that identity (or an equivalent physical phase), not only the CRT
matrix axioms.

---

## 1. A full row/column root-matching support on only 2N roots

Take \(N\) odd and let the abstract physical root set be
\[
\mathcal A
=
\mathbf Z/N\mathbf Z\times\{0,1\}.
\tag{3}
\]

For every cell
\[
(i,j)\in(\mathbf Z/N\mathbf Z)^2
\]
put the unordered physical pair
\[
\boxed{
U_{ij}
=
\{(i+j,0),(i+2j,1)\}.
}
\tag{4}
\]

Because \(2\) is invertible modulo \(N\):

- for fixed row \(i\), both maps
  \[
  j\mapsto i+j,\qquad j\mapsto i+2j
  \]
  are injective;
- for fixed column \(j\), both maps
  \[
  i\mapsto i+j,\qquad i\mapsto i+2j
  \]
  are injective.

The two root types are disjoint.  Hence every row and column is a matching
on the \(2N\) roots.

Also two cells cannot contain the same unordered typed pair: equality of
both coordinates in (4) gives first \(j=j'\), then \(i=i'\).

So this is a complete \(N\times N\) one-pair-per-cell support satisfying
the same root-matching combinatorics as the canonical sparse CRT array.

---

## 2. Artificial exact CRT scores

Choose distinct primes
\[
p,q>N.
\]

Choose additive CRT representatives \(a_i,b_j\) satisfying
\[
a_i\equiv i\pmod p,\qquad a_i\equiv0\pmod q,
\]
\[
b_j\equiv0\pmod p,\qquad b_j\equiv j\pmod q.
\tag{5}
\]

Let
\[
Q=\lfloor N^{1-\delta}\rfloor.
\tag{6}
\]

Choose entries
\[
X_{ij}\in\{0,1,\ldots,Q-1\}
\]
and define the artificial exact score
\[
\boxed{
s_{ij}=a_i+b_j+pqX_{ij}.
}
\tag{7}
\]

Then the exact lift is simply
\[
L_{ij}=X_{ij}.
\tag{8}
\]

The score has the intended CRT residues:
\[
s_{ij}\equiv i\pmod p,\qquad
s_{ij}\equiv j\pmod q.
\tag{9}
\]

For a proper horizontal pair \(j\ne j'\),
\[
t=s_{ij}-s_{ij'}
\]
satisfies
\[
p\mid t,
\qquad
t\equiv j-j'\ne0\pmod q.
\tag{10}
\]
Thus
\[
p\mid t,\qquad q\nmid t.
\]

For a proper vertical pair \(i\ne i'\),
\[
h=s_{ij}-s_{i'j}
\]
satisfies
\[
q\mid h,
\qquad
h\equiv i-i'\ne0\pmod p.
\tag{11}
\]
Thus
\[
q\mid h,\qquad p\nmid h.
\]

So the exact transverse-divisibility typing is automatic for every proper
rectangle.

---

## 3. Random small-alphabet lifts have N^(3+delta) zero curls

Choose the \(X_{ij}\) independently and uniformly from
\[
[Q]=\{0,\ldots,Q-1\}.
\]

For a proper ordered rectangle
\[
(i,i';j,j')
\]
the zero-curl event is
\[
X_{ij}-X_{ij'}-X_{i'j}+X_{i'j'}=0,
\tag{12}
\]
equivalently
\[
X_1+X_4=X_2+X_3.
\]

The additive energy of the interval \([Q]\) is
\[
E^+([Q])
=
\sum_s r_{[Q]+[Q]}(s)^2
=
\frac{2Q^3+Q}{3}.
\tag{13}
\]
Therefore
\[
\boxed{
\Pr[(12)]
=
\frac{2}{3Q}+O(Q^{-3}).
}
\tag{14}
\]

There are
\[
N^4+O(N^3)
\]
proper ordered rectangles, so the expected number \(Z\) of zero-curl
rectangles satisfies
\[
\boxed{
\mathbf EZ
\asymp
\frac{N^4}{Q}
=
N^{3+\delta+o(1)}.
}
\tag{15}
\]

A standard overlap second-moment estimate gives concentration at this
scale.  Disjoint rectangles are independent.  Pairs sharing one cell are
\(O(N^6)\), pairs sharing two or more cells are \(O(N^5)\) apart from
identical orientations, and two nonidentical rectangle equations have
joint probability \(O(Q^{-2})\). Hence
\[
\operatorname{Var}Z
\ll
\frac{N^4}{Q}
+
\frac{N^6}{Q^2}
+
\frac{N^5}{Q^2}.
\tag{16}
\]
Since
\[
(\mathbf EZ)^2
\asymp
\frac{N^8}{Q^2},
\]
\[
\frac{\operatorname{Var}Z}{(\mathbf EZ)^2}
\to0.
\tag{17}
\]

Thus with probability \(1-o(1)\),
\[
\boxed{
Z\asymp N^{3+\delta}.
}
\tag{18}
\]

---

## 4. Yet no fixed large additive-rank-one square need exist

A \(k\times k\) submatrix is additive rank one when
\[
X_{ij}=r_i+c_j
\]
on all its cells, equivalently every \(2\times2\) additive minor is zero.

Fix \(k\) rows and \(k\) columns.

Once the first selected row and first selected column are exposed, all
remaining
\[
(k-1)^2
\]
entries are uniquely prescribed by additive rank one:
\[
X_{ij}=X_{i1}+X_{1j}-X_{11}.
\]

Whether the prescribed value lies in \([Q]\) or not,
\[
\boxed{
\Pr[\text{this }k\times k\text{ submatrix is additive rank one}]
\le
Q^{-(k-1)^2}.
}
\tag{19}
\]

There are at most
\[
N^{2k}
\]
choices of the row/column sets. Therefore
\[
\Pr[\exists\text{ additive-rank-one }k\times k]
\le
N^{2k}Q^{-(k-1)^2}.
\tag{20}
\]

Using
\[
Q=N^{1-\delta+o(1)},
\]
the right side tends to zero whenever
\[
\boxed{
(1-\delta)(k-1)^2>2k.
}
\tag{21}
\]

Choose any fixed \(k=k(\delta)\) satisfying (21).

Then with probability \(1-o(1)\):

- (18) holds;
- there is no additive-rank-one \(k\times k\) submatrix.

Hence deterministic arrays with both properties exist.

---

## 5. Why this is exactly the K_2,L threshold phenomenon

For a fixed row pair \((i,i')\), the differences
\[
X_{ij}-X_{i'j}
\]
take only \(O(Q)\) typical values over \(N\) columns.

So a typical value is repeated on about
\[
N/Q
=
N^{\delta+o(1)}
\tag{22}
\]
columns.

Thus the model naturally contains many
\[
K_{2,N^\delta}
\]
common-translate books, exactly as the canonical projection-order
obstruction does.

What fails is the next inference:
those many two-row books need not share a common column set or coalesce into
a \(k\times k\) additive flat.

The random small alphabet supplies the correct density of accidental
pairwise equalities while destroying higher common structure.

---

## 6. Scope

This construction preserves:

1. one-pair-per-cell support;
2. only \(2N\) abstract physical roots;
3. row and column root matching;
4. exact CRT score residues;
5. correct transverse divisibility (10)--(11);
6. \(N^{3+\delta}\) exact integer zero-curl rectangles;
7. the common-translate \(K_{2,N^\delta}\) scale.

It deliberately does **not** preserve
\[
\boxed{
s_{ij}=P(x)+P(y)
}
\tag{23}
\]
for the two roots stored in cell \((i,j)\).

Therefore it is not a counterexample to the scalar theorem or to a
cubic-specific carrier inverse.

It is a no-go for every argument whose only inputs are the CRT lift matrix,
cell uniqueness, row/column matching and rectangle count.

---

## 7. Consequence for C02

The C02 root-private clique packing remains useful: it converts the scalar
source to genuine physical same-level q-record cliques at constant loss.

But one should **not** now seek a purely matrix-theoretic theorem saying
that these books must combine into a large additive-rank-one submatrix.

The next successful step has to inspect the physical cubic content of the
cell:
\[
P(x)+P(y),
\]
or an already-retained non-coboundary phase derived from those roots.

This matches the canonical main warning that matching/Sidon CRT support is
insufficient; the present construction strengthens that warning to the
entire additive-rank-one-submatrix inverse.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
