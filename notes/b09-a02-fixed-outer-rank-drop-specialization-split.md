# B09/A02 fixed-outer rank-drop specialization — exceptional outer pairs lie on a bounded-degree outer carrier

**Status: PROVED algebraic specialization split. Boundary-square payment remains OPEN.**

Let
\[
\mathcal F(X,j_1,j_2;A,V,B,W)
\]
be the denominator-cleared universal Jacobian numerator for the real
fixed-outer center map
\[
(X,j_1,j_2)\mapsto(C,Z,Q).
\]

Main proves
\[
\mathcal F\not\equiv0
\]
as a bounded-degree polynomial over \(\mathbf Q\), and hence modulo every
sufficiently large good prime.

This checkpoint separates outer pairs for which the center rank-drop
polynomial remains nonzero from outer pairs for which it specializes
identically to zero.

The latter form a fixed bounded-degree algebraic carrier in the **four actual
outer root variables**.

## 1. Expand in the center variables

Write
\[
\mathcal F
=
\sum_{\alpha}
c_\alpha(A,V,B,W)
X^{\alpha_1}j_1^{\alpha_2}j_2^{\alpha_3},
\tag{1}
\]
where the finite coefficient family
\[
c_\alpha\in\mathbf Z[A,V,B,W]
\]
has bounded degree.

Since
\[
\mathcal F\not\equiv0,
\]
at least one coefficient polynomial is nonzero. Fix such an index
\[
\alpha_*,
\qquad
c_{\alpha_*}\not\equiv0.
\tag{2}
\]

For an actual outer root quadruple
\[
d=(A,V,B,W),
\]
the specialized center polynomial is
\[
\mathcal F_d(X,j_1,j_2).
\]

If
\[
\mathcal F_d\equiv0
\]
as a polynomial in the center variables, then every coefficient vanishes,
in particular
\[
\boxed{
c_{\alpha_*}(A,V,B,W)=0.
}
\tag{3}
\]

Therefore the identically-critical outer family is contained in one fixed
nonzero bounded-degree hypersurface of the four real outer root variables.

## 2. Global outer occupancy

Let the physical root multiset modulo \(p\) have total weight \(n\) and
maximum residue multiplicity
\[
\lambda_p\le1+M/p.
\]

Apply the weighted product-set Schwartz--Zippel theorem to the nonzero
four-variable coefficient polynomial \(c_{\alpha_*}\).  The number of actual
integer outer quadruples whose residue lies in the identically-critical
specialization set is
\[
\boxed{
O_P\!\left((1+M/p)n^3\right).
}
\tag{4}
\]

At
\[
p\asymp M
\]
this is
\[
\boxed{O_P(n^3)}
\tag{5}
\]
against an \(n^4\) raw outer ambient.

Thus the universal rank-drop problem has the exact algebraic split

\[
\boxed{
\begin{cases}
\mathcal F_d\not\equiv0
&\text{non-identically-critical outer pair},\\
c_{\alpha_*}(d)=0
&\text{identically-critical outer carrier}.
\end{cases}
}
\tag{6}
\]

## 3. Non-identically-critical outer pair

If
\[
\mathcal F_d\not\equiv0,
\]
then the same weighted Schwartz--Zippel induction in the three center root
variables gives
\[
\boxed{
\#\{(X,Y_1,Y_2)\in A^3:
\mathcal F_d(X,X-Y_1,X-Y_2)\equiv0\pmod p\}
\ll_P
(1+M/p)n^2.
}
\tag{7}
\]

At \(p\asymp M\), this is \(O_P(n^2)\).

Equation (7) is a correct fixed-outer raw bound, but it is **not** yet a
sublinear bound on a root-private synchronized book of size \(K\le n\).
An arbitrary \(K\)-point center leaf set may lie entirely on one
bounded-degree surface.

Thus (7) does not by itself prove the local boundary-square estimate from the
preceding normalization audit.

## 4. Identically-critical outer pair

If
\[
\mathcal F_d\equiv0,
\]
then the four actual outer roots lie on the bounded-degree carrier (3).

This is stronger than merely saying that one chosen center is critical:
the entire center Jacobian is degenerate for that outer specialization.

The correct successor is therefore an **outer-pair incidence/inverse**
problem:

> if a root-private synchronized book contains polynomially many ordered
> outer pairs on
> \[
> c_{\alpha_*}(A,V,B,W)=0,
> \]
> either pay those pairs by an existing exact/cross-prime bounded-degree
> carrier theorem, or extract a lower-dimensional algebraic structure in the
> book leaves.

A global \(O(n^3)\) count is not enough for one selected \(K\)-book because
\[
K^2\le n^2<n^3.
\]

## 5. Exact remaining local theorem

Combining this specialization split with the boundary-square normalization
gate, the broad-label critical branch has only two local forms.

### A. Non-identically-critical outer

For many fixed actual outer pairs \(d\), a polynomial fraction of the center
book lies on the nonzero surface
\[
\mathcal F_d=0.
\]
One needs a book-local incidence/inverse theorem for the actual center leaf
set.

### B. Identically-critical outer

Many outer pairs of the book lie on
\[
c_{\alpha_*}(A,V,B,W)=0.
\]
One needs a two-leaf bounded-degree carrier payment/inverse.

No further global Jacobian computation is required.

## 6. Why this is useful

The latest global rank-drop theorem reduced the raw critical carrier from
seven dimensions to six.

The present specialization theorem identifies where that one lost dimension
sits:

- generically it is a true center-surface condition for each fixed outer
  pair;
- failure of that condition to be nontrivial forces an independent
  bounded-degree relation on the outer pair itself.

This is the correct algebraic input for a localized \(K\)-book argument
which preserves the original common-boundary square and reciprocal row
weights.
