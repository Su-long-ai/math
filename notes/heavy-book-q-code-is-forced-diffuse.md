# Distinct q-columns force polynomial native-code support on every heavy book

**Branch:** research/global-secant-code-pricing
**Date:** 2026-12-04
**Status:** proved original-weight matching bound for the assigned-q switching-centered code. On every polynomial root-private zero-curl book, the positive broad-code compression alternative is impossible: the effective q-code support is automatically polynomial.

Fix one genuine root-private synchronized book
\[
\mathcal B=\{R_j:j\in J\},\qquad |J|=K,
\]
on fixed \((p,q,i,i',h)\), with distinct q-columns. Let \(C_j:=C_{ij}\) be the exact upper binary score of leaf \(R_j\). Distinct columns and the selected q-score dictionary give
\[
\boxed{j\ne k\Longrightarrow C_j\not\equiv C_k\pmod q.}\tag{1}
\]

For an ordered pair \(e=(j,k)\), put
\[
\tau_e=C_k-C_j,\qquad
W_e=-(A_k-A_j)(B_k-B_j).
\]
The native q-code is
\[
\boxed{\mathfrak c_q(e)=(\tau_e\bmod q,\;W_e\bmod q).}\tag{2}
\]
The heavy-strip theorem already gives \(q\nmid\tau_e\) for every off-diagonal pair.

Give each leaf its genuine positive atom \(b_j>0\), and write
\[
B=\sum_jb_j,\qquad \beta=\max_jb_j.
\]
No equal-weight replacement is made below.

## 1. One fixed q-translation is a partial permutation

Fix \(a\in\mathbf F_q^\times\), and consider
\[
E_a=\{(j,k):C_k-C_j\equiv a\pmod q\}.\tag{3}
\]
For fixed source \(j\), the target residue \(C_k\equiv C_j+a\) is prescribed; by (1), there is at most one such \(k\). The same holds in reverse for fixed target \(k\).

Therefore
\[
\boxed{E_a\text{ is a directed partial matching},\qquad |E_a|\le K.}\tag{4}
\]

## 2. Every full native code cell is a submatching

For fixed \((a,z)\in\mathbf F_q^\times\times\mathbf F_q\), the full code cell
\[
E_{a,z}=\{(j,k):\mathfrak c_q(j,k)=(a,z)\}\tag{5}
\]
is a subset of \(E_a\). Hence
\[
\boxed{E_{a,z}\text{ is a partial matching},\qquad |E_{a,z}|\le K.}\tag{6}
\]

## 3. Original-weight mass of one code cell

Define
\[
H(a,z)=\sum_{(j,k)\in E_{a,z}}b_jb_k.\tag{7}
\]
Because the cell has source degree at most one,
\[
H(a,z)\le \sum_{(j,k)\in E_{a,z}}b_j\beta
\le \beta\sum_jb_j.
\]
Thus
\[
\boxed{H(a,z)\le\beta B.}\tag{8}
\]
The same argument uses target degree instead, so the estimate is symmetric. Any positive physical mask only decreases the cell mass.

## 4. Weighted collision-energy consequence

Let \(G\) be any retained positive subgraph and put
\[
P_G=\sum_{(j,k)\in G}b_jb_k.\tag{9}
\]
Let \(H_G(a,z)\) be the mass in one native code cell. Then
\[
\sum_{a,z}H_G(a,z)=P_G
\]
and by (8),
\[
\boxed{
Q_G:=\sum_{a,z}H_G(a,z)^2
\le \beta B\,P_G.
}\tag{10}
\]
Hence the effective support
\[
\operatorname{Eff}_2(\mathfrak c_q;G):={P_G^2\over Q_G}
\]
obeys
\[
\boxed{
\operatorname{Eff}_2(\mathfrak c_q;G)
\ge {P_G\over\beta B}.
}\tag{11}
\]

## 5. Dense zero-curl books are automatically code-diffuse

On the complete root-private book, or any positive subgraph with
\[
P_G\ge L^{-1}B^2,\qquad L=M^{o(1)},
\]
equation (11) gives
\[
\boxed{
\operatorname{Eff}_2(\mathfrak c_q;G)
\ge {B\over L\beta}.
}\tag{12}
\]
On the standard row-weight dyad,
\[
{B\over\beta}\ge {K\over L},
\]
so after enlarging the subpower factor,
\[
\boxed{
\operatorname{Eff}_2(\mathfrak c_q;G)\ge {K\over L}.
}\tag{13}
\]
The zero-curl inverse supplies \(K\ge n^{\delta-o(1)}\) on every heavy book carrying fixed-power excess. Therefore
\[
\boxed{
\operatorname{Eff}_2(\mathfrak c_q;G)\ge n^{\delta-o(1)}.
}\tag{14}
\]

Thus a heavy root-private book cannot realize subpower-support compression of the q-native code.

## 6. Consequence for the current centered incidence P0

The current routing offered two exits:
1. positive broad-code compression to effective support \(M^{o(1)}\);
2. a diffuse-code inverse forcing a paid exact carrier, repeated cross-switch relation, or strict typed higher-order operator bound.

Equations (13)--(14) eliminate exit 1 on precisely the polynomial heavy books carrying a constant fraction of the live zero-curl mass.

Therefore
\[
\boxed{
\text{every exponent-relevant heavy book is already in the diffuse-code inverse branch.}
}\tag{15}
\]

No further attempt to obtain a short q-code menu on such a book can close the scalar estimate.

## 7. What remains

This theorem does not itself pay the diffuse book. In fact (10) says the native code collision energy is small relative to its positive \(\ell^1\) mass, which is precisely why Cauchy cannot recover the positive lower.

The next theorem must use additional physical structure before the code sum is collapsed. Available inputs include:

- exact joint fibre \(N(h,\tau,W_\square)\ll M^{o(1)}n\);
- perpendicular prime orientation
  \[
  p\mid\tau,\quad q\nmid\tau,\quad q\mid h,\quad p\nmid h;
  \]
- \(W_\square\not\equiv0\pmod p\) outside \(O(K)\) edges;
- a complete root-private book, so every pair of leaves is a genuine live zero-curl rectangle;
- C01 fixed-row matched-hyperbola and potential-curve geometry.

A successful successor must convert forced q-diffuseness into either a bounded-degree characteristic-zero carrier or a strict typed TT*/Schatten upper. It cannot be another support-compression theorem.

**Global prime/secant code pricing: CLOSED.**
**Heavy-book q-code compression: CLOSED AS IMPOSSIBLE.**
**Scalar eighth: OPEN on the diffuse centered-book inverse.**
