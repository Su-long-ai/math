# A09 checkpoint 4 — proximity theorem yields colored marked two-path expansion

## CLAIM

**PROVED.**

Let \(G\subset U_A\times V_A\) be A04's actual marked root-pair graph with
\[
|U_A|,|V_A|\le n^2,\qquad |E(G)|=n^{4-o(1)}.
\]
Then there are
\[
n^{4-o(1)}
\]
ordered outer pair-pairs \(U_0,U_1\) with unequal pair sums and
\[
|N(U_0)\cap N(U_1)|=n^{2-o(1)}.
\]

For every such pair, along the **actual marked common neighborhood**
\[
P=N(U_0)\cap N(U_1),
\]
the exact resultant difference
\[
V\longmapsto R(U_0,V)-R(U_1,V)
\]
takes at least
\[
\boxed{n^{3/2-o(1)}}
\]
distinct values.

Moreover the paired marked edges have fixed shifts
\[
\Delta t,\qquad \Delta h,\qquad \Delta q
\]
depending only on \(U_0,U_1\).

Thus the current root-level residual contains
\(n^{4-o(1)}\) large **colored two-path families** with fixed
\((\Delta t,\Delta h,\Delta q)\) and
\(n^{3/2-o(1)}\) exact resultant-difference support.

## EXTERNAL INPUT

Solymosi--Zahl,
*Improved Elekes–Szabó type estimates using proximity*,
JCTA 201 (2024), arXiv:2211.13294.

For a non-exceptional irreducible trivariate polynomial \(H\) and
\[
|A_1|\le |A_2|\le |A_3|,
\]
their asymmetric theorem gives
\[
|Z(H)\cap(A_1\times A_2\times A_3)|
\ll
(|A_1||A_2||A_3|)^{4/7}
+
|A_2||A_3|^{1/2}
+
|A_3|.
\]

Apply this to
\[
H(y,z,w)=F_{U_0,U_1}(y,z)-w.
\]
Checkpoint 3 proves that \(F_{U_0,U_1}\) is not an Elekes--Rónyai
additive/multiplicative special form whenever the outer pair sums differ.

## EXPONENT LEDGER

Common-neighborhood second moment:
\[
\sum_{U_0,U_1}|N(U_0)\cap N(U_1)|
\ge |E|^2/|V_A|
=n^{6-o(1)}.
\]
Hence \(n^{4-o(1)}\) outer pair-pairs have codegree \(n^{2-o(1)}\).

Equal outer pair sums contribute only
\[
E_+(A)\le n^3
\]
outer pair-pairs.

For one popular unequal-sum pair, let
\[
m=|P|=n^{2-o(1)},\qquad K=|F(P)|.
\]
If \(K=n^\kappa\) with \(\kappa<3/2-\rho\), the Solymosi--Zahl bound gives
\[
m\le n^{2-c_\rho},
\]
a contradiction. Therefore
\[
K\ge n^{3/2-o(1)}.
\]

## IMPACT

This is stronger than the uncolored rectangle support from checkpoint 3 in
a different direction: it preserves actual edge colors.

For every \(V\in P\),
\[
t(U_0,V)-t(U_1,V)=\Delta t_U,
\]
\[
h(U_0,V)-h(U_1,V)=\Delta h_U,
\]
\[
q(U_0,V)-q(U_1,V)=\Delta q_U.
\]
All three are fixed while the exact resultant difference expands.

This exposes the precise remaining bridge to A03: its current theorem is
same-level, whereas these marked pairs have a fixed, generally nonzero,
three-label shift.

## FILES

- notes/a09-proximity-colored-two-path-expansion.md
- notes/a09-elekes-ronyai-zero-resultant-removal.md
- checkpoints/a09-external-theorem-extraction-3.md
- this checkpoint

## NEXT

Prove the shifted-label fibre statement suggested by the colored two-path
output.

Let two marked records satisfy fixed shifts
\[
(t',h',q')=(t+\tau,h+\alpha,q+\beta)
\]
and fixed resultant difference \(R'-R=D\).
Using
\[
36a^2R=X^2+C_t(h),\qquad X=3aq+2bh,
\]
split by
\[
\Delta X=3a\beta+2b\alpha.
\]

- If \(\Delta X\ne0\), test whether fixed
  \((t,h,\tau,\alpha,\beta,D)\) determines \(X\), hence both cells, up to
  divisor fibres.
- If \(\Delta X=0\), count the corresponding outer pair-pairs by the
  sum-of-two-squares structure of the quadratic
  \(3au^2+2bu\).

If this succeeds, the proximity theorem's \(n^{3/2-o(1)}\) colored support
will attach to an A03-type arithmetic fibre rather than merely to the
uncolored root graph.
