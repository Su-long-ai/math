# A bounded-dimensional integer code for complete true additive pole graphs

This combines [the actual private graph-pole supplier](support-additive-graph-private-poles.md) and [the bilateral single-axis pole theorem](support-additive-single-pole-axes.md). It is not the determinant of the rational \(H\) kernel. We take integer minors of **alternative physical gap and score vectors compatible with one exact word**. Giving that word, and no complete physical vertex, determines a whole fixed-size genuine graph with an exponent independent of its number of vertices. An arbitrarily large true monochromatic subgraph has an exponent independent even of the small-excess margin. Neither statement pays the number of possible exact words.

Let \(G=K_v\) for fixed \(v\), on \(v\) independent physical rows \(E_i\) at the same exact \(t\); retain the original squared-level distribution and the original nonzero score chart. Write \(j_i,k_i,g_i\) for the two exact integer gaps and the true upper chord score. For each edge \(i<j\), put
\[
       H_{ij}=(g_i-g_j)c_{ij},\qquad
       c_{ij}=\frac{j_i}{j_i-j_j}+\frac{k_i}{k_i-k_j}-1,
       \qquad W=\sum_{i<j}C_{ij}H_{ij}
\]
with fixed nonzero coefficients \(C_{ij}\in\mathbb Z\). We allow any fixed \(v\), not growth in \(n\). Heights of individual \(j,k,g\) are at most \(n^{C_j},n^{C_k},n^{C_g}\) with fixed exponents independent of \(v\).

## 1. The unchanged genuine graph supplies edges with private raw pole packets

Under fixed excess \(T\ge n^{5+\delta}\), thicken the old rosters and run the side cuts once on the same original squared-level weights. Draw the extra independent rows conditional on \(t\) only. By the bilateral theorem, each edge gives two mutually coprime clean squarefree prime products \(R_{ij}^{(1)},R_{ij}^{(2)}\) satisfying
\[
    R_{ij}^{(1)}\mid j_i-j_j,\quad R_{ij}^{(2)}\mid k_i-k_j,\qquad
    R_{ij}^{(\nu)}\ge n^\alpha,\quad
    R_{ij}^{(1)}R_{ij}^{(2)}\ge n^\lambda .
\]
Here \(\alpha>0\) is a fixed small margin depending on \(\delta\), and \(\lambda>1\) may be taken as close to \(1+\delta\) as desired with fixed strict margins. Every listed prime is outside the polynomial-height early support, lies on just its declared gap axis, and does not divide \(g_i-g_j\) or the selected single-gap numerator. Exclude also primes dividing the fixed coefficient(s).

In the graph private-pole estimate remove a prime if it divides **either actual raw gap difference of any other edge**, not merely if it remains in that edge's reduced denominator. Its conditional probability is still at most \(2\sqrt{\tau+Ln/U_t}\) per other edge, given the selected true endpoints and the actual prime, since the other edge always has an independent sampled endpoint. Thus the usual expected full logarithmic loss, followed by Markov, allows this stronger deletion at arbitrarily small fixed margins. All the numerical powers above are retained after shrinking them slightly. In particular all packet moduli over edges and axes are pairwise coprime, and every other \(c_{h\ell}\) is a \(p\)-adic integer at each actual private \(p\). For clean upper \(p\mid R_{ij}^{(1)}\), writing \(a=v_p(j_i-j_j)\ge1\),
\[
       v_p(W)=-a,\qquad
       p^a W\equiv C_{ij}\frac{j_i(g_i-g_j)}{(j_i-j_j)/p^a}\pmod{p^a}.
       \tag{1}
\]
The lower version uses \(k_i\). This uses the exact same \(g_i-g_j\) on the two ports since the actual level agrees. Other summands vanish after multiplication by \(p^a\) modulo \(p^a\), and the selected other axis is a unit. The full valuation, not just \(p\mid\operatorname{den}W\), survives.

## 2. An integer lattice fact

Let all edges of a fixed complete graph on \(b\) vertices have pairwise coprime moduli \(m_{ij}\ge n^\beta\), where \(\beta>0\). Consider a set \(\mathcal F\) of integer vectors \(Z=(Z_1,\ldots,Z_b)\) with \(|Z_i|\le n^C\), subject to **supplied** congruences
\[
                           Z_i-Z_j\equiv a_{ij}\pmod{m_{ij}}.
\]
The residues can be arbitrary and the set need not be a lattice coset cut out in its entirety. For any fixed integer \(d\) satisfying \(\beta(d+1)/2>C\), the affine dimension of \(\mathcal F\) is at most \(d\). In fact choose one solution \(Z^0\); all difference vectors \(Z-Z^0\) satisfy the homogeneous congruences. If their span together with the all-one vector has dimension at least \(d+1\), choose \(d\) such columns linearly independent with the all-one column. In any \((d+1)\)-row minor, rows \(i,j\) coincide modulo their supplied modulus. Pairwise coprimality makes that minor divisible by \(\prod_{i<j}m_{ij}\ge n^{\beta d(d+1)/2}\) across the chosen row indices. Its absolute value is at most \(O_d(n^{Cd})\) by the elementary determinant bound; hence every such minor vanishes, a contradiction. For \(b\le d\) the result is vacuous and still holds.

Any affine space of dimension \(\le d\) has a coordinate projection onto at most \(d\) coordinates which is injective on it. Thus, if each coordinate belongs to a set of at most \(n^2\) values, then \(|\mathcal F|\le n^{2d}\). This is a bound **after the congruences are given**; no upper on their number is inferred. The determinant argument is applied to all hypothetical **alternative** integer codewords fitting one fixed physical packet vector, not to a true \(H\) evaluation minor.

## 3. Whole geometry from \(W\) and a known level

Give the exact rational \(W\). Allocate each prime divisor of its reduced denominator to one edge and one port, or to junk. With fixed \(v\) this costs \((2\binom v2+1)^{\omega(\operatorname{den}W)}=L\). The retained actual graph has such an allocation supplied by §1 (not all possible allocations need be consistent). Require that an allocation satisfy the minimum packet sizes and the clean chart conditions on any actual proposed graph. Its primes retain powers from the full reduced denominator if needed.

Apply §2 with \(\beta=\alpha\) to each axis using its packet moduli. The coordinate lists for gaps are subsets of \(A-A\), with at most \(n^2\) values. Thus one allocation gives at most \(n^{2d_j+2d_k}\) candidates for the two full exact gap vectors, where \(d_j,d_k=O((1+C_j+C_k)/\alpha)\) may be set independently of \(v\). Given either actual admissible pair of gap vectors, (1) reads a residue of \(g_i-g_j\) at every allocated prime; using both packets gives one known congruence modulus at least \(n^\lambda\) per edge. The score list is a subset of \(f(A)-f(A)\), again at most \(n^2\) values per coordinate. Apply §2 with \(\beta=\lambda\) to get \(\le n^{2d_g}\) candidates for the entire actual score vector, independently of \(v\). This argument does not assume the linear relation between \(W\) and the \(g_i\)'s by itself solves for them; it uses all separately retained, genuinely private finite-place congruences.

Given the original exact \(t\) as well, the two nonzero actual scores \(g_i,g_i-t\) determine the four physical endpoints per row up to divisor-many lifts. All \(v\) rows therefore cost at most
\[
                   L n^{2d_j+2d_k+2d_g}
\]
per supplied \(W,t\), with a fixed exponent independent of \(v\). The lifted graph need not be unique. If \(t\) is not supplied, the two known gap vectors still let one choose one actual lower endpoint at cost \(n\), read its mate and hence \(t\). An optional scalar calibration makes \(t\) automatically readable: choose one global predetermined prime \(P_0>2|t|\) and larger than every possible true gap difference, using the global height bounds. Replace \(W\) by \(W^\#=W+t/P_0\); then \(P_0 W^\#\bmod P_0\) reads the signed exact \(t\) and no clean pole at any actual packet prime is affected. This is a new declared exact level tag, not free level information claimed for the old \(W\).

## 4. An arbitrarily large true subgraph with exponent independent of small excess

For each supplied prime allocation, color its edges by the axis with larger packet product (break ties with a fixed rule). That product is \(\ge n^{\lambda/2}\). Choose any desired constant subgraph size \(b\); taking the full roster graph size \(v\) at least the corresponding ordinary two-color Ramsey number guarantees a complete monochromatic subgraph on \(b\) **actual selected vertices**. The finite choice of subset/axis is harmless. For self-containment, the usual Ramsey recurrence is obtained by freezing one vertex and dividing its neighbors by their two colors; iterate \(R(m,k)\le R(m-1,k)+R(m,k-1)\), with \(R(1,k)=1\).

On this clique apply §2 only along its chosen strong axis, with \(\beta=\lambda/2>1/2\). It gives at most \(n^{O(1+C_j+C_k)}\) candidates for the exact gaps on that axis. **No other-axis gap is observed or enumerated for these vertices.** At all the chosen-axis clean packet primes, (1) now fixes the score-difference residues entirely from these known same-axis gaps, the coefficient and \(W\); the unread other axis is a unit by actual retention. Then §2 again bounds the score lists by \(n^{O(1+C_g)}\). The original exact \(t\) gives the physical endpoints of the entire chosen clique at divisor cost. Hence, given \(W,t\), there are at most \(L n^{O(1+C_j+C_k+C_g)}\) candidate actual subgraphs in this deterministic selector (as the retained original graph varies), with exponent independent of \(b\) and the size of the fixed positive excess. Without the explicit level, one may pay \(n\) to recover \(t\) if this was the lower-axis clique, and \(n^2\) if only the upper axis was read. The optional level tag avoids that cost.

The common exact graph statistic can consequently compress a long physical group far more strongly than decoding its edges individually, but this is still conditional on its supplied value. No upper for the number/range of attainable \(W\) on supercritical scalar stock, no normalization-preserving old finite-frequency lower, and no claim for a graph size growing with \(n\) is part of the result. The [exact regression](../experiments/support-additive-pole-graph-lattice.py) checks 48 exact modular score readouts on two whole physical sixteen-root graphs, with genuine (p^2) packets, and the independent nonzero integer determinant divisible by every edge modulus.
