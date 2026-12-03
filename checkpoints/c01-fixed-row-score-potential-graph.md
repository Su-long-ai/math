# C01 checkpoint — fixed original row and alternate score form a bounded-degree potential graph

**Status: PROVED physical state geometry. Scalar eighth remains OPEN.**

The current positive four-state estimate majorizes a fixed alternate score
plane by a Cartesian product
\[
S_C\times S_C
\]
of outer and inner pair potentials.  This is sharp if the original row is
forgotten, but it is highly non-sharp on one genuine A01 row.

Fix a good first prime \(p\), one original score-difference row
\[
g\ne0,
\]
and one alternate pair score
\[
C.
\]

A physical conditional record
\[
r=(x,y,z,w)
\]
in this cell satisfies
\[
P(x)-P(y)=g,
\qquad
P(z)-P(w)=g,
\tag{1}
\]
and, with
\[
U=(x,w),\qquad V=(y,z),
\]
\[
T(U)=T(V)=C.
\tag{2}
\]

Write
\[
A=\Phi(U),\qquad B=\Phi(V).
\]

Then the physical \((A,B)\)-incidence graph in the fixed \((g,C)\) cell has
absolute degree on both sides:
\[
\boxed{
\deg_A,\deg_B\le54.
}
\tag{3}
\]

Moreover if the modular row population is
\[
N_g=G,
\]
then the total number of physical conditional records in one fixed
\((g,C)\) cell is
\[
\boxed{
O_P(G).
}
\tag{4}
\]

Thus a small original row occupies a sparse bounded-degree graph inside the
ambient alternate-score Cartesian plane; it does not fill
\(S_C\times S_C\).

This is precisely the extra structure discarded by the current MPSS
rectangular majorant.

---

## 1. Fix (g,C,A)

Fix
\[
g,\ C,\ A.
\]

The outer alternate pair
\[
U=(x,w)
\]
must satisfy
\[
T(x,w)=C,
\qquad
\Phi(x,w)=A.
\]

The A01 pair-code theorem gives at most
\[
\boxed{6}
\tag{5}
\]
ordered residue pairs \(U=(x,w)\).

For each such \(U\), the original row equation gives
\[
P(y)=P(x)-g.
\tag{6}
\]

Since \(P\) is cubic, (6) has at most three residue roots \(y\).

Once \(y\) is fixed, either the inner score equation or the second row
equation gives
\[
P(z)=C-P(y)=P(w)+g,
\tag{7}
\]
so \(z\) has at most three residue choices.

Therefore
\[
\boxed{
\#\{r:\operatorname{row}(r)=g,\ C(r)=C,\ A(r)=A\}
\le6\cdot3\cdot3=54.
}
\tag{8}
\]

Since \(B=\Phi(y,z)\) is then determined, the vertical degree in the
\((A,B)\)-graph is at most 54.

---

## 2. Fix (g,C,B)

The argument is symmetric.

Fixing
\[
T(V)=C,\qquad \Phi(V)=B
\]
leaves at most six ordered inner pairs \(V=(y,z)\).

Then
\[
P(x)=P(y)+g
\]
has at most three roots and
\[
P(w)=C-P(x)=P(z)-g
\]
has at most three roots.

Hence
\[
\boxed{
\#\{r:\operatorname{row}(r)=g,\ C(r)=C,\ B(r)=B\}
\le54.
}
\tag{9}
\]

This proves the horizontal degree bound in (3).

---

## 3. Total size of one row-score cell

Let
\[
\mathcal R_g
=
\{(x,y):P(x)-P(y)=g\},
\qquad
|\mathcal R_g|=G.
\]

Choose the first original chord
\[
(x,y)\in\mathcal R_g
\]
at cost \(G\).

For a conditional record of alternate score \(C\), the second chord
\[
(z,w)\in\mathcal R_g
\]
must satisfy
\[
P(w)=C-P(x).
\tag{10}
\]

There are at most three possible \(w\), and for each,
\[
P(z)=P(w)+g
\]
has at most three roots.

Thus for each first chord there are at most nine second chords, giving
\[
\boxed{
\#\mathcal R_{g,C}^{\rm cond}
\le9G.
}
\tag{11}
\]

No pair-potential theorem is needed for this count.

---

## 4. Weighted consequences

Every physical record in row \(g\) carries the original positive A01 weight
\[
\lambda_r=\frac1{n^2N_g}
=\frac1{n^2G}.
\]

Therefore one fixed \((g,C)\) cell has total mass
\[
\boxed{
\sum_{r\in(g,C)}\lambda_r
\le
\frac9{n^2}.
}
\tag{12}
\]

This is independent of the row size \(G\).

Also one fixed \((g,C,A)\) or \((g,C,B)\) fibre has total mass
\[
\boxed{
O_P\!\left(\frac1{n^2G}\right).
}
\tag{13}
\]

The row-resolved pushed measure in a fixed score plane is consequently
supported on a bipartite graph of \(O(G)\) edges and absolute maximum
degree 54.

---

## 5. Why this targets the remaining four-state positive stratum

The current MPSS bound treats, for score populations
\[
d_C\asymp H,\qquad d_D\asymp J,
\]
the potential variables as arbitrary elements of
\[
S_C\times S_C,\qquad S_D\times S_D.
\]

That loses all original row information.

On an original dyadic row block
\[
N_g\asymp G,
\]
the actual support in each \(C\)-plane instead has only \(O(G)\) points and
bounded vertical/horizontal degree.

The unresolved positive stratum is exactly where
\[
G,G'
\]
are small while
\[
H,J
\]
are broad.  Hence (3)--(13) expose genuine sparsity that becomes strongest
precisely in the surviving regime.

A successful replacement for the Cartesian product-energy estimate should
therefore be formulated for the bounded-degree algebraic graphs
\[
\Gamma_{g,C}\subset S_C\times S_C,
\]
not for arbitrary Cartesian products.

---

## 6. Correct successor

There are two viable next steps.

1. **Arithmetic curve route.**  Eliminate the four physical roots to obtain
   a bounded-degree equation for \(\Gamma_{g,C}\) and prove that translated
   multiplicative hyperbolas
   \[
   (A'-A)(B'-B)=c
   \]
   cannot be components except on already-paid zero/degenerate lanes.  This
   would give an absolute or subpower product-label fibre inside one
   row-score cell.

2. **Signed route.**  Keep the bounded-degree row graph as a Hilbert
   coordinate and apply the already-existing cofactor/row-phase chirp before
   summing different rows.

Do not return to the full Cartesian envelope in the small-row broad-score
regime.

No global STATUS/HANDOFF edit is made.
