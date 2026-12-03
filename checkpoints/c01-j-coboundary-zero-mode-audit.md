# C01 audit — the C02 \(J\)-coordinate is a pure vertex coboundary, so \(J\)-Fourier alone cannot repair endpoint replication

**Status: PROVED structural no-go / successor refinement.**  
The scalar eighth remains OPEN.

The all-\(J\) joint Mellin fibre theorem proves an important edge-label fact:
one may relabel live exact-carry/Mellin completions by \((V,J)\) at only
\(M^{o(1)}\) edge-incidence cost.

The preceding operator audit shows that this does not yet control the
vertex-to-edge replication of one physical record.

This note proves that the most obvious repair — Fourier/Bessel
orthogonality in \(J\) alone — cannot provide the missing endpoint saving.
The reason is exact:

\[
\boxed{
J(q,q')=\Psi_t(h(q))-\Psi_t(h(q'))
}
\]

is a pure coboundary of a **vertex potential**.

Consequently every \(J\)-Fourier twist is only diagonal unitary conjugation
of the untwisted vertex operator, and the zero frequency is exactly the
original scalarized sum.

## 1. Exact coboundary identity

On one fixed nonzero exact level \(t\), C02 uses
\[
J(q,q')
=
4(R(q)-R(q'))-(k(q)^2-k(q')^2).
\]

Its exact divisor identity is
\[
3J
=
(h-h')
\Big(
(h+h')(h^2+h'^2)
+4\kappa(h+h')
-4t
\Big).
\tag{1}
\]

Define the one-record potential
\[
\boxed{
\Psi_t(h)
=
\frac{h^4+4\kappa h^2-4th}{3}.
}
\tag{2}
\]

Then
\[
\begin{aligned}
\Psi_t(h)-\Psi_t(h')
&=
\frac{h^4-h'^4
+4\kappa(h^2-h'^2)
-4t(h-h')}{3}\\
&=
\frac{h-h'}3
\Big(
(h+h')(h^2+h'^2)
+4\kappa(h+h')
-4t
\Big).
\end{aligned}
\]
By (1),
\[
\boxed{
J(q,q')
=
\Psi_t(h(q))-\Psi_t(h(q')).
}
\tag{3}
\]

Thus \(J\) is not merely “similar to” a potential difference; it is exactly
a one-vertex coboundary.

## 2. Every additive \(J\)-twist is a diagonal conjugation

Let \(K\) be any physical record-level kernel on the fixed-\(t\) record
space \(\mathcal Q_t\):
\[
K(q,q').
\]

For a real Fourier parameter \(\beta\), or a finite cyclic character after
embedding all exact \(J\)'s in a sufficiently large cyclic group, define
\[
K_\beta(q,q')
=
e\!\left(\beta J(q,q')\right)K(q,q').
\]

Using (3),
\[
e(\beta J(q,q'))
=
e(\beta\Psi_t(h(q)))
e(-\beta\Psi_t(h(q'))).
\]

Let
\[
D_\beta(q,q)
=
e(\beta\Psi_t(h(q))).
\]
Then
\[
\boxed{
K_\beta
=
D_\beta K D_\beta^\ast.
}
\tag{4}
\]

Therefore, for every \(\beta\),
\[
\boxed{
\|K_\beta\|_{2\to2}
=
\|K\|_{2\to2}.
}
\tag{5}
\]

No additive Fourier average in the \(J\)-coordinate can reduce the
operator norm of an arbitrary record-level kernel.

This is stronger than a generic “zero-mode warning”: the entire
\(J\)-twisted family is spectrally identical.

## 3. The \(J\)-Fourier square function is tautological at vertex level

For a coefficient vector \(f\), put
\[
f_\beta(q)
=
e(\beta\Psi_t(h(q)))f(q).
\]
Then
\[
\|f_\beta\|_2=\|f\|_2.
\tag{6}
\]

If one tries to realize the endpoint-to-\(J\) refinement by Fourier
inversion, the analysis merely modulates the same vertex coefficient by
unit modulus.  Averaging over \(\beta\) cannot create a new small factor;
it only orthogonalizes **differences after both endpoints have already been
introduced**.

In particular the zero frequency
\[
\beta=0
\]
is exactly the original scalarized vertex operator.

Thus a statement of the form

> “\(J\) is broad, so place the \(J\)-copies in a Hilbert direct sum”

is invalid unless some additional non-coboundary label or mean-zero
projection is retained before the vertex coefficient is duplicated.

## 4. Sharp translation model

The obstruction is already exact in the cyclic translation model.

Let
\[
X=\mathbf Z/N\mathbf Z,\qquad \Psi(i)=i.
\]
For each difference
\[
J\in X
\]
define
\[
K_J(i,j)
=
\frac1N\,1_{\{j-i=J\}}.
\]
Then
\[
\|K_J\|=1/N
\]
for every fixed \(J\), while
\[
\sum_JK_J
=
\frac1N\mathbf 1\mathbf 1^\ast
\]
has norm \(1\).

Here
\[
J=j-i=\Psi(j)-\Psi(i)
\]
is a perfect vertex coboundary, and its Fourier twists are exactly diagonal
conjugates.

So even the ideal situation
- one edge per \(J\) at each source;
- fixed-\(J\) operator norm \(1/N\);
- exact difference coordinate;
- perfect Fourier orthogonality of the differences

still loses the full factor \(N\) after scalarization.

## 5. Consequence for the all-\(J\) Mellin fibre theorem

The new all-\(J\) theorem remains fully useful:

\[
(V,K,\lambda,\text{completion})
\longleftrightarrow
(V,J)
\]
has subpower edge-incidence degree in both directions.

But this theorem only says that the **same endpoint-replication problem**
can be expressed in the exact-carry coordinate \(K\) or in the C02
potential-difference coordinate \(J\) without another polynomial loss.

Equation (3) now explains why replacing \(K\) by \(J\) does not by itself
solve the problem: the \(J\)-coordinate is a coboundary edge label.

## 6. What kind of extra label can help

A useful second label must fail to be removable by one-vertex diagonal
conjugation.

Three existing candidates have this property.

### 6.1 B04 multi-level holonomy

For a physical triangle,
\[
\mathcal H
=
\sum_{\rm cycle}
\frac{(W_i-W_j)(X_i-X_j)}{J_i-J_j}
=
\frac{\Delta_{XJ}\Delta_{JW}}
{\prod(J_i-J_j)}.
\]
This is a genuine cycle voltage and is not a one-vertex coboundary.

### 6.2 B09/A01 Jacobi or Mellin comparison labels

The true Mellin scaling and crossed Jacobi phase are comparison labels with
nontrivial multi-edge even traces.  They are not functions of one record
alone, although this also means their endpoint-copy norm must be audited.

### 6.3 Vertex-attached natural potential line plus a signed inter-line kernel

Checkpoint 24 attaches to one physical record a genuine vertex line
\[
L(q):\quad
sA-rB=(s-r)(s^2+sr+r^2-2\kappa).
\]
Inside one pair of fixed lines the complete assigned-prime character block
has \(M^{o(1)}\sqrt p\) norm after the explicit resonances are paid.

This is a legitimate vertex decomposition.  The remaining problem is
cross-line coherence, not a type mismatch.

## 7. Refined successor

Do **not** seek a “vertex-\(J\) Bessel inequality” from the coboundary
coordinate alone.

A correct successor must use a joint object such as
\[
\boxed{
(J,\mathcal H)
}
\]
or
\[
\boxed{
(L(q),L(q'),\text{nonprincipal character/Jacobi phase}),
}
\]
where the second coordinate is genuinely non-coboundary.

The highest-value concrete target is:

> on a mass-preserving superlinear fixed-\((p,t)\) carrier, show that
> super-target endpoint replication across many \(J\)-values forces either
> a bounded-fibre nonzero B04 holonomy code or a character-twisted
> cross-potential-line operator with a power saving.

That is the first point where the coboundary zero mode is actually broken.

No global STATUS or HANDOFF edit is made.
