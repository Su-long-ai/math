# Cross-prime ordinary phase budget with the actual lag divisor still attached

**Unrestricted scalar eighth moment OPEN.** This is an ordinary-defect estimate, not an upper for the high-wild canonical scalar \(A'\) of the current superlinear construction. It keeps the actual \(p\mid t\) condition in the prime average. A superlinear root dictionary can also be made injective for this ordinary coordinate on the same weighted old bins, but that does not force a literal \(A'\) surplus to become an ordinary mode.

For the top lag quartets of [the raw-ordinary equivalence](support-raw-ordinary-lag-equivalence.md), let \(r(t,h)\) count their original root-product weight at exact integer \((t,h)\). In this note \(0\le w\le1\), \(A\subset[1,M]\), \(n=|A|\), and \(L=M^{o(1)}\). After the usual fixed affine depression, omit the \(O_f(1)\) roots on the other sign tail, or retain their standard \(Ln^5\) payment. For the whole unweighted majorant,
\[
                  \sum_{t,h} r(t,h)^2\ll_f L n^5.            \tag{1}
\]
This is the exact two-frequency eighth moment, not a congruence condition. It follows from the two-frequency sixth moment \(\ll Ln^3\) and the square of the trivial \(n\) supremum. Given the exact sum and cubic sum of three roots after affine depression, \((x+y)(x+z)(y+z)=((x+y+z)^3-(x^3+y^3+z^3))/3\). Positivity on the chosen tail excludes the zero product. The signed original polynomial only adds a fixed linear term, known once the ordinary sum is fixed. This is the elementary [upstream F4 proof](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/01_D8_Equivalence_and_Integer_Branches.md).

## 1. The ordinary centered phase on one real prime bank

Freeze any extra actual positive lag divisor \(m\) independent of the bank \(\mathcal P\subset[P,2P]\); allow a positive-density prime bank, so \(|\mathcal P|\gg P/\log P\). Define
\[
  \mathcal V(p;m)
   =\frac1p\sum_{s\bmod p,\ s\ne0}
      \sum_{\substack{t\ne0\\m\mid t,\ p\mid t}}
      \left|\sum_h r(t,h)e_p(sh)\right|^2 .
\]
Then
\[
            {\mathbb E}_{p\in\mathcal P}\mathcal V(p;m)
                \ll \frac{L}{P}(1+M/P)\, n^5.                \tag{2}
\]
More precisely replace \(Ln^5\) by the weighted exact sum from (1) with \(m\mid t,\ t\ne0\), leaving the subpower factor for the bank alone. For fixed \(t\), complete the additive average at a fixed \(p\), giving its genuine ordinary matching-residue collision. The true \(h\)'s occupy an interval of length \(O(M)\), so by Cauchy each class mod \(p\) costs at most \(O(1+M/P)\) times its exact \(h\) square mass. **Now** average over \(p\), using the true \(p\mid t\): each nonzero polynomial-height \(t\) names only \(O_f(\log M/\log P)\) primes of this bank. This gives (2) and is stronger here than applying the usual full rational large sieve after forgetting the genuine \(p\mid t\). The \(t=0\) term cannot use this divisor budget.

For the positive uncentered ordinary residue collision (include \(s=0\) in \(\mathcal V\)) the same estimate holds. Consequently it also majorizes that positive count on any subsequently deleted physical substock; it does not claim a positive centered cancellation on arbitrary pair masks. For the whole original root weight, (2) is exactly the mean of the true ordinary defect variances from the [zero-additive denominator comparison](support-literal-alternate-rootwise-mode-haar.md#3-no-additive-h-mode-exact-ordinary-defect-variance), with the true nonzero lag condition. The high raw-to-ordinary inequality gives, for the same \(m,p\) and actual nonzero lag,
\[
 D_{p;mp}^{\ne0}\le 2\mathcal V(p;m)+2T_{mp}^{\ne0}/p^2 ;
\]
the exact Fourier step there can omit \(t=0\) since it is applied to the real lag coefficients after they have been formed. This is not the invalid off-diagonal refinement of the whole \(D\)-majorant.

At \(M\asymp n^2\) and \(P=n^{1+\beta+o(1)}\) it pays an ordinary additive average below \(T/P\) by a power if \(\delta+\beta>1\), relative to \(T\ge n^{5+\delta}\). It is not a closing estimate on the small-\(Q\) high-\(D\) stock: the \(M/P\) factor is then too large in general. It is not an upper on the mixed \(A'\) label of the [above-null high-wild construction](https://github.com/Su-long-ai/math/blob/67a594626501deea3aae5c4d46938fb9c605f93d/checkpoints/original-superlinear-primitive-and-same-tame-wild-persistence.md).

## 2. Exact ordinary injection within the same superlinear rows

In the superlinear supplier's dyad, keep its original same-\(C\), \(G\bmod p\) bins, its comparable unary weights, and the actual \(p\mid t\). For one row \(E=(x,y;X,Y)\) let \(h_E=x-y-X+Y\). Then \(h_E-h_F\) is the exact ordinary defect of the two lag halves. After paying exact \(t=0\) as before, (1) shows that the globally averaged weight of edges with \(h_E=h_F\) is \(\ll Ln^5/P\), since each nonzero \(t\) names only boundedly many bank primes. This bound can be included in the original simultaneous prime choice. Within each **actual** \((C,G\bmod p)\) bin retain just one row for every distinct exact value of \(h_E\). Loss of rows, measured in dyad-weight squares, is at most a constant times the weight of the duplicate-\(h\), nonzero-\(t\) edges plus a constant times the exact-\(t=0\) excess above the true diagonal. The original bin degree cap \(R\) then bounds the lost actual edge count by \(O(R)\) times that deletion budget.

The exact-\(t=0\) duplicates must be treated **before** invoking this deletion argument, since their global cost \(LT/U\) does not automatically stay negligible after multiplication by \(R\). One safe route is first retain at most one row for each exact \(G\), independently of \(p\), within actual \(C\). The fixed nonzero exact \(G\)-fibre has at most \(L\) rows, so this loses only subpower in the unary dyad, and the selected bin degrees and density may be re-equalized with those subpower losses absorbed. Then all unequal rows in an old bin have unequal exact \(G\), and no \(t=0\) duplicate term remains. When \(R=n^{e+o(1)},\,e<\delta\), the remaining repeat-\(h\) removal has cost \(\ll LRn^5/P=o(W)\). No choice of target is made after diagnosing a fresh prime.

On this **same** retained superlinear stock, every prescribed exact \(h_E-h_F=d\) gives at most one target \(F\) per source and old bin. For a fresh prime bank \(q\asymp S\) chosen after the old \(p\) is frozen, every nonzero actual \(h_E-h_F\) has only \(O(\log M/\log S)\) possible \(q\) labels. The actual \(q\)-matching positive mass therefore averages \(\ll LW/S\), preserving the old \(p\) and score levels. This is not a product of expectations from independent model paces, and provides no new signed lower or saving beyond generic sparse occupancy by itself.

[Regression](../experiments/ordinary_exact_lag_cross_prime.js): 2,614 true prime/lag bins, 6,450 actual old injectivity bins, and 29,768 incident edges removed in the repeat-\(h\) check.
