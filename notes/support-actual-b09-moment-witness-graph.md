# Higher moments for the actual B09 quotient by a bounded-interaction witness graph

This strengthens the fixed-moment estimates in the [complete score-curve bound](support-actual-b09-quotient-fixed-score-curves.md) and [whole-pair-plane bound](support-actual-b09-quotient-ttstar-complete.md). The operator is exactly the same actual B09 quotient and moving additive gauges, with a fixed (possibly row-dependent) nontrivial joint frequency. In the fixed-scored case, it gives power cancellation with **one true side of size \(p^\epsilon\)** and the other of size \(p^{1/2+\epsilon}\). It does not require independent Mellin frequencies on two ports, and it does not assert that the original hard sample has this population after fixing scores.

## 1. Same directed source and target scores

Fix the actual nonzero directed cubic scores \(G,D\). Let \(K(s,t)\) be the same literal matrix on true source \(s=(x,y)\in E_G\) and true target \(t=(a,b)\in E_D\) used in the fixed-score proof. There we remove only \(O(1)\) total source rows per \(G,D\), including the necessary gap branch collisions. If \(G=D\), every retained row must have nonprincipal Mellin frequency; otherwise a nontrivial additive vector with principal Mellin is allowed. The two gauges of the literal vertical factor may be used independently on individual rows.

Recall the multiplicative witness: at \(r=\lambda j\), \(\lambda^2=D/G\), use \(\lambda=-1\) for \(D=G\). There is a geometric point \(t_s\) above this gap with a simple zero of the real quotient and no own vertical or denominator cancellation. For every Mellin-active row choose one such point once. Include an undirected edge in the source interaction graph for each of the following dependencies, as well as allowing equality of two source indices as a self-edge:

* the two rows have equal gap \(j\), or equal squared gap;
* either row has a zero or pole of its multiplicative rational function at the other's chosen geometric witness.

The degree of this graph (with equality included) is absolutely bounded. For a fixed witness the forward list is bounded by the original comparison argument: fixed gap/cofactor, or intersection of the source cubic with a fixed vertical or actual denominator. To bound the **reverse** list for a fixed competing source \(s'\), its quotient has only \(O(1)\) geometric zeros/poles on the complete normalized \(E_D\), uniformly: its bounded-degree factors do not vanish identically on that cubic. If any of these is the witness of \(s\), its gap is \(\lambda j\), so it fixes \(j\) and there are at most two possible \(s\). This reverse bound is necessary: an outdegree bound alone need not control the forest counting argument below. Standard fixed-degree live chart deletions are part of \(K\); arbitrary edge masks are not.

Fix an ordered product of \(2k\) rows, with first \(k\) entries used directly and last \(k\) conjugated. An isolated **position** in the corresponding graph of indices gives a surviving simple Kummer divisor if the row is Mellin-active; no other factor has a multiplicative zero or pole there. Otherwise the isolated row is purely additive. At \(r=j\), one of the two target first roots gives a simple wild additive pole, and the other rows have different gaps so cannot cancel it. Tame Mellin factors cannot cancel a wild pole. The same conductor proof and [Deligne Weil II, §§3.3.1, 3.3.4](https://pmihes.centre-mersenne.org/item/10.1007/BF02684780.pdf) now bound the complete target correlation by \(O_k(\sqrt p)\). The genus remains at most one, and there are \(O_k(1)\) punctures and total Swan, even for different characters of arbitrary orders.

If no position is isolated, its connected components each have at least two positions and there are at most \(k\). For each spanning forest on the \(2k\) labelled positions, assign an edge of each component first. Summing \(|u(s_i)u(s_j)|\) over that edge costs \(O(\|u\|_2^2)\) by bounded adjacency and Cauchy. Every further vertex has boundedly many choices from its parent and costs \(O(\|u\|_\infty)\). A component of size \(m\) therefore costs \(O_k(\|u\|_2^2\|u\|_\infty^{m-2})\); use \(\|u\|_\infty\le\|u\|_2\) and sum the finitely many forests. The total weight of nonisolated configurations is \(O_k(\|u\|_2^{2k})\). Repeated indices cause no exception to this estimate.

Expanding the actual power moment and using the trivial \(O(p)\) complete bound only on nonisolated configurations yields, for arbitrary complex \(u\),
\[
 \boxed{\displaystyle
 \sum_{t\in E_D(\mathbf F_p)}
 \left|\sum_s u(s)K(s,t)\right|^{2k}
 \ll_k p\,\|u\|_2^{2k}+p^{1/2}\,\|u\|_1^{2k}.}
 \tag{1}
\]
Inserting arbitrary complex \(v\) on an independently chosen target shore and using Hölder bounds the genuine bilinear sum by
\[
 \ll_k \|v\|_{2k/(2k-1)}
       \big(p^{1/(2k)}\|u\|_2 +p^{1/(4k)}\|u\|_1\big).
 \tag{2}
\]
For \(|u|,|v|\le1\) on true supports of sizes \(N,M\), respectively, its ratio to \(NM\) is at most a constant times
\[
 N^{-1/2}(p/M)^{1/(2k)} +(\sqrt p/M)^{1/(2k)}.
\]
This saves a fixed power if \(N\ge p^\epsilon,\ M\ge p^{1/2+\epsilon}\) and \(k\) is chosen in terms of \(\epsilon\). Formula (2) is the corresponding statement with genuine envelopes and without unweighting. With one globally specified frequency and vertical gauge the two sides can be reversed: reversing \(Z_2\) negates it, the reversed \(Z_1\) differs from the forward by a constant depending only on \(G,D\), and the reversed \(\theta\) is the forward one times \(-G/D\). For independently chosen row frequencies no such interchange is claimed.

## 2. More general two-dimensional raw pairs with a constrained first-root inventory

Unfix the two scores. Use the full raw-plane normal form, excluding Mellin-active source rows with \(c_s^2=\kappa\), where \(c_s=G_s/j_s^2\). This is a different scope from (1); the exclusion is not needed there. In a source inventory of \(N\) rows put
\[
 d=\max_{s}\#\{s': c_{s'}=c_s\text{ or }j_{s'}=j_s\},
\]
including equality. Use these pairs as the interaction graph. If one of \(2k\) positions is isolated, then after freezing the target first root \(a\) outside \(O_k(1)\) exceptional values the unshared \(N_c(a,b)\) witness or the simple additive gap pole remains. Indeed all competing denominators and verticals miss that component by the fixed-polynomial proof, every competing cofactor differs, and the leading additive residue is not identically zero. If the isolated row is purely additive, the other factors may have tame poles but no other wild pole there. The complete \(b\)-correlation is \(O_k(\sqrt p)\) at these \(a\)'s. Thus for any set \(\mathcal A\) of \(L\) actual first-root residues, the correlation completed only on \(a\in\mathcal A,\ b\in\mathbf F_p\) is \(O_k(L\sqrt p+p)\), where the second term accounts for the \(O_k(1)\) exceptional slices.

With \(|u|\le1\) the number of nonisolated ordered tuples is \(O_k(N^k d^k)\): a forest with \(\ell\le k\) components costs \(N^\ell d^{2k-\ell}\le N^k d^k\) since \(d\le N\). For a true target set of size \(M\) on those first roots and \(|v|\le1\), the normalized bilinear upper is
\[
 \boxed{\displaystyle
  \frac{|S|}{NM}
  \ll_k
   \sqrt{d/N}\,(Lp/M)^{1/(2k)}
   +\big((L\sqrt p+p)/M\big)^{1/(2k)}.}
 \tag{3}
\]
This includes the full-plane \(L=p\) threshold \(M>p^{3/2+\epsilon}\), and, with a genuine first-root concentration, the threshold is \(M>p^\epsilon(L\sqrt p+p)\). A weighted version is obtained by replacing \(N^k d^k\) before Hölder by
\[
 O_k\!\left(\sum_{\ell=1}^k d^{2k-\ell}\|u\|_2^{2\ell}\|u\|_\infty^{2k-2\ell}\right),
\]
and \(N^{2k}\) by \(\|u\|_1^{2k}\); each initial adjacency edge costs at most \(d\|u\|_2^2\). Neither a dense first-root concentration nor a small \(d/N\) is assumed to follow from the original scalar hypotheses.

## 3. External comparison and old-proof placement

The moment strategy is the Karatsuba mechanism, not an application of a theorem for a character of an additive convolution. [Shkredov–Shparlinski, arXiv:1803.08699v1, Introduction](https://arxiv.org/pdf/1803.08699), record the classical asymmetric threshold for \(\chi(x+y)\); the actual kernel here is a moving rational quotient on non-line target curves, so its product nondegeneracy was proved separately above. More recent estimates, e.g. [Fouvry–Kowalski–Michel–Sawin, arXiv:2511.09459, Theorem 1.3 and Remark 1.4](https://arxiv.org/pdf/2511.09459), impose a suitable non-solvable sheaf and a multiplicative argument with a short interval. They do not give that theorem for the present row-varying **rank-one** sheaves, arbitrary physical roots, and actual quotient.

A physical compression with bounded multiplicity and the old weights can use (2) on a sufficiently populated same-score Cartesian leg. In contrast, A01's \(p\asymp n^2\) hard exact-\(t\) rows can be much smaller than \(p^{1/2}\) on both sides; (1) cannot cover those on its own. In the newer root-scale bank a score-free use of (3) requires the displayed **actual**, not synthesized, first-root concentration and bounded cofactor/gap interaction. Neither bound forces a useful Mellin frequency from the old positive scalar mass or permits swapping two polarized independent leaves.

The [combinatorial regression](../experiments/check_support_actual_b09_moment_witness_graph.js) checks 911,706 ordered tuples including repetitions and 717,828 nonisolated instances on model graphs, with the weighted forest ledger. The actual target witnesses and quotient formulas were independently tested by the fixed-score and full-plane regressions; this new regression is not a substitute for geometric nondegeneracy.
