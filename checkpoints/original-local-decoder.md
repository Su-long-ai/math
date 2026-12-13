# Sharp cubic vertical growth with local constraints and sparse readouts

**Proved class consequence.** This combines the
[sparse-dependency theorem](../notes/support-astra63-sparse-interaction-boolean-vertical-fibres.md)
with a separate assumption on how *legal words* are defined. The
graphs constraining legality and reading the output need not agree.
It includes bounded-width carry or state languages, followed even by
long-range sparse readout interactions.

Let \(\Lambda\) be a language of \(N\to\infty\) legal words on
\(m\le C_0\log N\) positions of alphabet sizes bounded by a constant
\(B\). Legality is specified by local relations on sets of positions.
Suppose for every fixed \(\eta>0\), one can delete \(\le\eta\log N\)
positions from the **constraint** graph so that each remaining
component has at most \(L_\eta\) positions, \(L_\eta\) fixed.
Positions sharing a constraint are joined by an edge. For example,
fixed-width windows have this property by cutting periodic buffers.
An inhomogeneous bounded-state path language can encode states
alongside letters, with each transition checked on two adjacent
positions. Here \(N\) counts legal paths, not unrestricted words,
and injectivity below is on the retained paths.

Let \(U\subset\Lambda\) with \(|U|=N^{1-o(1)}\) have pairwise
distinct genuine integers \(x(u)\) of absolute value \(\le N^C\)
for fixed \(C\). Suppose on \(U\)
\[
         x(u)=c+\sum_j f_j(u|_{S_j}) + O(N^{o(1)}),
       \qquad
         \sum_j |S_j| \log |\operatorname{im} f_j|\le C_1\log N       \tag{1}
\]
with arbitrary real gates on the indicated inputs, no height
assumption on individual gates and \(C_1\) fixed. One may
**additionally** include any sum of tables whose scopes form
cliques in the constraint graph, without counting those tables in
the budget. Empty scopes and constant gates are immaterial.

For each fixed \(\epsilon>0\), at a fixed positive order \(k\),
there are at least \(N^{3-\epsilon}\) distinct values of the sum
of the cubic readings, at **one** pair of exact lower moments:
\[
 \max_{v,w}
 \left|\left\{\sum_{i=1}^k x_i^3:
     x_i\in X=x(U),\quad \sum_i x_i=v,\quad\sum_i x_i^2=w\right\}\right|
                                 \ge N^{3-\epsilon}.                  \tag{2}
\]
Any fixed integral cubic with nonzero leading coefficient has the
same conclusion. The near-full-exponent projected cubic high set
has measure \(\le N^{-3+o(1)}\) even for weights bounded by one.

**Proof.** Choose a small fixed \(\eta\). Fix the deleted positions
at a common pattern. There are at most \(N^{\eta\log B}\) such
patterns, and discard those whose true relative density within
the legal pattern is smaller than \(|U|/(2N)\). This loses at most
half the retained words altogether. Select a largest remaining true
slice \(U'\) and its legal language \(\Lambda'\). Then
\[
     N'=|\Lambda'|\ge |U'|\ge N^{1-\eta\log B-o(1)},\qquad
                        |U'|/N'\ge N^{-o(1)} .
\]
This uses relative density, not merely the size of the slice.

Now \(\Lambda'\) is exactly the product of the finite sets of local
legal fillings in the separate components, with deterministic
positions suppressed. Every alphabet has size at most \(B^{L_\eta}\).
Each additional unbudgeted table touches at most one component and
can be absorbed, along with all others on it, into **one** table of
that alphabet. The total weighted dependency of these added tables
is at most \(\log N'\). The other gates in (1) touch at most their
original number of positions after merging inputs by component, and
their image sizes do not grow. The resulting total budget is thus
\(O(\log N')\), which is linear in the new number of positions since
the new alphabets are bounded. Height and density conditions hold at
the new scale, with a possible increase in the fixed height exponent.
Section 6 of the sparse-dependency theorem yields at least
\((N')^{3-\epsilon/3}\) signed vertical readings in a fixed fold.
Choose \(\eta\) sufficiently small. Use the
[positive transfer](original-product-entropy.md) with a further small
loss to obtain (2). Every full-exponent thinning of \(U\) still
qualifies. This proves the projected assertion by the
[two-way equivalence](original-projected-high-vertical-equivalence.md).
It also gives the same fixed saving from six on this class as in
the [additive readout case](original-product-entropy.md).

When the only readout tables are the local clique tables one may
instead invoke that last additive result directly on \(\Lambda'\).
The point of (1) is that even a bounded-degree expander interaction
graph in the **readout** is permissible; no separator for that graph
is used. Dense unrestricted interactions have only the weaker
[bounded-order witness theorem](original-shuffle-vertical.md)
when their arities are bounded and there are no input constraints.

[Exact finite tests](../experiments/original_local_decoder.py)
check the two different graphs, readout grouping, the radius-two
slot identity and common numerical corrections on a genuine outer
box. None is evidence of asymptotic abundance. The next question
is whether a genuine low-score-growth obstruction forces an
admissible decoder, even after a full-exponent thinning. Nothing
here proves that assertion for arbitrary sparse inputs.
