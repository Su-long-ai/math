# One raw palette, many old sources and many exact lags: the original quadratic diagnostic can lie below self by a power

**The global cubic eighth moment stays open.** This is a counterexample to an overly *local* sufficient-statistic inference, not to the project's theorem. The [thick single-source construction](https://github.com/Su-long-ai/math/blob/10ffed1ca3484c0514e2ad4e65e51cc985627072/notes/support-split-prime-thick-original-source-quadratic-self-obstruction.md) had only one nonzero lag at its prescribed original source. Here many distinct original sources and many true nonzero integer lags coexist on one and the same positive-integer palette, at the same genuine marked prime. Even a separate arbitrary scalar phase for each actual source, exact lag and true target bit cannot rescue this particular diagnostic. There is no height bound or global super-\(n^5\) premise.

Use primes and the large cyclic subgroup order \(N\) of the preceding construction, with \(p/(\log p)^2\ll N\ll p\) (all sufficiently large nonsplit primes; a density-one subset of split primes). Set \(L=\lfloor p^{2/5}\rfloor\), \(R=\lfloor N/L\rfloor\). For sufficiently large \(p\), there exist an \(n\asymp N\) signed-injective physical palette, one genuine \(p\), and a set \(\mathcal A\) of \(\asymp R^2\) actual four-root sources with the following properties:

1. Every \(E\in\mathcal A\) has **entire** ordinary nonzero-lag \((E,p)\) target weight \(W_E\asymp N^2/L\), all unit weights \(+1\), and at least \(2L\) distinct actual integer lags. At each of those \(2L\) lags there are \(\asymp(N/L)^2\) fully distinct ordinary completions. No target is counted for free after merely agreeing modulo \(p\).
2. With the two *actual* target-bit classes \(\epsilon=\chi_p((b-v)(B-V))\), on the exact physical data we have
\[
 {1\over\sqrt p}\sum_{E\in\mathcal A}\sum_{t\ne0}\sum_{\epsilon=\pm1}
       \left|\sum_{\substack{F\text{ true at }E,t,p\\\text{target bit}=\epsilon}}
                    \chi_p(H' I)\right|
   \ \ll\ p^{-1/10}\sum_{E\in\mathcal A}\sqrt{W_E}.                  \tag{1}
\]
The factor \(1/\sqrt p\) is comparable to the magnitude of the true Gauss factor \(\tau_p/(p-1)\). The right uses the **original source-pooled self**, not the larger self with lags separated. On the other hand, even the old mass \(W_E/\sqrt p\) relative to \(\sqrt{W_E}\) is \(N/\sqrt{pL}\gg p^{3/10}/(\log p)^2\) at every displayed source, and each of the \(2L\) main lag sizes itself exceeds \(p\) by a power.
3. All the labels in the construction are shared across the sources: there is one physical set, not a different target set per source. Even if one demands a random label assignment independently of the tested signs, the same comparison with \(p^{-1/20}\) in place of \(O(p^{-1/10})\) holds with probability \(1-o(1)\).

The resulting source set has size \(\asymp N^2/L^2\) and old weight \(\asymp N^4/L^3\); these do **not** approach a super-\(n^5\) global stock. Every source here has the same two normalized cubic-score differences \(+1,-1\bmod p\). This leaves cross-score/global arithmetic and raw-height restrictions as possible substantive inputs to a genuinely global proof. The statement concerns the [original quadratic sufficient diagnostic](https://github.com/Su-long-ai/math/blob/a045099c/checkpoints/original-one-odd-square-clock-native-quadratic-diagnostic.md), not every nonprincipal character sum in the underlying clock.

## The common exact integer lag labels

Use the two disjoint role-colored induced residue families \(\mathcal U,\mathcal V\) (size \(\asymp N\)), and their simultaneous positive-integer lifts of common exact cube difference \(D\equiv1\bmod p\), from the preceding proof. No new prime or field root is assigned to any record. Fix \(R\) reserve pairs on each side (arbitrary, without using measured signs); this is possible for large \(p\). Each original source uses one reserved \(\mathcal U\) pair in positive order and one reserved \(\mathcal V\) pair in reverse order. Discard the \(O(R)\) choices with \(j=a-y=r=A-Y\bmod p\): for a given nonzero gap and fixed score difference the cubic reduces to a quadratic, with at most two pairs. Thus \(|\mathcal A|\asymp R^2\). All its endpoint score residues are signed-injective.

Choose integer scale factors \(\alpha>\beta>0,\ r_1,\ldots,r_L,\ s_1,\ldots,s_L>0\), all \(1\bmod p\), such that
\[
          r_\ell^3+s_\ell^3=\alpha^3+\beta^3=K,\qquad
          r_\ell^3>K/2>s_\ell^3,\quad \alpha^3>K/2>\beta^3 ,
\]
and all \(2L+2\) factors are distinct. This is an *integer*, not merely a finite-field, choice. For completeness, first choose \(\alpha,\beta\equiv1\bmod p\) with \(\alpha>\beta>0\) by CRT, including \((\alpha,\beta)\equiv(1,0)\) at both 5 and 11, and at 17 the affine coordinates of a generator of \(x^3+y^3=1\) with origin \([1:-1:0]\). The group at 17 is cyclic of order 18 by the prior nonsplit cubic calculation after reversing the sign of \(y\). These congruences keep \(K=\alpha^3+\beta^3\) equal to 1 modulo all three auxiliary primes and nonzero mod \(p\). The point \(Q=(\alpha,\beta)\) on \(u^3+v^3=K\) is nontorsion: rational torsion has order dividing 6 by the two auxiliary good reductions at 5,11, whereas \(Q\bmod17\) has order 18. The real curve group is a circle. The multiples of \(Q\) reducing to \(Q\bmod p\) are dense in its positive arc \(u^3>K/2>v^3>0\) by adding multiples of \(\operatorname{ord}(Q\bmod p)Q\). Choose \(L\) distinct such rational pairs, avoiding the reserves; their coordinates are \(p\)-integral. Clear all denominators, including scaling \(\alpha,\beta\), by one positive multiplier \(1\bmod p\). This gives the required honest integer factors. No quantitative height control is claimed.

Multiply every upper reserve by \(\alpha\), every lower reserve by \(\beta\). For the nonreserves, give each \(\mathcal U\) pair an independent uniform label in \(\{1,\dots,L\}\) and physically multiply it by \(r_\ell\); independently label each \(\mathcal V\) pair and physically multiply it by \(s_\ell\). Both entries of a pair get the same factor. The raw palette still has exactly its original single marked residue per element. A genuine upper target must use a positive oriented score pair from this induced matching and a lower target a reversed pair. If their respective scale factors are \(c,e\), equality of the actual integer lags is exactly
\[
                     c^3+e^3=\alpha^3+\beta^3 .
\]
Thus only a label and its own complement can pair. The two directions of label \(\ell\) give the two distinct nonzero integer lags \(D(\alpha^3-r_\ell^3)\) and \(D(\alpha^3-s_\ell^3)\). No cross-label pair is valid. The reserve order \((\alpha,\beta)\) gives zero integer lag. Its reverse \((\beta,\alpha)\) gives one additional potentially genuine lag with at most \(R^2\) completions per source, which we charge **without** assuming any sign cancellation. No other lag is possible. In particular the reverse directions are not inadvertently discarded.

## Uniform true arrays and the common random assignment

For a fixed prescribed source, either target orientation (\(\mathcal U\) above \(\mathcal V\) or \(\mathcal V\) above \(\mathcal U\)), and either bit, first consider the full residue array before applying the label match. Its entry \(a_{ij}\) is the true \(\chi(H'I)\) on the designated live finite/unit/bit part, zero otherwise; the source and endpoints are kept genuine by the subsequent integer labels. The proof for the complete colored families gives an \(O(\sqrt p)\) sum on each row except \(O(1)\) genuine exceptional upper coordinates, whose sums are bounded by \(O(N)\). It also gives the identical **column** bound: interchange the two entire lag quartets in the symmetric formulas \(H',I\); the native lower curve then has the opposite cubic-score difference, changing \(B_0^3+1\) to \(B_0^3-1\) when parameterized in the swapped physical order. Both residue masks are of the same bounded-degree type (compose with reversing the ordered cubic pair when necessary). The source gap inequality \(j\ne r\), the private simple-pole proof, and the nonzero affine coefficient \(1-j/r\) after swapping remain valid. Thus the estimates are uniform in the chosen source and either physical orientation. The count of excluded nonunit or endpoint-colliding entries on these full arrays is \(O(N)\) per source (at most a constant per ordinary row, plus all entries of \(O(1)\) exceptional rows).

After removing the \(R\) reserved candidates on each side, write \(A=(a_{ij})\) for the remaining deterministic array for this source, direction and bit. Uniformly,
\[
 \left|\sum a_{ij}\right|\ll N\sqrt p+NR,\quad
 \sum_i\left|\sum_j a_{ij}\right|^2+
 \sum_j\left|\sum_i a_{ij}\right|^2\ll Np+NR^2+N^2,\quad
 \sum_{ij}|a_{ij}|^2\ll N^2.
\]
The deletion perturbs a nonexceptional row or column sum by at most \(R\); exceptional rows and columns have size \(O(N)\). The proof for a fixed bit writes its indicator as \((1+\epsilon\chi((b-v)(B-V)))/2\) on the unit part. None of these estimates assumes independence of the actual eight roots.

For a given \(\ell\), the two label indicator families \(X_i,Y_j\) are independent Bernoulli variables of mean \(h=1/L\). Put \(Z_\ell=\sum a_{ij}X_iY_j\), the true sign total on the associated exact lag, direction and bit. Its mean is \(h^2\sum a_{ij}\). Expanding in \(X_i-h,Y_j-h\), the two linear parts and bilinear part are orthogonal, so
\[
 \mathrm{Var}(Z_\ell)
 =h^3(1-h)\Big(\sum_i|\sum_j a_{ij}|^2+\sum_j|\sum_i a_{ij}|^2\Big)
       +h^2(1-h)^2\sum_{ij}|a_{ij}|^2 .
\]
No independence in \(\ell\) is required. Sum the absolute means and standard deviations over labels; add the other fixed direction/bit choices and the crude reverse reserve slice. The resulting bound for the expected total **absolute over lags and bits per source** is
\[
     \ll (N\sqrt p+NR)/L +N+\sqrt{Np/L}+R\sqrt{N/L}+R^2 .           \tag{2}
\]
Dividing by \(\sqrt p\,N/\sqrt L\), the terms are bounded by a constant times
\[
       L^{-1/2}+ R/\sqrt{pL}+\sqrt{L/p}+N^{-1/2}
              +R/\sqrt{Np}+R^2\sqrt L/(\sqrt p\,N).
\]
Because \(R\le N/L,\ N\ll p,\ L\asymp p^{2/5}\), this is \(O(p^{-1/10})\). By linearity of expectation the same comparison persists when summing all \(|\mathcal A|\) sources with the **same physical labeling**. A constant-factor Markov bound gives positive probability of this estimate, and a loss \(p^{1/20}\) makes its success probability \(1-o(1)\).

Finally, with probability \(1-o(1)\) each of the two families at each label has \(\asymp N/L\) members, by a binomial tail bound and a union over \(2L\) labels. This is simultaneously compatible with the previous constant-loss Markov event. Every main lag at every source then has \(\asymp(N/L)^2\) ordinary edges: all potential unit exclusions per source in both full directions cost only \(O(N)=o((N/L)^2)\), since \(L^2=o(N)\). The extra reserve lag contributes only \(R^2\ll N^2/L\). Thus \(W_E\asymp N^2/L\) uniformly, justifying the exact self comparison (1). Select one such common labeling and lift it as above. Randomness constructs physical integer sets; it does not reweight measured signs inside an already chosen target stock.

[Exact integer scale check](https://github.com/Su-long-ai/math/blob/f6ee6e113d85e8ce4a62e2a36ea2369066d2b83d/experiments/check_true_integer_multilag_label_scales.js): at \(p=47\), three positive pairs from multiples \(7Q,13Q,19Q\) of \(Q=(48,1)\) have a common integer scale, with seven and only seven nonzero directed lag types including the reserve reversal. [Exhaustive finite covariance check](https://github.com/Su-long-ai/math/blob/b015a9adf90c8e7604d1c3dc4b49a2ec096c8e0d/experiments/check_native_reservoir_multilag_random_variance.js) tests the shared-label identity without Monte Carlo; the general count and the height-free nature of the lift follow from the proof.
