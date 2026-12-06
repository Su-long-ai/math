# Mahler supplies a genuine obstruction to an unconditional whole-stock separated cover

**Pure cubic; not a counterexample to the target moment.** For arbitrarily large sparse positive root dictionaries there exists an actual complete \(k\times k\) equal-score grid with eight distinct roots on every edge and a designated fixed raw coordinate on **each** shore. Covering even a fixed positive fraction of this grid by the separated native squareclass patterns requires \(k^{1/2-o(1)}\) templates. This applies with the specified opposite fifth head available: it is fixed on the whole grid. It does not apply if a predictor can access an arbitrary *different* varying lower raw slot that already identifies the lower parameter.

**External source and realization.** [Kurt Mahler, *Note on Hypothesis K of Hardy and Littlewood*, p. 136, equation (2)](https://carmamaths.org/resources/mahler/docs/040.pdf) gives a signed quartic identity for three cubes. On homogenizing it, set
\[
 V_h(t)=9t^4,\quad Y_h(t)=9ht^3-h^4,\quad Z_h(t)=9t^4-3h^3t .
\]
Then \(V_h(t)^3-Y_h(t)^3-Z_h(t)^3=h^{12}\) identically. We use the signed identity in its opposite-sign chamber, not a theorem that a sparse eighth moment is large. Fix any large integer \(k\). In the sign order \(+,+,-,-\) take the actual upper shores
\[
 E_u=(k^4,V_{2k}(u),Y_{2k}(u),Z_{2k}(u)),\qquad 20k\le u<21k
\]
and lower shores
\[
 F_t=((2k)^4,V_k(t),Y_k(t),Z_k(t)),\qquad 2k\le t<3k.
\]
Both full ordered lists have the same nonzero integer score \(s=k^{12}+(2k)^{12}\), not merely the same residue. All coordinates are positive. Within each of these ranges \(V>Z>Y>\text{its head}\): for the lower range this follows from \(9(t/k)^4-12(t/k)^3-3(t/k)+1>0\) for \(t/k\ge2\) (in fact already \(Z-Y=9t^4-9kt^3-3k^3t+k^4>0\)); the upper has \(u/(2k)\ge10\). The largest lower non-head root is at most \(729k^4\), while the smallest upper non-head root is at least \((18\cdot20^3-16)k^4\). Both heads \(k^4,16k^4\) are below all lower non-head roots. Thus no equality occurs among any edge's eight roots. The dictionary of all these coordinates has \(k\le n\le6k+2\) by monotonicity of \(V\), and height \(M\asymp k^4\). In particular \(L=M^{o(1)}=k^{o(1)}\).

**Why the cover is expensive.** Fix any of the same physical \(A_c\), \(c=0,\pm1\), from [the two-prime positive sieve](https://github.com/Su-long-ai/math/blob/b898810de271206d6ad8100341f088ae38428164/notes/original-separated-cm-squareclass-fifth-power.md). On the two selected lists the known \((s,N)\) receiver has multiplicity \(L\); it still holds on either list separately. For any upper/lower forecasts \(D(E),H(F)\), also if \(D\) accesses the specified lower head, take the proof there with \(Q=\sqrt k\). The two separate original collision second moments have prime-pair averages \(\ll L(k+k^2/Q^2)\); Cauchy in the same measuring prime pairs combines them without assuming independent upper and lower reductions. Thus the number of edges with \([A_c]=[D(E)H(F)]\) is \(O(Lk^{3/2})\) for any fixed template. Each \(A_c=0\) or native branch has \(O(Lk)\) edges by the integer receiver; no zero class is assigned. A union bound forces at least \(k^{1/2}/L\) templates to cover a fixed proportion of the grid. Allowing the template to choose any of the three fixed \(c\)'s costs just a factor three. Padding the original alphabet to cardinality \(n'\asymp k^2\) gives genuine critical height \(M\asymp (n')^2\) and still requires \((n')^{1/4-o(1)}\) templates on this very same grid.

These \(k^2\) guaranteed edges are far below the \(n^5\) global budget; both are supplied quartic one-parameter carriers with fixed heads. This is not a lower bound on the full energy of hypothetical excess or a counterexample to any upper restricted to large hereditary excess. It rules out the deceptively stronger affirmative strategy of furnishing a subpower separated cover for **every** true pair, even with one genuine designated fifth input and no repeated root.

[Exact regression](https://github.com/Su-long-ai/math/blob/898b1092a2cc6d94f0e5df58770d7432944ba5c9/experiments/original-mahler-two-head-private-biclique.py) verifies both raw dictionaries, disjointness, original split \(N\), and all four-edge square tests for \(k=3,8,15\). Here the largest anchored match has \(2k-1\) edges (all trivial ones); this empirical count is not asserted generally or for arbitrary gauges.
