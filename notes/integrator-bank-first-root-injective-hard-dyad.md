# Bank-first root-injective hard dyads remove the private-necklace density-retention gate

**Status: PROVED reduction from the raw bank-equalized root-injective source, after normalizing by the actual excess exponent.**  
This closes the localization gap left in
\`notes/integrator-root-injective-private-necklace-compatibility.md\`:
one need not prove edge retention separately for each preselected original
hard scalar. Instead freeze the global root-injective prime masks first,
then dyadize the resulting marked same-level corpus in \((p,t)\).

The unrestricted scalar eighth remains **OPEN**. The output is a
same-carrier root-injective private-necklace / parallel-ladder source; the
centered/nonprincipal B09 contraction and its modular exceptional branch
remain downstream.

## 1. Normalize by the actual excess exponent

Let \(\mathcal R_t\) be the true ordered four-root records on exact nonzero
scalar level \(t\), after the standard fixed-role/nonzero/subpower
refinements, and put
\[
R_t=|\mathcal R_t|.
\]

Pass to a counterexample subsequence on which the logarithmic excess exponent
converges:
\[
\boxed{
\sum_{t\ne0}R_t^2=n^{5+\Delta+o(1)}
}
\tag{1}
\]
for one fixed \(\Delta>0\).

This loses nothing in a fixed-power contradiction. If the original assumption
was only \(\sum R_t^2\ge n^{5+\delta}\), then \(\Delta\ge\delta\) after
passing to a subsequence.

## 2. Raw-count root-injective bank source

Use the raw-count alternative in
\`notes/support-bank-equalized-global-root-injective-two-prime-supply.md\`.

For each typical first-bank root-scale prime \(p\), freeze an actual subset
\[
A_p\subseteq A
\]
on which the signed physical-root and signed cubic-score classes are globally
injective modulo \(p\). The first-prime mark is native:
\[
p\mid t,\qquad t\ne0.
\]

Define
\[
\mathcal R^{\rm inj}_{p,t}
=
\{R\in\mathcal R_t:
\text{all four physical roots of }R\text{ lie in }A_p\},
\]
with the same first-prime clean/role masks, and write
\[
R^{\rm inj}_{p,t}=|\mathcal R^{\rm inj}_{p,t}|.
\]

For every fixed \(\varepsilon>0\), apply the bank theorem with excess
parameter \(\Delta-\varepsilon\). Its raw eight-root formulation gives a
frozen family of masks with
\[
\boxed{
\sum_p\sum_{\substack{t\ne0\\p\mid t}}
\bigl(R^{\rm inj}_{p,t}\bigr)^2
\ge
n^{5+\Delta-\varepsilon-o(1)}.
}
\tag{2}
\]

No proportionality statement stronger than (2) is assumed.

## 3. Native-prime attachment is subpower

In the fixed polynomial-height regime,
\[
|t|\le M^{O_P(1)},\qquad p\asymp n,\qquad M\le n^{O(1)}.
\]
Hence every nonzero \(t\) has only
\[
M^{o(1)}
\]
eligible first-bank primes dividing it:
\[
\boxed{
\sum_{p:p\mid t}1\le M^{o(1)}.
}
\tag{3}
\]

Also
\[
0\le R^{\rm inj}_{p,t}\le R_t.
\tag{4}
\]

## 4. A power-dense marked part has no fixed-power retention loss

Put
\[
\eta_{p,t}=\frac{R^{\rm inj}_{p,t}}{R_t}.
\]

For fixed \(c>0\), the sector \(\eta_{p,t}<n^{-c}\) satisfies
\[
\begin{aligned}
\sum_{\eta_{p,t}<n^{-c}}
\bigl(R^{\rm inj}_{p,t}\bigr)^2
&\le
n^{-2c}
\sum_t R_t^2\sum_{p:p\mid t}1\\
&\le
n^{5+\Delta-2c+o(1)}
\end{aligned}
\tag{5}
\]
by (1) and (3).

Choose \(0<\varepsilon<c\) in (2). Then the marked total has exponent
\(5+\Delta-\varepsilon\), while the entire bad-ratio sector (5) has exponent
at most \(5+\Delta-2c\). Thus a power-dense part of the marked source obeys
\[
\boxed{
\eta_{p,t}\ge n^{-c}.
}
\tag{6}
\]

Since this holds for every fixed \(c>0\), one may diagonalize the
counterexample subsequence and dyadize the ratio to retain the contradiction
on a band with
\[
\boxed{
\eta_{p,t}=n^{-o(1)}=M^{-o(1)}.
}
\tag{7}
\]

Equivalently, one may keep a fixed sufficiently small \(c\ll\Delta\)
throughout; (7) is only a convenient exponent normalization.

## 5. Simultaneous marked/original hard dyad

Dyadize
\[
R_t\asymp V,\qquad
R^{\rm inj}_{p,t}\asymp U,\qquad
\eta=U/V.
\]
Only \(O(\log^2 n)\) cells occur.

Using (2), (6)--(7), one cell retains fixed-power excess:
\[
\boxed{
\sum_{(p,t)\in\mathcal T_{\rm inj}}
\bigl(R^{\rm inj}_{p,t}\bigr)^2
\ge
n^{5+\Delta-o(1)},
}
\tag{8}
\]
after the harmless diagonal normalization, and on that cell
\[
\boxed{
U=M^{-o(1)}V.
}
\tag{9}
\]

Moreover
\[
\sum_{p,t}R^{\rm inj}_{p,t}
\le
M^{o(1)}\sum_tR_t
\le
M^{o(1)}n^4.
\tag{10}
\]
Therefore the usual small-\(U\) disposal in the induced-necklace reduction
works on the marked \((p,t)\) family. For the large marked cell,
\[
d_{\rm inj}:=U/n
\]
has the same fixed-power lower margin used in the ordinary hard-dyad proof.

## 6. The paid short-\(C_4\) branch controls the full ambient graph at the marked scale

We are on the long-necklace branch, so the original private-\(C_4\) target
has already been paid on every relevant original hard dyad.

For \(t\) in the selected cell, \(R_t\asymp V\). The existing
few-rectangles theorem therefore gives, for all but a fixed small fraction
of the original \(V\)-dyad mass,
\[
\#C_4(\Gamma_t)
\ll
M^{o(1)}
\left(\frac Vn\right)^4
n^{-\Delta_0},
\tag{11}
\]
for some fixed positive slack \(\Delta_0\) inherited from the contradiction
bookkeeping.

Because \(V=M^{o(1)}U\), (11) is equally
\[
\boxed{
\#C_4(\Gamma_t)
\ll
M^{o(1)}
d_{\rm inj}^{\,4}
n^{-\Delta_0}.
}
\tag{12}
\]

The prime attachment multiplicity (3) is subpower, so pruning the bad
original \(t\)'s still removes only a fixed small fraction of the **marked**
square mass.

Thus the ambient graph used for inducedness remains the full original
\(\Gamma_t\), and it has exactly the local-sparsity margin required at the
marked working density.

No marked \(C_4\) count is substituted for the ambient one.

## 7. Marked working graph and genuine full-support holes

For one retained \((p,t)\), take as working edges only those original
four-root records in \(\mathcal R^{\rm inj}_{p,t}\). Every anchor and every
chosen complementary witness root therefore lies in \(A_p\).

As proved in
\`notes/integrator-root-injective-private-necklace-compatibility.md\`, the
private-necklace argument already permits its working graph to be a
non-induced subgraph, while every chord/hole test is made in the full
ambient \(\Gamma_t\).

The retained-edge ratio is
\[
\eta_{p,t}=M^{-o(1)},
\]
which is stronger than the explicit fixed-power threshold required there.
Hence the Jiang--Yepremyan / Janzer extraction runs with the same fixed-power
slack.

The output consists of exact-length endpoint-private induced necklaces for
which:

- all graph anchors are actual roots in \(A_p\);
- all selected complementary witness roots are in \(A_p\);
- all \(6k\) physical roots are globally \(p\)-injective;
- every off-cycle cross mark is absent from the **full original** difference
  support;
- the original exact scalar \(t\), both translated rosters, and original
  arithmetic holes are retained.

All later deterministic operations—full transition labels, canonical chain
selection, and parallel-chain pairing—preserve this same first-prime
provenance.

## 8. Corrected modular B09 principal graph now applies on the same carrier

On every resulting parallel ladder,
\[
\rho_p=1.
\]

Therefore
\`notes/integrator-parallel-b09-principal-codegree-inverse.md\`
legally gives, outside its dimension-two modular rank-one correspondence
branch,
\[
\boxed{
\text{two-reference principal codegree}\ll_P n
}
\tag{13}
\]
and, for \(N\) transition-distinct ladder states,
\[
\boxed{
e(G_{p,\rm prin})
\ll_P
M^{o(1)}
\bigl(N^{3/2}n^{1/2}+N\bigr).
}
\tag{14}
\]

This is now a same-carrier statement; no one-prime congruence has been
promoted to characteristic zero.

## 9. What is closed and what remains

The previous localization gate is closed in the long-necklace branch:
\[
\boxed{
\text{bank-equalized root-injective source}
\Longrightarrow
\text{root-injective hard dyad}
\Longrightarrow
\text{root-injective private necklaces / parallel ladders}.
}
\]

The live top-ladder tasks are now downstream:

1. insert the generic principal-graph sparsity (14) into the **centered
   literal one-character** Hilbert ledger without making the false
   positive-to-signed inference;
2. classify/pay the dimension-two **modular** rank-one B09 correspondence,
   possibly using the inherited eight-gap divisor separation or an
   independent native prime;
3. respect A1's character-synthesis barrier: collapsing physical root roles
   to an abstract exact-level character map loses exactly the desired
   root-scale \(p^{-1}\).

The unrestricted scalar eighth remains **OPEN**.
