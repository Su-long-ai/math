# C02 checkpoint — fixed-label multicarry fan contains a bounded-length outer-boundary carry cycle

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED finite-complexity reduction of the fixed-label broad-carry fan. Scalar eighth remains OPEN at exact arithmetic classification of the resulting bounded cycle.

C01 \`c01-fixed-word-label-multicarry-fan.md\` gives, in the critical broad-carry branch,

- one native q-shift \(\tau_*\);
- one genuine word label \(g_*=(H_*,\nu_*)\);
- at least \(R\ge K^{\eta/2-o(1)}\) distinct exact horizontal differences
  \[
  D=d_{\tau_*}+pq\,\kappa;
  \]
- and for each chosen center edge \(e\), at least \(K^{1-o(1)}\) actual common-boundary outer words in this same literal cell.

Using the all-boundary one-port finite-fibre theorem, each such heavy cell contains a genuine outer matching of size \(K^{1-o(1)}\). Choosing one center edge for each distinct \(D\) gives \(R\) pairwise differently colored matchings on only \(K\) left and \(K\) right outer leaves.

After splitting each outer leaf into its at most four actual graph-boundary root roles, their union is a bipartite multigraph on \(O(K)\) physical boundary-root vertices with
\[
K^{1+\eta/2-o(1)}
\]
colored edges.

Hence either:

1. two different exact carries use the same ordered physical boundary-root pair; or
2. the simple support contains an even cycle of length \(O_\eta(1)\).

Adjacent cycle edges have different colors because each color class is a matching.

If the cycle carries exact differences
\[
D_1,\ldots,D_{2\ell},
\]
then
\[
\Omega=D_1-D_2+\cdots-D_{2\ell}
\]
is automatically divisible by \(pq\), since all \(D_j\) lie over the same fixed p-row residue and q-shift:
\[
\boxed{\Omega=pq\,m.}
\]

So the broad-carry fan reduces to a bounded physical configuration with zero alternating word-label holonomy and either nonzero exact CRT holonomy \(m\ne0\), or a bounded additive relation among distinct exact carries when \(m=0\).

No exact-\(D\) projector is inserted.

---

## 1. Heavy cell gives a bounded-degree outer relation

Fix one selected center edge \(e=(r,r')\). Let \(L_e,R_e\) be its outer sets and
\[
\ell_e(s),\rho_e(u)\in G_q=\mathbf F_q\times\mathbf F_q^\times
\]
the genuine left/right relative labels.

A word belongs to \(g_*\) iff
\[
\ell_e(s)\rho_e(u)=g_*.
\tag{1}
\]

Let
\[
\mathcal R_e=\{(s,u):\ell_e(s)\rho_e(u)=g_*\}.
\]

By the fixed-label fan,
\[
|\mathcal R_e|\ge K^{1-o(1)}.
\tag{2}
\]

Fixing \(s\) fixes the required right one-port label. The completed C08 all-boundary theorem leaves only \(M^{o(1)}\) physical target chords, and restoring same-level outer-record provenance costs only \(M^{o(1)}\). Hence
\[
\deg_{\mathcal R_e}(s)\le M^{o(1)}.
\]
The symmetric statement holds for \(u\).

Greedy matching therefore gives
\[
\boxed{\mathcal M_e\subset\mathcal R_e,\qquad |\mathcal M_e|=K^{1-o(1)}.}
\tag{3}
\]

Thus every selected exact carry acts as a large partial bijection between outer leaves.

---

## 2. Choose one matching per distinct exact carry

From the C01 fan choose \(R\) pairwise distinct exact values \(D\), with
\[
R\ge K^{\eta/2-o(1)},
\]
and one heavy center edge \(e_D\) for each. Retain its matching \(\mathcal M_D\).

Then
\[
E_{\rm col}:=\sum_D|\mathcal M_D|
=
RK^{1-o(1)}
\ge K^{1+\eta/2-o(1)}.
\tag{4}
\]

Each color class is a matching.

---

## 3. Lift matching edges to actual physical boundary roots

Every selected common-boundary word has an ordered graph boundary \((a,b)\), where \(a\) is one of four literal roots of the left outer record and \(b\) one of four roots of the right outer record.

Split every outer leaf into at most four root-role vertices. Global root privacy ensures roots from different leaves remain physically distinct.

Every selected word is now an edge of a bipartite multigraph \(\mathfrak G\) on at most \(8K\) vertices, still with \(E_{\rm col}\) edges. Each carry color remains a matching.

If two different colors give the same ordered pair \((a,b)\), we have the bounded parallel-boundary configuration
\[
\boxed{
(\tau_*,H_*,\nu_*,a,b)\text{ fixed},\qquad D\ne D'.
}
\tag{5}
\]

So assume the support is simple.

---

## 4. High average degree forces a bounded cycle

The simple support has
\[
N\le8K,\qquad
E\ge K^{1+\eta/2-o(1)},
\]
so average degree
\[
\bar d\ge K^{\eta/2-o(1)}.
\]

Delete vertices of degree below \(\bar d/4\); a nonempty subgraph remains with minimum degree
\[
\delta\ge K^{\eta/2-o(1)}.
\]

If it had no cycle of length at most \(2r\), a breadth-first tree to depth \(r\) would contain at least \((\delta-1)^r\) vertices. Choosing any fixed
\[
r>3/\eta
\]
makes this exceed \(8K\) for large \(K\), contradiction.

Therefore
\[
\boxed{\mathfrak G\text{ contains an even cycle of length }2\ell=O_\eta(1).}
\tag{6}
\]

Adjacent edges have different carry colors, since a color class is a matching.

---

## 5. Exact carry holonomy

Let the cycle edge carries be
\[
D_1,\ldots,D_{2\ell}.
\]

All satisfy
\[
D_j\equiv d_{\tau_*}\pmod{pq}.
\]
Hence
\[
\Omega
=
D_1-D_2+\cdots-D_{2\ell}
\]
has cancellation of the common residue and
\[
\boxed{pq\mid\Omega.}
\tag{7}
\]

Write
\[
\Omega=pq\,m.
\tag{8}
\]

If \(m\ne0\), this is a bounded-length nonzero characteristic-zero CRT carry holonomy.

If \(m=0\), the distinct/partly distinct exact carries satisfy the bounded additive relation
\[
D_1+D_3+\cdots+D_{2\ell-1}
=
D_2+D_4+\cdots+D_{2\ell}.
\tag{9}
\]

---

## 6. Genuine word-label holonomy is balanced at the same time

Every edge was selected from the same literal cell
\[
g_*=(H_*,\nu_*).
\]

Alternating the group labels around the even cycle gives
\[
g_*g_*^{-1}\cdots g_*g_*^{-1}=1
\]
in
\[
G_q=\mathbf F_q\times\mathbf F_q^\times.
\tag{10}
\]

This is only a label identity; no unsupported claim that the support cycle is already a single B04 path is made.

The exact residual is therefore
\[
\boxed{
\text{bounded boundary-root support cycle}
+
\text{zero genuine word-label holonomy}
+
\text{exact carry holonomy }pq\,m.
}
\tag{11}
\]

---

## 7. Successor

The \(K\)-scale broad-carry fan can now be replaced by bounded configurations.

### Parallel-boundary branch
Classify two different exact carries with the same
\[
(\tau_*,H_*,\nu_*,a,b).
\]

### Short-cycle branch
Classify an \(O_\eta(1)\)-length cycle of actual words in the same
\[
(\tau_*,H_*,\nu_*)
\]
cell, with exact holonomy \(pq\,m\).

For \(m\ne0\), apply characteristic-zero resultant/carrier elimination to this finite configuration.

For \(m=0\), repeated zero-holonomy cycles force bounded additive relations among exact carries and should feed the joint exact-score BSG branch.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
