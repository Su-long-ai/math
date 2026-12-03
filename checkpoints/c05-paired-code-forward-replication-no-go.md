# C05 checkpoint 04 — uniform paired-phase fibre does not control forward slice replication

**Status: PROVED operator no-go + exact remaining square-function statistic. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

Main has now proved two strong inputs:

1. the row-to-cofactor Mellin transfer is a legitimate Hilbert-valued Bessel
   map with squared norm \(M^{o(1)}/G\) on a dyadic row block;
2. on the live \(p\equiv11\pmod{12}\) four-distinct B09 branch,
   \[
   (r,r^\times,\lambda,\mu)
   \]
   has uniform geometric physical fibre at most \(16\).

These are both useful, but they control **opposite directions** of the
operator graph.

The 16-fibre theorem is a reverse statement:

> one fixed paired B09 code has only \(O(1)\) physical records.

The unresolved endpoint/fan issue is a forward statement:

> one fixed physical vertex may participate in many different paired B09
> codes/slices.

This note proves that reverse fibre + slice-wise partial-monomial contraction
does not imply a global bound.  The exact missing map is a diagonal
vertex-to-slice copy operator whose norm is the square root of the maximum
weighted forward slice load.

## 1. Abstract typed setup

After the legitimate vertex-attached row-to-Mellin transfer, let
\[
\mathcal V
\]
be the physical vertex Hilbert basis.  All one-record labels such as the
natural potential point and original cofactor Mellin character may be
retained inside \(\mathcal V\).

Let \(\Xi\) be the family of B09 edge slices.  A slice may contain the full
deterministic data
\[
\xi=(\delta,S,r,r^\times,\lambda,\mu,\text{A02/B03 code},\ldots).
\]

For one vertex \(v\), let
\[
\Xi(v)=\{\xi:\text{some live edge incident to }v\text{ belongs to }\xi\}.
\]

The vertex-to-slice analysis map is
\[
\boxed{
(\mathcal D f)(v,\xi)
=
a(v,\xi)f(v),
\qquad \xi\in\Xi(v),
}
\tag{1}
\]
where \(a(v,\xi)\) contains any chosen square-root weight assigned to that
copy.

This is a diagonal replication map, not a B09 phase operator.

## 2. Exact norm of the copy map

Because the copied coordinates \((v,\xi)\) are orthogonal,
\[
\|\mathcal D f\|_2^2
=
\sum_v|f(v)|^2
\sum_{\xi\in\Xi(v)}|a(v,\xi)|^2.
\]

Therefore
\[
\boxed{
\|\mathcal D\|_{2\to2}^2
=
\sup_{v\in\mathcal V}
\sum_{\xi\in\Xi(v)}|a(v,\xi)|^2.
}
\tag{2}
\]

In the unweighted copy case,
\[
\boxed{
\|\mathcal D\|^2
=
\sup_v|\Xi(v)|.
}
\tag{3}
\]

No reverse fibre theorem appears in (2).

Thus the exact forward quantity that C05 must control is
\[
\boxed{
L_{\rm fwd}(v)
=
\sum_{\xi\in\Xi(v)}|a(v,\xi)|^2.
}
\tag{4}
\]

With the original row normalization, the correct \(a(v,\xi)\) should be
chosen before scalarization; (4) is the paired-phase analogue of C01's
reverse fan load.

## 3. Sharp star countermodel

Let
\[
\mathcal V_L=\{v_0\},
\qquad
\mathcal V_R=\{w_1,\ldots,w_N\}.
\]
For each \(i\), create one slice
\[
\xi_i
\]
containing the single physical edge
\[
(v_0,w_i).
\]

Then all strongest local properties hold:

- every slice operator \(U_{\xi_i}\) is a \(1\times1\) partial monomial
  unitary;
- every edge has a distinct paired code, so every code fibre is exactly
  \(1\), stronger than the physical \(16\)-fibre theorem;
- there is no multiplicity inside any phase point;
- any vertex-attached row-to-phase change of coordinates may be taken to be
  the identity.

Nevertheless the global adjacency operator is
\[
Tf(v_0)
=
\sum_{i=1}^N f(w_i),
\]
so
\[
\boxed{
\|T\|=\sqrt N.
}
\tag{5}
\]

The copy map (1) has
\[
\|\mathcal D_L\|=\sqrt N,
\qquad
\|\mathcal D_R\|=1,
\]
exactly recovering the missing factor.

Thus even **fibre one + perfect slice unitarity** is insufficient.

## 4. Why the 16-fibre theorem remains valuable

The no-go does not make the paired-phase theorem irrelevant.

Uniform \(16\)-fibre means that once a paired code is reached, no hidden
gap-scale cluster remains inside the slice.  In operator language, the
**synthesis** from a paired-code state back to physical records has
subpower local multiplicity.

What it does not control is how many different codes must be created from
one vertex before the slice operators are applied.

Therefore the latest main progress has removed the old *within-slice*
rank-one obstruction.  The only possible polynomial loss has moved to the
forward incidence
\[
v\longmapsto\Xi(v).
\]

## 5. Composition with the row-to-Mellin transfer

Let
\[
\mathcal A_G,\mathcal A_H
\]
be the legitimate vertex row-to-cofactor Mellin maps from main, with
\[
\|\mathcal A_G\|
\le M^{o(1)}G^{-1/2},
\qquad
\|\mathcal A_H\|
\le M^{o(1)}H^{-1/2}.
\]

Let
\[
\widetilde{\mathcal U}
=
\bigoplus_{\xi\in\Xi}U_\xi
\]
be the direct sum of the paired B09 partial-monomial slice operators.
Then
\[
\|\widetilde{\mathcal U}\|\le1.
\]

The correctly typed global factorization has the form
\[
\boxed{
\mathcal T
=
\mathcal A_G^*
\mathcal D_G^*
\widetilde{\mathcal U}
\mathcal D_H
\mathcal A_H.
}
\tag{6}
\]

Hence
\[
\boxed{
\|\mathcal T\|
\le
M^{o(1)}
\frac{
\|\mathcal D_G\|\,
\|\mathcal D_H\|
}{\sqrt{GH}}.
}
\tag{7}
\]

The uniform paired-code fibre affects the bounded local realization of
\(\widetilde{\mathcal U}\), but it does not remove
\(\mathcal D_G,\mathcal D_H\).

This is the same typing principle as the retracted Mellin-to-\(J\)
factorization, now applied to the **newest paired B09 16-fibre theorem**.

## 6. Exact closing target after the latest main progress

A sufficient paired-phase square-function theorem on one dyadic block is
\[
\boxed{
\|\mathcal D_G\|\,
\|\mathcal D_H\|
\le
M^{o(1)}\sqrt{GH}.
}
\tag{8}
\]

By (2), this is equivalent to
\[
\boxed{
\Bigl(\sup_{v\in\mathcal V_G}L_{\rm fwd}^{(G)}(v)\Bigr)
\Bigl(\sup_{w\in\mathcal V_H}L_{\rm fwd}^{(H)}(w)\Bigr)
\le
M^{o(1)}GH.
}
\tag{9}
\]

Averaged/Schatten substitutes are also sufficient, but they must control
the same forward replication rather than the reverse paired-code fibre.

## 7. Relation to the symplectic matched-area formulation

The canonical lift identity
\[
K=t/p=\det(L_0,L_1)
\]
gives another choice of slice label.

If exact \(K\), canonical full label, or a determinant Fourier frequency is
introduced by a vertex copy map, it incurs the same norm (2).  A constant
physical fibre of the canonical full label again controls the reverse
direction only.

Therefore the symplectic route must use one of:

1. a **vertex-attached** determinant/first-lift square function;
2. a signed determinant kernel acting before the copy is made;
3. a cycle/theta argument showing polynomial forward slice degree forces a
   non-coboundary obstruction.

This is exactly C05's current global-invariant problem.

## 8. Successor

Do not prove another paired-code fibre.

The next high-value theorem is now precise:

> bound the weighted forward paired-code load \(L_{\rm fwd}(v)\) on the
> residual \(GH<n^{1+o(1)}\) box, or prove that a polynomial violation
> creates a root-private \(C_4\)/theta carrying a nonzero B04/cofactor
> voltage.

C01 checkpoint 03's fixed
\[
r=g/j^2
\]
row-normalized mass cap can be used on the high-forward-degree branch:
one coherent normalized-row value has only \(n^{-1+o(1)}\) physical mass,
so a polynomial forward load must either spread in \(r\) or reuse it through
many distinct edge slices.  Those are the two branches to attack next.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
