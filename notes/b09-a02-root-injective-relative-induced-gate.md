# A2/B09 same-carrier root-injective placement — the exact relative-induced gate

**Branch:** \`research/b09-a02-root-injective-weighted-gate-20261204\`  
**Status:** PROVED downstream provenance compatibility and isolated the first unresolved placement step. The missing theorem is a **relative induced-necklace extraction**: cycle edges must lie in the root-injective marked corpus, while every required hole must be a nonedge of the full original support.

The corrected main B09 audit requires the A2 parallel-ladder carrier and the B09 prime to live on the **same** physical root-injective support. The repository separately proves a large globally root-injective marked positive corpus by bank shuffling, but the compatibility with the A2 long-necklace extraction was left open.

This note identifies exactly where compatibility is automatic and exactly where it is not.

---

## 1. Marked root-injective source

For a good native prime \(p\), let
\[
A_p\subseteq A
\]
be one of the globally root-injective physical masks from the bank-equalized supply theorem.

A retained marked record carries:

- its exact nonzero scalar level \(t\);
- its first-prime provenance \(p\);
- all physical roots in \(A_p\);
- the original row/pad weight from the untrimmed source.

On \(A_p\),
\[
\rho_p=1
\]
for the signed root partition and for the signed cubic-score partition used by the source theorem.

The positive supply theorem already gives a power-dense aggregate corpus of such true marked records with no inflated coefficients.

---

## 2. Once a marked full-support necklace exists, all later A2 steps preserve the mark

Assume a genuine A2 private necklace has already been produced with:

1. one fixed exact hard scalar \(t\);
2. one fixed prime mark \(p\);
3. every physical root used by every retained witness lying in \(A_p\);
4. every off-cycle hole certified against the **full original support**, not merely the masked support.

Then all subsequent A2 reductions preserve \(p\) automatically.

### Endpoint privacy and conflict thinning

These only delete physical cycles/records. They cannot create a residue collision among surviving roots.

### Exact full labels

The tags
\[
\Xi_j=(J_j,Q_j,d_j)
\]
and transition labels
\[
L_j=\Xi_{j+1}-\Xi_j
\]
are computed from the same actual roots. Adding them does not alter the support.

### Canonical representative per full-label word

Choosing one already-existing physical chain from each label word is a deletion. The chosen chain remains inside \(A_p\).

### High-\(R\) clique and scalar-weight deductions

These use exact integer scores and original \(R_\tau\) weights. The \(p\)-mark can remain an inert provenance coordinate.

### Parallel-chain pairing

If the full-label class is refined by the existing \(p\)-mark, pairing two selected chains inside that class keeps all roots in the same globally injective \(A_p\).

### Common-level bundle and S4 ladder

The bundle records and four side transitions use only roots from the two marked chains. Hence they remain globally root-injective at \(p\).

### Literal B09 character and weighted principal graph

The B09 phase is then evaluated at the same prime \(p\) on the same physical carrier. The corrected codegree theorem has
\[
\rho_p=1,
\]
and the row-preserving weighted KST theorem applies with
\[
L_p\ll_P n.
\]

Thus **nothing after the marked full-support necklace extraction is the root-injective placement obstruction**.

---

## 3. The p-mark itself does not create a local copy factor

Every retained long necklace lives at one fixed exact hard scalar \(t\).

For a root-scale bank prime \(p\asymp n\), a nonzero polynomial-height integer \(t\) is divisible by only \(M^{o(1)}\) such primes; in the fixed-power regime this is subpower.

Therefore refining one fixed-\(t\) physical family by its native first-prime mark costs only
\[
M^{o(1)}
\]
at that level.

So the obstruction is not “too many p labels per exact scalar”.

The issue is whether the **cycle extraction itself** can be carried out inside one marked edge corpus while retaining holes relative to the original support.

---

## 4. Why the naive masked induced-subgraph argument is invalid

Let
\[
G_t
\]
be the full original physical support graph at exact level \(t\).

Let
\[
H_{t,p}\subseteq G_t
\]
be the selected edge/record graph whose physical roots survive the root-injective mask \(A_p\).

An induced cycle in \(H_{t,p}\) need not be induced in \(G_t\).

Indeed, two nonconsecutive selected vertices may have a genuine original support edge in \(G_t\) whose complementary witness uses a root outside \(A_p\). That edge disappears from \(H_{t,p}\), producing an **artificial masked hole**.

Therefore
\[
\boxed{
\text{nonedge in }H_{t,p}
\not\Longrightarrow
\text{full-support hole in }G_t.
}
\tag{1}
\]

This is the exact reason one cannot simply rerun the old induced-cycle theorem on the masked subgraph and declare the current A2 hypotheses preserved.

The root-injective mask is a vertex/root selector, but the A2 support relation contains existential complementary witnesses; deleting witness roots can delete support edges between surviving anchors.

---

## 5. Correct two-graph formulation

The needed object is a **relative induced cycle** for the pair
\[
H_{t,p}\subseteq G_t.
\]

A cycle
\[
v_0v_1\cdots v_{2\ell-1}v_0
\]
must satisfy:

1. every cycle edge belongs to the selected marked graph
   \[
   v_iv_{i+1}\in E(H_{t,p});
   \]
2. every required nonconsecutive cross pair is a genuine full-support nonedge
   \[
   v_iv_j\notin E(G_t).
   \]

Equivalently,
\[
\boxed{
\text{cycle edges selected in }H_{t,p},
\qquad
\text{holes tested in }G_t.
}
\tag{2}
\]

This is strictly stronger than inducedness in \(H_{t,p}\) and exactly matches the A2 full-support hypothesis.

---

## 6. Sufficient placement theorem

A theorem of the following form would close the current prime-scale gate.

> **Relative marked induced-necklace theorem.**  
> Start from the power-dense marked root-injective positive corpus supplied by the bank-shuffling theorem. On the hard scalar dyad, extract the same target-scale family of private \(2\ell\)-necklaces with
> \[
> E_{\rm cycle}\subseteq H_{t,p}
> \]
> and with every off-cycle hole absent from
> \[
> G_t.
> \]
> Retain the original first-prime mark and reciprocal row weights.

Once this is proved, every downstream step in Section 2 is already compatible with the corrected B09 root-injective codegree theorem.

No second root-injective comparison is needed later.

---

## 7. A weaker sufficient theorem

The full relative induced-cycle count is stronger than necessary.

It would suffice to prove that the artificial-hole sector is target-scale:

\[
\boxed{
\#\{
\text{selected cycles in }H_{t,p}
\text{ having at least one chord in }G_t\setminus H_{t,p}
\}
\le
\text{paid target scale}.
}
\tag{3}
\]

Then ordinary induced-cycle extraction in \(H_{t,p}\), followed by deleting the artificial-hole cycles, yields true full-support necklaces.

This may be easier because an artificial chord exposes an **unselected original witness** joining already-selected anchor data. The bank mask construction has explicit equal root marginals and bounded signed root/score buckets, so one can try to charge (3) to a mixed selected/unselected witness incidence rather than reprove the entire necklace theorem.

---

## 8. Proof-order guardrail

The following shortcut is invalid:

1. extract an induced necklace in \(H_{t,p}\);
2. use root injectivity for B09;
3. later reinterpret its masked missing corners as full-support holes.

The hole statement is needed before the long-necklace structural reductions. It cannot be repaired after the B09 transform.

Conversely, once (2) has been established, the mark may remain a silent Hilbert/provenance coordinate through all later exact labels and operators.

---

## 9. Updated same-carrier frontier

The corrected root-injective placement problem is now:

\[
\boxed{
\text{marked positive source}
\longrightarrow
\textbf{relative full-support induced necklace}
\longrightarrow
\text{all later A2/B09 steps already compatible}.
}
\tag{4}
\]

The first arrow is OPEN.

The second arrow is PROVED by the existing A2 chain/bundle/ladder results together with the corrected modular B09 and row-preserving weighted KST lemmas.

Thus the highest-value next attack is no longer a generic “rerun A2 inside \(A_p\)” statement. It is specifically to pay the **artificial masked-hole sector** (3), or prove the relative two-graph induced-cycle theorem directly.

**Main scalar theorem remains OPEN.**
