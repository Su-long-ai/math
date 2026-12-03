# C03 checkpoint 86 — the second B09 phase is not a cycle coboundary: clean eight-root witness

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration no-go for replacing the physical one-character quotient by the first B09 phase. Scalar eighth remains OPEN at the one-character source-pair saving.

C01 now proves an \(n^{-1+o(1)}\) arbitrary-cycle trace gain for the first B09
cofactor phase
\[
\lambda.
\]

The actual scalar A03/B09 Mellin expansion, however, supplies only one
character and therefore the physical phase
\[
\boxed{
\nu=\lambda/\mu.
}
\tag{1}
\]

A tempting integration shortcut would be to hope that the second phase
\(\mu\) is a vertex coboundary on owner-routed closed words, so that its
cycle holonomy telescopes:
\[
H_\mu=1.
\]
Then
\[
H_\nu=H_\lambda/H_\mu=H_\lambda
\]
and the first-phase theorem would become directly physical.

This is false already on a clean eight-distinct rectangle.

For
\[
P(X)=X^3+X
\]
over
\[
\mathbf F_{23}
\]
take
\[
c_1=(1,2),\qquad
c_2=(3,4),
\]
\[
d_1=(5,6),\qquad
d_2=(8,12).
\tag{2}
\]

All eight physical roots are distinct and every displayed derivative,
chord gap and B09 denominator used below is nonzero.

Using the exact B09 phase formulas on the four crossed edges gives
\[
\begin{array}{c|ccc}
(c,d)&\lambda&\mu&\nu=\lambda/\mu\\
\hline
(c_1,d_1)&22&10&16\\
(c_1,d_2)&14&22&9\\
(c_2,d_1)&22&1&22\\
(c_2,d_2)&1&11&21
\end{array}
\tag{3}
\]
in \(\mathbf F_{23}\).

Therefore the rectangle holonomies are
\[
\boxed{
H_\lambda
=
\frac{22\cdot1}{14\cdot22}
=
5,
}
\tag{4}
\]
\[
\boxed{
H_\mu
=
\frac{10\cdot11}{22\cdot1}
=
5,
}
\tag{5}
\]
while
\[
\boxed{
H_\nu
=
\frac{16\cdot21}{9\cdot22}
=
1.
}
\tag{6}
\]

Thus:
\[
\boxed{
H_\nu=1
\quad\text{but}\quad
H_\lambda=H_\mu=5\ne1.
}
\tag{7}
\]

The physical single-character scalar trace **retains** this rectangle.
A first-phase-only character trace would **delete** it.

So the second B09 phase does not telescope on physical cycles and cannot be
discarded as a gauge.

## 1. Phase formulas

For the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
put
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]

For a source chord
\[
c=(x,y)
\]
and target chord
\[
d=(z,w),
\]
write
\[
j=x-y,
\qquad
g=P_\kappa(x)-P_\kappa(y),
\]
\[
\rho=P_\kappa(z)-P_\kappa(x),
\]
\[
\Omega
=
jQ(z,w)-(z-w)Q(x,y),
\]
\[
\Omega^\times
=
(z-x)Q(w,y)
-
(w-y)Q(z,x).
\]

On the live unit chart,
\[
\boxed{
\lambda=\Omega/g,
\qquad
\mu=\Omega^\times/\rho,
\qquad
\nu=\lambda/\mu.
}
\tag{8}
\]

Substituting the four edges in (2) yields table (3).

## 2. Clean-chart audit

The roots
\[
1,2,3,4,5,6,8,12
\]
are pairwise distinct in \(\mathbf F_{23}\).

Also
\[
P_\kappa'(x)=3x^2+1
\]
takes the nonzero values
\[
4,13,5,3,7,17,9,19
\]
on those roots.

The regression checks additionally that for each of the four crossed edges:

- source and target gaps are nonzero;
- \(g,\rho,\Omega,\Omega^\times\) are nonzero.

Hence the witness is not produced by a zero-phase, zero-denominator,
derivative-singular or repeated-root lane.

## 3. Exact integration consequence

The physical character orthogonality condition is
\[
\boxed{
H_\nu=1
\iff
H_\lambda=H_\mu.
}
\tag{9}
\]

C01's first-phase arbitrary-cycle theorem controls the stronger condition
\[
H_\lambda=1.
\]

Witness (7) proves that the implication
\[
H_\nu=1
\Longrightarrow
H_\lambda=1
\]
fails on the clean physical chart.

Therefore:
\[
\boxed{
\text{first-phase cycle trace}
\not\Rightarrow
\text{physical scalar one-character trace}.
}
\tag{10}
\]

No normalization adjustment can repair this mismatch; it is a support-level
difference in the surviving rectangle set.

## 4. Relation to C03 checkpoints 31--32

Checkpoint 31 proves the scalar chain has one Mellin index and the physical
phase is exactly \(\nu=\lambda/\mu\).

Checkpoint 32 proves for this genuine phase:

- fixed distinct source chords + one target leave at most \(8n\) second
  targets with \(H_\nu=1\);
- the resulting unrestricted averaged fourth trace is
  \[
  n^{-1+o(1)};
  \]
- the exact remaining deficit is one source-pair power of \(n\).

Checkpoint 86 shows that C01's new first-phase arbitrary-cycle theorem does
**not** remove that deficit by character replacement.

Thus the CP32 frontier is unchanged and is now integration-safe.

## 5. What remains legal

The first-phase \(\lambda\) theorem remains useful whenever a physical
decomposition genuinely supplies a \(\chi(\lambda)\) average, or whenever a
separate theorem forces
\[
H_\mu=1.
\]

Neither condition is automatic in the present scalar A03/B09 chain.

For the scalar problem the valid phase remains:
\[
\boxed{\nu=\lambda/\mu.}
\]

## 6. Exact successor

Do not seek another rooted target-closing theorem: CP32's \(8n\) is already
dimensionally sharp.

The only useful next step is to reduce the **source-pair** mass in the
single-character trace by one factor \(n\), using structure already retained
on the source side:

- original-row normalization;
- fixed row-score potential curves from CP81/85;
- potential-point \(\leftrightarrow\) row/cofactor bounded-degree transfer;
- exact \((J,\tau)\) source-pair code.

A successful source-pair weighted bound of \(n^{3+o(1)}\) in place of the
unrestricted \(n^4\) count would combine with the rooted \(8n\) closing to
reach the physical \(n^{-2+o(1)}\) one-character fourth trace.
