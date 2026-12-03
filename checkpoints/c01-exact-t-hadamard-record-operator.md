# C01 checkpoint — exact-t record matchings turn the opposite B09 tensor into a Hadamard product

**Status: PROVED fixed-row-pair record-operator bound. Scalar eighth remains OPEN.**

C04 checkpoint 28 identifies the correct square-root scalar record operator
at one nonzero exact level:
\[
\mathcal A_{\chi;g,h,t}
=
P_{g,t}
\bigl(
M_{\chi;g,h}\otimes L_{\chi;g,h}
\bigr)
P_{h,t},
\]
where each single crossed-chord leg has entry modulus
\[
\alpha_{g,h}
=
\frac1{n(N_gN_h)^{1/4}}.
\]

That audit used the exact-t spaces only as norm-decreasing projections after
the tensor product and therefore obtained a fixed-row bound that still
contained the ambient chord-row sizes.

The exact-t relation is much stronger.

For one original score row \(g\), the record graph
\[
\mathcal E_g(t)
=
\{(c,c')\in\mathcal R_g^2:
\omega(c)-\omega(c')=t\}
\]
has subpower degree on both sides.  After a subpower edge-colouring it is a
union of partial matchings.

On one source matching and one target matching, the tensor compression is
not a free tensor operator: it is a **Hadamard product** of the two crossed
chord matrices.

A row/column Cauchy inequality for Hadamard products then gives
\[
\boxed{
\|\mathcal A_{\chi;g,h,t}\|_{2\to2}
\le n^{-2+o(1)}
}
\]
uniformly in the physical character, phase values, and endpoint-disjoint
deletions.

Thus the full exact-t record restriction recovers the whole ambient
single-row factor that was left unused by the tensor-first audit.

The remaining obstruction is now purely the aggregation over many active
original score rows.

---

## 1. Exact-score chord fibres are subpower

For an ordered physical chord
\[
c=(x,y)
\]
write its exact integer cubic score
\[
\omega(c)=P(x)-P(y).
\]

The standard binary cubic-difference divisor theorem gives, uniformly for
every fixed exact integer \(m\) of polynomial height,
\[
\boxed{
\#\{c:\omega(c)=m\}\le D,
\qquad
D=M^{o(1)}.
}
\tag{1}
\]

Fix one original row \(g\) and one nonzero exact level \(t\).

For
\[
\mathcal E_g(t)
=
\{(c,c')\in\mathcal R_g^2:
\omega(c)-\omega(c')=t\},
\]
fixing \(c\) fixes the exact target score
\[
\omega(c')=\omega(c)-t.
\]
Therefore
\[
\deg_{\rm out}(c)\le D.
\]

Likewise fixing \(c'\) fixes
\[
\omega(c)=\omega(c')+t,
\]
so
\[
\deg_{\rm in}(c')\le D.
\]

Hence
\[
\boxed{
\Delta(\mathcal E_g(t))\le D
}
\tag{2}
\]
on both bipartite sides.

---

## 2. Decompose the exact-t record graph into partial matchings

A bipartite graph of maximum degree \(D\) has edge chromatic number \(D\).

Therefore
\[
\boxed{
\mathcal E_g(t)
=
\bigsqcup_{\sigma\in\Sigma_g(t)}
\mathcal M_{g,\sigma},
\qquad
|\Sigma_g(t)|\le D,
}
\tag{3}
\]
where every
\[
\mathcal M_{g,\sigma}
\]
is a partial matching.

Equivalently, for each \(\sigma\) there is a partial injective map
\[
\sigma:c\mapsto c'
\]
such that the records in that colour are
\[
q=(c,\sigma(c)).
\]

Perform the same decomposition for the target row \(h\):
\[
\mathcal E_h(t)
=
\bigsqcup_{\tau\in\Sigma_h(t)}
\mathcal M_{h,\tau},
\qquad
|\Sigma_h(t)|\le D.
\tag{4}
\]

All row, first-prime, endpoint-disjoint, A02/B03 and B09 restrictions only
delete records and cannot increase the number of matching colours.

---

## 3. One matching pair turns the tensor into a Hadamard product

Fix
\[
\sigma\in\Sigma_g(t),
\qquad
\tau\in\Sigma_h(t).
\]

Write a source record as
\[
q=(c,\sigma(c))
\]
and a target record as
\[
d_{\rm rec}=(d,\tau(d)).
\]

The two opposite B09 crossed transitions are
\[
R_+=(c,d),
\qquad
R_-=(\tau(d),\sigma(c)).
\]

Let
\[
M(c,d)
\]
be the positive-leg crossed chord matrix and orient the negative-leg matrix
as
\[
L(c',d')
\]
after the harmless transpose/row-diagonal gauge already proved in C04.

Both have pointwise modulus
\[
|M(c,d)|,\ |L(c',d')|
\le
\boxed{
\alpha_{g,h}
=
\frac1{n(N_gN_h)^{1/4}}.
}
\tag{5}
\]

On the matching-colour record coordinates, the genuine record operator is
therefore
\[
\boxed{
A_{\sigma,\tau}(c,d)
=
M(c,d)\,
L(\sigma(c),\tau(d)).
}
\tag{6}
\]

Thus
\[
A_{\sigma,\tau}
=
M\circ L^{\sigma,\tau},
\]
a Hadamard product on the **same** source/target chord indices.

No independent second character is being introduced; all phases are simply
unit-modulus entries of the two factors.

---

## 4. General row-column inequality for a Hadamard product

For any two matrices \(A=(a_{ij})\), \(B=(b_{ij})\),
\[
\boxed{
\|A\circ B\|_{2\to2}
\le
\left(
\max_i\sum_j|a_{ij}|^2
\right)^{1/2}
\left(
\max_j\sum_i|b_{ij}|^2
\right)^{1/2}.
}
\tag{7}
\]

Indeed, for unit vectors \(x,y\),
\[
\begin{aligned}
|\langle y,(A\circ B)x\rangle|
&=
\left|
\sum_{i,j}
\overline{y_i}a_{ij}b_{ij}x_j
\right|\\
&\le
\left(
\sum_i|y_i|^2\sum_j|a_{ij}|^2
\right)^{1/2}
\left(
\sum_j|x_j|^2\sum_i|b_{ij}|^2
\right)^{1/2}.
\end{aligned}
\]

Take the supremum over \(x,y\).

---

## 5. Apply (7) with the true scalar amplitude

The positive leg has at most \(N_h\) target chords in row \(h\), hence
\[
\max_c
\sum_d|M(c,d)|^2
\le
N_h\alpha_{g,h}^2.
\tag{8}
\]

Because \(\sigma,\tau\) are injective partial maps, for one fixed target
index \(d\), the negative-leg column in (6) sees at most \(N_g\) source
chords.  Therefore
\[
\max_d
\sum_c
|L(\sigma(c),\tau(d))|^2
\le
N_g\alpha_{g,h}^2.
\tag{9}
\]

Equations (7)--(9) give
\[
\begin{aligned}
\|A_{\sigma,\tau}\|_{2\to2}
&\le
\alpha_{g,h}^2\sqrt{N_gN_h}\\
&=
\frac1{n^2\sqrt{N_gN_h}}
\sqrt{N_gN_h}.
\end{aligned}
\]

Hence
\[
\boxed{
\|A_{\sigma,\tau}\|_{2\to2}
\le
n^{-2}.
}
\tag{10}
\]

This is independent of the row sizes.

---

## 6. Sum the subpower matching colours

There are at most
\[
D^2=M^{o(1)}
\]
pairs \((\sigma,\tau)\).

The full fixed-row-pair exact-t record operator is their sum on orthogonal
record coordinate pieces.  Even using triangle inequality,
\[
\boxed{
\|\mathcal A_{\chi;g,h,t}\|_{2\to2}
\le
D^2n^{-2}
=
n^{-2+o(1)}.
}
\tag{11}
\]

The estimate is uniform in \(\chi\).  In fact no character cancellation was
used at all.

Endpoint-disjointness and all generic chart restrictions only delete
entries before the estimate and therefore preserve (11).

---

## 7. Comparison with the tensor-first bound

C04 checkpoint 28 obtained, after averaging the physical character,
\[
\|\mathcal A_{\chi;g,h,t}\|_{\rm op}^2
\lesssim
n^{-4+o(1)}(N_g+N_h)
\]
because the exact-t projection was applied only after estimating the two
ambient chord matrices.

Equation (11) instead gives
\[
\boxed{
\|\mathcal A_{\chi;g,h,t}\|_{\rm op}^2
\le
n^{-4+o(1)}
}
\tag{12}
\]
for every character.

The improvement is exactly the fact that the fixed-\(t\) record relation is
bounded-degree in each chord coordinate.

This is the missing use of
\[
C_g(t)\ll M^{o(1)}N_g
\]
at the operator-geometry level, rather than merely as a cardinality
projection.

---

## 8. What remains globally

Let
\[
\mathcal G_t
=
\{g:C_g(t)>0\}
\]
be the active row set.

The total exact-t record operator is a block matrix
\[
\mathcal A_{\chi,t}
=
\bigl(
\mathcal A_{\chi;g,h,t}
\bigr)_{g,h}.
\]

Equation (11) gives a blockwise norm cap \(n^{-2+o(1)}\).

If one forgets all row-level phase structure and uses only the support graph,
the operator-valued Schur bound is controlled by the active-row adjacency
operator.  In particular the crude complete-graph bound gives
\[
\boxed{
\|\mathcal A_{\chi,t}\|_{\rm op}
\le
n^{-2+o(1)}
|\mathcal G_t|.
}
\tag{13}
\]

Thus the exact-t internal geometry alone closes every pointwise-linear row
support
\[
|\mathcal G_t|\le n^{1+o(1)}
\]
at the desired
\[
n^{-1+o(1)}
\]
operator scale.

This recovers, by a different and purely operator route, the already-proved
C01 fact that a maximal counterexample cannot live in the pointwise-linear
multi-carry regime.

A maximal-band obstruction must therefore use the known A05/C08 regime
\[
|\mathcal G_t|=n^{1+\delta-o(1)}
\]
for some fixed \(\delta>0\).

The only remaining power is now explicitly a **row-level coherence factor**.
It is no longer inside the two crossed B09 chord legs or the exact-t record
projection.

---

## 9. Exact successor

The next operator should act on the active row graph itself.

Every fixed row-pair block is already an \(n^{-2+o(1)}\) contraction.

To reach the target in the superlinear exact-level cell, one needs any
fixed-power improvement over the complete active-row adjacency norm.

The natural coordinates already available at row level are:

1. the B09 crossed residue
   \[
   \delta=g-h;
   \]
2. A03's single Mellin character / centered-residue phase;
3. the C01 row-difference square-function;
4. C08's same-level shared-root-light / endpoint-disjoint matching inverse.

So the live problem has reduced to:

> prove that the operator-valued active-row matrix with blocks
> \(\mathcal A_{\chi;g,h,t}\) cannot have spectral norm
> \(n^{1+\delta-o(1)}\) on the superlinear tiny-row cell.

Equivalently, extract a row-level phase/codegree saving; do not return to
the internal crossed-chord tensor.

No global STATUS.md or HANDOFF.md edit is made.
