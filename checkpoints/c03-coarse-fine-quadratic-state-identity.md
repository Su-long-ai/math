# C03 checkpoint 08 — coarse/fine state identity for quadratic energy and the exact cost of reconstructing an over-refined code

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED normalization/combinatorial theorem. Scalar eighth remains OPEN.

This checkpoint isolates the common mechanism behind two recent audits:

1. C01: exact \(K=t/p\) is harmless as an atom label but copying an endpoint coefficient into all incident \(K\)-blocks costs the fan-load degree.
2. C04: the canonical two-representative pair-code is a valid bounded-fibre atom tag, but using it as the common projected-codegree state is invalid because the tag already determines the projected defect \(h\), so the fine same-state codegree deletes the \(h\ne h'\) off-diagonal.

The exact principle is:

> deterministic refinement is monotone for linear support-restricted contractions, but **not** for a positive quadratic/codegree form. Reconstructing the original coarse quadratic form requires all cross-fine-tag terms, and the reconstruction operator has the same square-root incidence/copy norm that appears in C01.

## 1. Coarse and fine amplitudes

Let
\[
\sigma
\]
be a legitimate coarse state, let
\[
\rho
\]
be an additional deterministic fine tag, and let \(v\) be the projected vertex.

For nonnegative amplitudes write
\[
a_{\sigma,\rho,v}\ge0.
\]
The original coarse amplitude is
\[
\boxed{
A_{\sigma,v}
=
\sum_\rho a_{\sigma,\rho,v}.
}
\tag{1}
\]

The coarse codegree between two projected vertices \(v,v'\) is
\[
\boxed{
d_{\rm coarse}(v,v')
=
\sum_\sigma
A_{\sigma,v}A_{\sigma,v'}.
}
\tag{2}
\]

Expanding (1),
\[
\begin{aligned}
d_{\rm coarse}(v,v')
&=
\sum_\sigma
\sum_{\rho,\rho'}
a_{\sigma,\rho,v}
a_{\sigma,\rho',v'}\\
&=
d_{\rm same}(v,v')
+
d_{\rm cross}(v,v'),
\end{aligned}
\tag{3}
\]
where
\[
\boxed{
d_{\rm same}(v,v')
=
\sum_{\sigma,\rho}
a_{\sigma,\rho,v}
a_{\sigma,\rho,v'}
}
\tag{4}
\]
and
\[
\boxed{
d_{\rm cross}(v,v')
=
\sum_\sigma
\sum_{\rho\ne\rho'}
a_{\sigma,\rho,v}
a_{\sigma,\rho',v'}.
}
\tag{5}
\]

For nonnegative amplitudes,
\[
\boxed{
0\le d_{\rm same}(v,v')
\le d_{\rm coarse}(v,v'),
}
\tag{6}
\]
but there is no reverse inequality without extra structure.

Thus the same-fine-tag codegree is a **lower** positive subform of the original codegree, not an upper bound.

## 2. Extreme over-refinement: the fine codegree may vanish identically

Suppose the fine tag determines the projected vertex:
\[
\rho\mapsto v(\rho).
\]
Then for
\[
v\ne v',
\]
no single \(\rho\) can occur at both vertices, so
\[
\boxed{
d_{\rm same}(v,v')=0.
}
\tag{7}
\]

Nevertheless the coarse state \(\sigma\) can occur at both vertices through different fine tags, and then
\[
d_{\rm cross}(v,v')>0.
\]

Therefore
\[
\boxed{
d_{\rm coarse}(v,v')
=
d_{\rm cross}(v,v')
}
\tag{8}
\]
in the extreme case.

This is exactly the C04 canonical-pair-code situation. The pair-code recovers
\[
(j,j',q,q'),
\]
hence fixes
\[
D=jq-j'q',
\qquad
h=j-j'.
\]
On the same-\(D\), different-\(h\) projected off-diagonal, one canonical pair-code cannot be shared by two vertices. The fine same-code term vanishes, but the original off-diagonal need not.

The bounded physical fibre of the fine code is therefore irrelevant to an upper bound unless the cross-code term (5) is also charged.

## 3. Coarsening is a summation operator with an exact copy norm

For fixed \((\sigma,v)\), regard
\[
a_{\sigma,\bullet,v}
=
(a_{\sigma,\rho,v})_\rho
\]
as a vector in the fine-tag Hilbert space.

The map from fine amplitudes to the coarse amplitude is
\[
\boxed{
S_{\sigma,v}:
(a_\rho)_\rho
\longmapsto
\sum_{\rho\in\mathcal R(\sigma,v)}a_\rho.
}
\tag{9}
\]

If
\[
m(\sigma,v)
=
|\mathcal R(\sigma,v)|
\]
is the number of active fine tags, then
\[
\boxed{
\|S_{\sigma,v}\|_{2\to2}
=
\sqrt{m(\sigma,v)}.
}
\tag{10}
\]

Indeed Cauchy gives
\[
\left|\sum_\rho a_\rho\right|^2
\le
m(\sigma,v)\sum_\rho|a_\rho|^2,
\tag{11}
\]
and equality is attained by the constant vector on the active tag set.

Thus reconstructing the coarse amplitude from orthogonal fine coordinates incurs exactly the same square-root multiplicity norm as C01's endpoint-to-\(K\) incidence-copy map.

## 4. Quadratic reconstruction bound and its sharpness

For one coarse state \(\sigma\), put
\[
m_v=m(\sigma,v),
\qquad
m_{v'}=m(\sigma,v').
\]

Then
\[
\begin{aligned}
A_{\sigma,v}A_{\sigma,v'}
&\le
\sqrt{m_vm_{v'}}
\left(
\sum_\rho a_{\sigma,\rho,v}^2
\right)^{1/2}
\left(
\sum_{\rho'}a_{\sigma,\rho',v'}^2
\right)^{1/2}.
\end{aligned}
\tag{12}
\]

The factor
\[
\boxed{
\sqrt{m_vm_{v'}}
}
\tag{13}
\]
is sharp in general.

So a fine code with physical fibre \(O(1)\) does **not** imply a useful coarse codegree bound. The relevant quantity is not how many physical atoms realize one fine code, but how many distinct fine codes one coarse state/vertex must be summed over when the original quadratic form is reconstructed.

This is the exact analogue of:
\[
\text{fixed }K\text{ reverse fibre small}
\quad\not\Rightarrow\quad
\text{all-}K\text{ endpoint replication small}.
\]

## 5. Row-normalized amplitudes

Suppose every physical incidence from original row \(g\) is inserted with square-root row weight
\[
\frac1{\sqrt{N_g}}.
\]

Then (1)--(5) are unchanged algebraically. A cross product of one incidence from row \(g\) and one from row \(h\) retains
\[
\frac1{\sqrt{N_gN_h}}.
\tag{14}
\]

If the target quadratic form contains a second conjugate/copy of the same pair, the original covariance factor
\[
\frac1{N_gN_h}
\]
is recovered exactly.

Therefore the coarse/fine issue is not a missing normalization constant: all original reciprocal row weights survive. The only new cost is the multiplicity/coarsening norm (10).

## 6. Safe use of deterministic refinements

There are three distinct situations.

### 6.1 Linear support-restricted operator

If a physical operator is a partial monomial unitary/contraction, partitioning its atom support by any deterministic tag \(\rho\) is safe:
\[
T=\bigoplus_\rho T_\rho
\]
when the tag is genuinely an atom block, or deleting support only decreases the relevant contraction norm.

This is the safe B09/C01 usage.

### 6.2 Quadratic positive codegree

For
\[
d(v,v')
=
\sum_\sigma A_{\sigma,v}A_{\sigma,v'},
\]
replacing \(A_{\sigma,v}\) by fine-state amplitudes and keeping only equal-\(\rho\) products computes (4), not (2).

This is unsafe unless one proves
\[
d_{\rm cross}
\]
is paid separately.

### 6.3 Fine tag retained before signed cancellation

A fine tag can still be useful if it enters a signed/Fourier operator **before** the positive quadratic collapse. Then distinct \(\rho\)'s may interact through an oscillatory kernel rather than being simply deleted.

This is the correct role for:
- C01 cofactor phase;
- exact \(K\) / canonical lift determinant;
- integer lift coordinates;
- A02 transition phases.

## 7. Exact reverse-charging target for C04

Let a coarse B03-compatible state be \(\sigma\), and let the canonical pair-code be the fine tag \(\rho\).

A valid global use of the pair-code in the projected-fibre problem must prove one of the following:

1. **cross-tag payment**
   \[
   \sum_{v\ne v'}d_{\rm cross}(v,v')
   \]
   is target-sized;

2. **bounded coarsening degree**
   \[
   m(\sigma,v)\le M^{o(1)}
   \]
   in the live weighted sector;

3. **signed cross-tag orthogonality**
   before absolute values, giving an operator bound better than the sharp positive factor (13);

4. **charging map**
   sending every cross-tag pair \((\rho,\rho')\) to a paid A05/A02/B03 configuration with bounded charge.

Without one of these, the global bounded fibre of \(\rho\) cannot replace a theorem about the coarse state.

## 8. Interaction with exact \(K\)

The C01 exact-\(K\) replication audit is the one-sided version of the same algebra.

There the fine tag is
\[
\rho=K,
\]
the coarse endpoint is \(V\), and
\[
B(V)\mapsto(B(V))_{K\in\mathcal K(V)}
\]
is an **expansion/copy** map with norm
\[
\sqrt{|\mathcal K(V)|}.
\]

Here the codegree problem uses the adjoint **coarsening/sum** map
\[
(a_K)_K\mapsto\sum_Ka_K,
\]
which has the same norm.

Thus the two current obstructions are Hilbert adjoints of one another:
\[
\boxed{
\text{endpoint replication}
\quad\leftrightarrow\quad
\text{fine-state coarsening}.
}
\tag{15}
\]

This is the normalization principle that should be enforced in future C01/C04/C08 closure checks.

## 9. Audit verdict

**PROVED**
\[
d_{\rm coarse}=d_{\rm same}+d_{\rm cross}.
\]

**PROVED**
fine-state bounded fibre does not upper-bound coarse codegree.

**PROVED**
reconstruction has sharp norm
\[
\sqrt{\#\text{active fine tags}}.
\]

**PROVED**
the C01 exact-\(K\) copy obstruction and the C04 over-refinement obstruction are adjoint manifestations of the same map.

**NEXT**
Apply this identity to the live coarse B03 single-label state. Quantify the active canonical-tag multiplicity \(m(\sigma,v)\) on the residual small-row box. If it is polynomial, do not attempt positive coarsening; instead retain the canonical phase/lift/determinant tag in a signed operator before the sum over \(\rho\).