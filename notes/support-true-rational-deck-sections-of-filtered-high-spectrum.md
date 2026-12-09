# The filtered high scalar set has true low-doubling sections on prescribed rational decks

**Unrestricted cubic eighth moment OPEN.** The [filtered high-set theorem](support-scalar-high-set-filtered-flattening.md) can be transferred to one genuine common real offset of **any prescribed rational denominator**. This does not identify a proper product progression inside that section. In particular, the [regular](support-physical-prime-power-middle-digit-cubic-receiver.md), [twisted](support-physical-twisted-prime-power-phase-deck.md), and [staggered](support-staggered-physical-cubic-conductor-masks.md) receiver hypotheses do not follow just by this operation.

Assume the hypotheses and notation of the filtered theorem: initial level \(|F|\ge a_0 n\) of real measure at least \(\mu_0\ge n^{-3}\), an allowed iteration length \(J\), and
\[
 D=\exp\left(O\left((\log n)/J+2^J\log(2/a_0)+\log\log(3n)\right)\right).
\]
The same weights \(0\le w_x\le1\) may be retained. For any prescribed integer \(q\ge1\), there is a **single real** \(\beta_q\) and a set \(S\subseteq\mathbf Z/q\) with
\[
 |S|\ge \mu_0 q/D,\qquad
 |F(\beta_q+s/q)|\ge n/D\ (s\in S),\qquad
 |S-S|\le D|S|.
\]
As usual the absolute constant in the exponent defining \(D\) can increase. If \(a_0\ge\exp(-(\log n)^c)\), \(c<1\) fixed, one can take \(D=\exp(O_c(\log n/\log\log n))\). For example, the prescribed \(q\) may be a prime power of size \(M^{3-\delta}\) in an intended prime-power digit receiver, or the product of two prescribed independent prime-power scales. This conclusion is unconditioned on a claimed divisor of any individual record.

## Exact subgroup argument

In the filtered proof take the initial arbitrarily fine grid modulus \(N\) to be a multiple of \(q\). The proof already permits every sufficiently large integer \(N\): the only size use was no fourth alias and the real derivative error, and the original BSG step already passed through ordinary integer representatives. No change to the original weights or to the filtered acceptance is made. Stop with the actual good set \(B\subset\mathbf Z/N\) and its one offset \(\beta\). It contains at least \(\mu_0 N/D_1\) genuine high centers and satisfies \(|B-B|\le D_1|B|\).

Let \(H\subset\mathbf Z/N\) be the subgroup of order \(q\), and \(\pi\) the quotient. For every occupied quotient label \(t\), let \(B_t=B\cap\pi^{-1}(t)\); write \(g=|\pi(B)|\). For any such \(t\), each \(\pi\)-label \(u\) represented in \(B\) supplies an actual \(b_u\in B\), so the \(g\) translates
\[
                       (B_t-B_t)+b_u
\]
are disjoint, all inside \(B-B+B\). Standard polynomial Plünnecke–Ruzsa bounds give \(|B-B+B|\le D_1^{O(1)}|B|\) (first \(|B+B|\le D_1^2|B|\)); hence
\[
                  |B_t-B_t|\le D_1^{O(1)} |B|/g .
\]
Fibres of size at least \(|B|/(2g)\) retain at least half the actual high points, and each has sub-power difference doubling in the near-top range. Choose one of size at least \(|B|/g\ge |B|q/N\); its coset is exactly one actual real shift \(\beta_q+\{s/q\}\), giving the claim.

This argument may be iterated inside a fibre. In particular suppose the prescribed \(q=q_1q_2\) with \((q_1,q_2)=1\). Under CRT, regard the selected actual high points as edges of a bipartite graph on its two occupied residue sets; its edges are **not** presumed to form a Cartesian product. Delete vertices of current degree less than \(1/8\) of the original average degree on their shore. Total deletion costs at most \(1/4\) of the true edges (each original occupied label is deleted at most once). Each surviving individual row and column is in its own actual rational offset at denominator \(q_1\) or \(q_2\); the same subgroup bound applied to the selected \(q\)-deck **before the vertex pruning** controls its difference doubling relative to its retained degree. Every remaining edge still denotes an original high point. A corresponding statement holds for positive grid cells of width \(1/N\) when needed, by the same derivative estimate.

The two-deck statement is a genuine conditional-degree certificate only. It supplies neither multiplicative independence of the original phase differences nor independently rich completions of every corner. The residue set in a single deck may still be a poorly placed unbalanced model. This result isolates that remaining 1-dimensional cyclic-group problem rather than moving the scalar estimate to an unrelated modulus.

[Exact residue regression](../experiments/true_rational_deck_sections.py) verifies the disjoint translations, one common offset, and the two-deck degree core.
