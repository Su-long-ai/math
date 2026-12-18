# True rank spans and repeated spacings

18 December 2026 UTC. **A positive long-difference subregion and a converse rank-localization bound.** They do not bound general large-rank repetitions or finish S01.

Let \(A=\{a_1<\cdots<a_N\}\subseteq[1,H]\) be one fixed actual \(y\)-smooth stock with frozen \(y\le C(\log H)^{3/2}\). It can be the entire genuine dyad. Ranks always refer to this one stock, fixed independently of the words, of the physical difference, and of any colouring. In particular we do not rerank an individual pair in a selected two-point subset. Write \(R_D(k)\) for the number of actual pairs \(a_j-a_i=k>0\) with \(1\le j-i\le D\), where \(1\le D\le N\) is an integer.

## 1. A long physical difference with small true rank span

For \(K\ge1\) one has, without any local smooth density hypothesis,
\[
 \sum_{k\ge K}R_D(k)\ll \min(ND,HD^2/K),
 \qquad R_D(k)\le HD/k\quad(k>0).                                \tag{1}
\]
For a fixed rank lag \(\ell\), telescope the sum of all actual lengths:
\[
 \sum_{i=1}^{N-\ell}(a_{i+\ell}-a_i)
      =\sum_{i=N-\ell+1}^{N}a_i-\sum_{i=1}^{\ell}a_i
      \le\ell H.
\]
Sum the inequality over \(\ell\le D\), retaining only lengths at least \(K\); alternatively count the \(ND\) choices of index and lag. For the other bound in (1), put half-open physical intervals \([a_i,a_j)\) on the actual pairs at one fixed \(k\). At any real cut, the starts of the intervals crossing it are among the last \(D\) stock indices at or before the cut, since the end index is later and at distance at most \(D\) in rank. A start has at most one end at that same actual \(k\). Integrating this multiplicity over the physical stock interval proves \(kR_D(k)\le HD\).

Let \(C_{\perp;D_1,D_2}(K)\) count the genuine [cross-coprime words](polylog-friable-energy-cross-coprime-reduction.md) with \(x-x'=y-y'=k\ge K\), and the two ranks at most \(D_1,D_2\). Cross-coprimality is always on the four original roots, \(\gcd(xx',yy')=1\). At each true \(k\), every real pair on one shore has at most the count of partners of permitted rank on the other, even after removing incompatible words. Consequently
\[
 C_{\perp;D_1,D_2}(K)
        \ll H^2D_1D_2\min(D_1,D_2)/K^2.                           \tag{2}
\]
If only the first shore has a rank bound, then
\[
 C_{\perp;D,\mathrm{all}}(K)
   \ll H^{1/3-\delta+o(1)} \min(ND,HD^2/K),                       \tag{3}
\]
using the independently [proved uniform nonzero smooth-gap bound](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts) for any suitable fixed \(\delta>0\); \(\delta=0\) already follows from the ordinary cardinal bound. Equations (2) and (3) use the **same** actual physical \(k\) in both shores. There is no model that makes the two endpoint pairs independent.

For example \(D=H^\mu\), \(K=H^\kappa\) (or fixed constant multiples, rounding ranks) is paid by (3) when
\(\mu<(\kappa-7/12+\delta)/2\). For two equal rank caps, (2) pays when \(3\mu+2(1-\kappa)<3/4\). Rank windows are not physical windows: (1) supports a genuinely longer physical difference in these ranges. For a finite example in the complete top dyad take \(H=1048576\), \(y=51\), and the two increasing pairs
\[
            (968256,968484),\qquad (561697,561925).
\]
Trial division through \(51\) confirms that the first pair is consecutive in that **full** dyad, the second has rank span \(7\), and all four roots are smooth. Their prime factors on the two shores are disjoint, \(k=228\ge H^{2/3}/64\), and the other actual gap is \(406559\); hence the absolute four-root determinant \(92695452\) exceeds \(H^{5/4+1/24}\). This is a finite consistency check, not an asymptotic lower bound for this subregion.

There is an important restriction for the full dyad. For \(y=(\log H)^{3/2}\), the [local smooth-number estimate, Corollary 1.6](https://arxiv.org/html/2609.10324v1#S1.SS1) gives, uniformly on \(H/2\le t\le H\),
\[
 \Psi(t;y)=\Psi(H;y)(t/H)^{\alpha_H}(1+O(1/\log H)),
                       \qquad \alpha_H\longrightarrow1/3 .
\]
Thus any pair with physical separation at least \(cH\) for a fixed \(c>0\) has rank span \(\gg_c\Psi(H;y)=H^{1/3+o(1)}\) in the complete stock. The formal macro-\(K\) bounds from (2) and (3) do not supply microscopically ranked long intervals in that full stock. No corresponding density claim on polynomially shorter intervals is used here.

## 2. What high energy does force about ranks

For each **positive literal** \(k\), keep the genuine primitive pairs \((x,y)\in A^2\), \(x-y=k\), \(\gcd(x,y)=1\), and write their number as \(r_{\rm pr}(k)\). In increasing order of \(x\), both rank coordinates \((\operatorname{rank}(x),\operatorname{rank}(y))\) strictly increase. Divide the fixed global rank order into consecutive bins of \(D\) indices on each axis. This real path visits at most \(O(1+N/D)\) grid cells: on entering a new cell at least one of its integer cell coordinates increases and neither decreases. Thus the sum of squared cell populations at this \(k\) is at least a fixed multiple of \(D\,r_{\rm pr}(k)^2/N\).

Inside each cell apply a fair prime split exactly as in the [local primitive-row inequality](polylog-friable-energy-cross-coprime-reduction.md#1-a-local-inequality-on-a-genuine-primitive-difference-row). Each genuine primitive witness \((x,y)\) has mean-one weight \(2^{\omega(xy)}\) times the event that \(x\) is wholly red and \(y\) wholly blue. Jensen bounds the squared cell population by the mean weighted count of ordered compatible pairs. All weights cost only \(H^{o(1)}\); the literally identical witness diagonal contributes at most the number of witnesses after dividing by a common upper bound for those weights.

A distinct compatible pair \((x,y),(x',y')\) in the same \(k\)-cell gives the actual transverse word
\[
         x-x'=y-y'\ne0,\qquad \gcd(xx',yy')=1 .
\]
Both transverse ranks are at most \(D\) in the original fixed stock. This map retains the actual \(k=x-y=x'-y'\), hence does not count a transverse word with many original \(k\)'s. The zero transverse difference is exactly the identical-witness diagonal. Summing gives
\[
 \#\{\text{strict cross-coprime words with both ranks}\le D\}
    \ \ge\ H^{-o(1)}\frac{D}{N}\sum_{k>0}r_{\rm pr}(k)^2-N^2 .     \tag{5}
\]
This is a structural **lower** bound with no lower bound on the transverse physical difference. In a full frozen height stock the primitive energy itself is a sufficient positive input: on each \(k\ne0\) split the real pair gcd \(g\mid k\), use divisor Cauchy, and divide to the true primitive row at \(H/g\) and \(k/g\). The original zero difference costs just \(N^2\). This comparison uses the same frozen cutoff at every divided height.

At \(N=H^{1/3+o(1)}\) and primitive energy near \(H^{3/4}\), (5) first exceeds the ordinary diagonal scale for \(D=H^\mu\) with \(\mu>1/4\) strictly. Its exponent is then \(\mu+5/12\) before any fixed margin in the energy. Even if the transverse differences were known to be at least \(H^\kappa\), (2) could beat that lower exponent only for \(\kappa>19/24+\mu>1\). Thus the current positive sorting upper does not discharge the lower implication, and (5) certainly cannot impose a long physical difference merely from a rank bin.
