# C05 checkpoint 02 — two-sided row-to-phase transfer is a genuine weighted Bessel map

**Status: PROVED operator bridge. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

C01 has already proved the one-sided vertex-attached incidence theorem:
inside one natural potential point \(P=(\Tau,k)\), the physical record
incidence
\[
g\longleftrightarrow \lambda_{\rm cof}
\]
has \(M^{o(1)}\) degree on both sides.  On a dyadic row block
\(N_g\asymp G\), the corresponding copy matrix
\[
R_P(g,\lambda)
=\frac{m_P(g,\lambda)}{\sqrt{N_g}}
\]
has
\[
\|R_P\|_{2\to2}\le M^{o(1)}G^{-1/2}.
\]

This note records the exact two-sided consequence needed by C05:

> the original reciprocal row weights may be inserted as **two legitimate
> vertex Bessel maps**, one on each side of the covariance operator.
> Their tensor/product norm is \(M^{o(1)}(GH)^{-1/2}\).

Thus, if the remaining nonseparable signed kernel can be written on the
potential/phase Hilbert spaces without a new edge-copy map, a phase-space
operator bound \(B_{G,H}\) pulls back to the original row variables with
norm
\[
M^{o(1)}\,\frac{B_{G,H}}{\sqrt{GH}}.
\]

Equivalently, at the squared-energy level the row normalization supplies the
full factor
\[
\frac1{GH},
\]
which is exactly the dyadic version of the original
\(1/(N_gN_h)\).

The unresolved issue is now sharply typed: prove a sufficiently small norm
for the **nonseparable edge kernel after this vertex transfer**, or show
that the physical kernel does not factor through the phase state without
another replication map.

## 1. One-sided Bessel map

Let \(\mathcal Q_G\) be the cleaned physical records whose original row
population satisfies
\[
N_{g(q)}\asymp G.
\]

For a record \(q\), let
\[
P(q)=(\Tau(q),k(q))
\]
be its natural potential point and let
\[
\lambda(q)=a(q)-a(q)^{-1}
\]
be its genuine original cofactor phase.

Define the analysis map
\[
\mathcal A_G:
\ell^2(\mathcal Q_G)\longrightarrow
\ell^2\{(P,\lambda)\}
\]
by
\[
\boxed{
(\mathcal A_G f)(P,\lambda)
=
\sum_{\substack{q\in\mathcal Q_G\\
P(q)=P,\ \lambda(q)=\lambda}}
\frac{f(q)}{\sqrt{N_{g(q)}}}.
}
\tag{1}
\]

C01's fixed-\((P,g)\) and fixed-\((P,\lambda)\) fibre theorems give
two-sided \(M^{o(1)}\) degree for the incidence matrix
\[
(P,g)\leftrightarrow(P,\lambda).
\]

After first summing the bounded physical multiplicity inside one incidence,
Schur gives
\[
\boxed{
\|\mathcal A_G\|_{2\to2}
\le
M^{o(1)}G^{-1/2}.
}
\tag{2}
\]

This is a true vertex-attached map: \(P,\lambda\) are features of one
physical record.  No pair/Gram edge label is introduced.

The adjoint synthesis map satisfies the same norm:
\[
\boxed{
\|\mathcal A_G^*\|_{2\to2}
\le
M^{o(1)}G^{-1/2}.
}
\tag{3}
\]

## 2. Two-sided covariance transfer

Let the two original row populations lie in dyadic blocks
\[
N_g\asymp G,\qquad N_h\asymp H.
\]
Construct \(\mathcal A_G\) and \(\mathcal A_H\) on the two record sides.

Let
\[
\mathcal K_{G,H}
\]
be **any** operator from the \(H\)-side potential/phase Hilbert space to the
\(G\)-side potential/phase Hilbert space.  It may contain:

- the actual B09 crossed phase;
- the centered-residue/Jacobi character;
- endpoint-disjoint physical support;
- exact A02/B03 labels retained as extra Hilbert coordinates;
- arbitrary unit-modulus multipliers.

If the physical row operator factors as
\[
\boxed{
\mathcal T_{G,H}
=
\mathcal A_G^*\,\mathcal K_{G,H}\,\mathcal A_H,
}
\tag{4}
\]
with **no additional analysis/synthesis copy map**, then
\[
\begin{aligned}
\|\mathcal T_{G,H}\|
&\le
\|\mathcal A_G\|\,
\|\mathcal K_{G,H}\|\,
\|\mathcal A_H\|\\
&\le
\boxed{
M^{o(1)}
\frac{\|\mathcal K_{G,H}\|}{\sqrt{GH}}.
}
\end{aligned}
\tag{5}
\]

This is the exact row-weighted symplectic/phase interface requested in the
latest C05 handoff.

## 3. Squared-energy form

Equation (5) is especially natural for the covariance second moment.

If
\[
\|\mathcal K_{G,H}\|\le B_{G,H},
\]
then for every input \(f\),
\[
\|\mathcal T_{G,H}f\|_2^2
\le
\boxed{
M^{o(1)}
\frac{B_{G,H}^2}{GH}
\|f\|_2^2.
}
\tag{6}
\]

Thus the two square-root row factors in the vertex analysis maps become the
full original reciprocal product
\[
\boxed{
\frac1{GH}
\asymp
\frac1{N_gN_h}
}
\tag{7}
\]
at the energy level.

This is the correct place to spend the row normalization.  It should not be
inserted again after (6).

## 4. Tensor formulation

Equivalently, on a tensor product of two independent vertex sides,
\[
\boxed{
\|\mathcal A_G\otimes\mathcal A_H\|
\le
M^{o(1)}(GH)^{-1/2}.
}
\tag{8}
\]

This formulation is useful when the matched-area relation
\[
K=\det(L_0,L_1)
\]
is expanded into a four-linear or Schatten expression: the row-to-phase
change of coordinates can be performed **before** the determinant/character
kernel is estimated.

No loss proportional to the number of potential points occurs because
\(P\) is retained in a Hilbert direct sum.

## 5. Exact remaining operator threshold

For a dyadic block to be harmless by this route, it is sufficient that
\[
\boxed{
\|\mathcal K_{G,H}\|
\le
M^{o(1)}\sqrt{GH}.
}
\tag{9}
\]

Indeed (5) then gives a subpower row-space norm.

This should be read as a target, not as a claim that the current B09 or
symplectic kernel already satisfies it.

It makes the small-row difficulty transparent:

- a pure unitary/gauge kernel is harmless once (4) is a legitimate
  factorization;
- a kernel carrying an extra all-ones gap/fan factor is not;
- a complete one-phase B09 kernel has exactly such an extra factor, as C01
  proved;
- C05 checkpoint 01 shows the paired phase removes the *formal*
  one-dimensional gap blindness at the level of the two-axis corner code,
  but that code is edge-attached and therefore cannot simply replace
  \(\mathcal K_{G,H}\) in (4).

## 6. Factorization criterion and failure mode

Equation (4) is valid only if every label added between the two
\(\mathcal A\)-maps is a feature of the corresponding **single record
vertex**, or is carried inside \(\mathcal K\) after the vertex expansion.

If instead one inserts an edge label \(\xi(q,q')\) by copying
\[
f(q)\longmapsto
(f(q))_{\xi\in\Xi(q)},
\]
then an additional analysis map \(\mathcal D\) appears:
\[
\mathcal T
=
\mathcal A_G^*
\mathcal D_G^*
\widetilde{\mathcal K}
\mathcal D_H
\mathcal A_H.
\]
The true bound is then
\[
\|\mathcal T\|
\le
M^{o(1)}
\frac{
\|\mathcal D_G\|\,
\|\widetilde{\mathcal K}\|\,
\|\mathcal D_H\|
}{\sqrt{GH}}.
\tag{10}
\]

This is exactly the endpoint-replication failure that invalidated the naive
C01 Mellin-to-\(J\) direct sum.  C05 must therefore either:

1. keep the canonical symplectic/B09 signed coordinate as part of the
   **edge kernel** and prove (9) directly; or
2. prove a genuine Bessel bound for the extra copy maps \(\mathcal D_G,
   \mathcal D_H\).

Bounded edge-label fibres alone do not control \(\|\mathcal D\|\).

## 7. Consequence for the canonical matched-area route

The canonical lift code gives
\[
K=t/p=\det(L_0,L_1).
\]

The current C05 large-sieve target may now be stated without normalization
ambiguity:

> after the legitimate vertex transfer
> \[
> (P,g)\to(P,\lambda_{\rm cof}),
> \]
> prove that the physical matched-area / B09 signed operator on the
> potential-phase Hilbert space has dyadic norm
> \[
> \|\mathcal K_{G,H}\|
> \le M^{o(1)}\sqrt{GH},
> \]
> or identify the first edge-copy map whose norm violates this threshold.

This is stronger and safer than asking for another fixed determinant or
fixed phase fibre.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
