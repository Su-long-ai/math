# C01 checkpoint 04 — dyadic row counting closes the upper medium-row region

**Status: PROVED dyadic reverse-degree bound. Scalar eighth remains OPEN.**

Continue from checkpoint 03. Fix one first prime \(p\), one compressed alternate inner endpoint
\[
V=(V_0,V_1),
\]
and dyadic row populations
\[
N_g\asymp G,\qquad N_h\asymp H.
\]

The live alternate matching has
\[
T(U_0)-T(V_0)=t,\qquad
T(V_1)-T(U_1)=t.
\tag{1}
\]

## 1. Each exact t is attained by only subpower many rows from either side

For fixed \(V_0\) and fixed \(t\), equation (1) fixes
\[
T(U_0)=T(V_0)+t.
\]
The positive cubic two-sum fibre theorem gives only \(M^{o(1)}\) physical pair vertices \(U_0\) with this exact pair score. Each such physical \(U_0\), together with the fixed physical \(V_0\), determines at most a bounded number of original row labels \(g\) under the finite pairing/orientation conventions.

Therefore, if
\[
r_G(t)
=
\#\{g:N_g\asymp G,\ \exists\,U_0\text{ live with }T(U_0)-T(V_0)=t\},
\]
then
\[
\boxed{r_G(t)\le M^{o(1)}.}
\tag{2}
\]

Similarly,
\[
s_H(t)
=
\#\{h:N_h\asymp H,\ \exists\,U_1\text{ live with }T(V_1)-T(U_1)=t\}
\]
satisfies
\[
\boxed{s_H(t)\le M^{o(1)}.}
\tag{3}
\]

No B09 phase or A02 code condition can enlarge these fibres.

## 2. Compatible row-pair count

The number of compatible row pairs is
\[
\sum_t r_G(t)s_H(t).
\]
Using (2) and (3),
\[
\sum_t r_G(t)s_H(t)
\le
M^{o(1)}
\min\left\{
\sum_t r_G(t),\,
\sum_t s_H(t)
\right\}.
\tag{4}
\]

The number of rows of population \(G\) is at most
\[
R_G\ll n^{2+o(1)}/G
\]
because \(\sum_gN_g=n^{2+o(1)}\). Likewise
\[
R_H\ll n^{2+o(1)}/H.
\]
Hence
\[
\boxed{
\#\{(g,h):N_g\asymp G,N_h\asymp H,\ g,h\text{ compatible with }V\}
\ll
M^{o(1)}
\min\left(\frac{n^2}{G},\frac{n^2}{H}\right).
}
\tag{5}
\]

For a fixed compatible \((g,h,t)\), the exact pair-score equations in (1) again leave only \(M^{o(1)}\) choices for \((U_0,U_1)\). Thus the same bound holds for the number of live physical outer atoms, up to \(M^{o(1)}\).

## 3. Insert the original row weights

Every atom in this dyadic block carries
\[
\frac1{N_gN_h}\asymp\frac1{GH}.
\]
Therefore the reverse weighted degree from checkpoint 03 obeys
\[
\begin{aligned}
D_{G,H}(V)
&\ll
M^{o(1)}
\frac1{GH}
\min\left(\frac{n^2}{G},\frac{n^2}{H}\right)\\
&=
\boxed{
M^{o(1)}
\frac{n^2}{GH\max(G,H)}.
}
\tag{6}
\end{aligned}
\]

This is a genuine gain from the equality of the two exact \(t\)-coordinates; treating the two row sets independently would give their product and lose the argument.

## 4. Closed dyadic region

The Schur criterion of checkpoint 02 needs
\[
D_{G,H}(V)\le M^{o(1)}.
\]
By (6), this holds whenever
\[
\boxed{
GH\max(G,H)\ge n^{2+o(1)}.
}
\tag{7}
\]

In the balanced case \(G\asymp H\asymp R\), every block
\[
R\ge n^{2/3+o(1)}
\]
is therefore paid.

This is stronger than the earlier generic large-row pruning threshold \(R\ge n^{1-o(1)}\): the B09 alternate-score equality lowers the closed balanced threshold to \(n^{2/3+o(1)}\).

## 5. Exact remaining row box

C01 can now restrict to
\[
\boxed{
2\le G,H<n^{1-o(1)},
\qquad
GH\max(G,H)<n^{2+o(1)}.
}
\tag{8}
\]

For \(G\ge H\), this is
\[
G^2H<n^{2+o(1)}.
\tag{9}
\]

Thus the unresolved reverse aggregation is concentrated on genuinely small/medium original rows. In particular the balanced residual has
\[
G,H<n^{2/3+o(1)}.
\]

## 6. Successor

Exploit one more invariant on the box (8). The strongest immediate candidates are:

1. A01's cubic cofactor / pair-gap collision budget, now only for \(G^2H<n^2\);
2. A02's exact transition code to show the compatible row-pair equality in (5) is itself sparse inside one \(t\)-fibre;
3. a second first-prime or resultant label on the smallest rows.

A counterexample must now produce one fixed compressed inner endpoint with many **different exact levels** and enough small-row pairs to violate (6), while remaining endpoint-disjoint and preserving all exact B09/A02 labels.

No scalar-eighth closure is claimed.
