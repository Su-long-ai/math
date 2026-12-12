# Near-six high spectra: true local thickness and an affine-return obstruction

**Proved under the actual critical near-six low-fold hypothesis.** This note is a receiver, not a supplier of a large affine return and not a solution of the scalar eighth moment.

Take a fixed integer cubic \(f\), true roots \(X\subset[-M,M]\cap\mathbb Z\), \(|X|=n\), \(M=n^{2+o(1)}\), and \(|k f(X)|\le n^{2+o(1)}\) for every fixed \(k\). Write \(F(\theta)=\sum_{x\in X}w_x e(\theta f(x))\) with \(|w_x|\le1\), \(V=n^{1-o(1)}\), and \(E_V=\{\theta:|F(\theta)|\ge V\}\). Constants in the \(n^{o(1)}\) factors are uniform over arc locations, affine multipliers and phase weights. In this notation
\[
 \boxed{|E_V\cap I|\ll n^{o(1)}\big(n^{-6}+|I|/n\big)}
 \tag{1}
\]
for every real arc \(I\) on the circle. For every integer \(q\ge1\) and arbitrary real \(\sigma\),
\[
 \boxed{|\{\theta\in E_V:q\theta+\sigma\in E_V\}|
          \ll n^{-2+o(1)}(q^{-1}+n^{-1}) .}
 \tag{2}
\]
Thus an actual band of mass \(n^{-2+o(1)}\) cannot retain a subpower fraction under even one polynomially large integer multiplier, with an origin adapted to the multiplier. This prices a supplied affine return; it gives no lower on its occurrence.

There is a related uniform packing bound. Fix \(n^{-2-o(1)}\le \rho\), let \(B\subset E_V\) be any measurable set, and suppose shifts \(s\) in an arc of length \(\ell\) each have \(|B\cap(B-s)|\ge\rho\). There is a scale \(u=n^{-6-o(1)}\) such that any set of these shifts at mutual circle distance \(\ge u\) has size
\[
                            n^{o(1)}(1+\ell n^5).                 \tag{3}
\]
Repeated keys within one \(u\)-cell are not ruled out. This distinction matters for cross-prime rational clusters.

## 1. A physical short-pair estimate, not only a global \(L^4\) bound

Use [the all-grids critical theorem](https://github.com/Su-long-ai/math/blob/d17bd17b18c52c8f617f8f4e71f350ecf102d0bd/checkpoints/original-critical-all-grids-and-raw-square-lifting.md), specifically its \(D=1\) case:
\[
 \sum_{0<|h|\le K}|\{x:x,x+h\in X\}|^2 \ll n^{o(1)}\max(n,K).
\]
In particular the number of true ordered pairs of raw gap at most \(K\), including the diagonal, is at most \(n^{o(1)}(n+K)\) for all \(K\ge1\), by Cauchy–Schwarz. The same theorem, via its displayed (4) on one row, gives \(|X\cap[-T,T]|\ll n^{1/2+o(1)}(1+T)^{1/4}\). Choose \(T=n^{2-o(1)}\) just small enough that the deleted roots contribute at most \(V/4\) trivially; for example apply the bound at successively smaller fixed power cutoffs and diagonalize, uniformly relative to the subpower factor in \(V\). Let \(F_0\) denote the surviving sum. For its distinct roots,
\[
 |f(x)-f(y)|=|x-y|\,|a(x^2+xy+y^2)+b(x+y)+c|
                    \gg_f T^2|x-y|.
\]
This does not require \(x,y\) to have the same sign. A translated circle Fejér kernel of frequency radius \(O(1/|I|)\), multiplied by \(O(|I|)\), majorizes the indicator of \(I\). For \(|I|\) bounded below by an absolute constant the constant function is sufficient. Expanding \(|F_0|^2\) and taking absolute values therefore gives
\[
 \int_I |F_0|^2\ll n^{o(1)}|I|\big(n+1/(|I|T^2)\big).
\]
At \(|I|T^2>1\) only diagonal or boundedly many raw-gap levels are needed; the same bound follows from the \(n\) term. On \(E_V\), \(|F_0|\ge 3V/4\), proving (1). This also applies to \(V/2\) with another harmless subpower loss.

By \(\|F'\|_\infty\ll_f nM^3\), take \(u=\min(n^{-6},V/(100C_fnM^3))=n^{-6-o(1)}\) with an absolute \(C_f\) large enough. Every point of \(E_V\) stays in \(E_{V/2}\) after a move of at most \(5u\). Use a maximal \(u\)-separated set in \(E_V\) to cover it by \(u\)-arcs. Its disjoint \(u/3\)-arcs are in \(E_{V/2}\). The [true weighted fourth-moment bound](https://github.com/Su-long-ai/math/blob/d17bd17b18c52c8f617f8f4e71f350ecf102d0bd/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md) and Chebyshev give \(|E_{V/2}|\le n^{-2+o(1)}\), so the cover uses \(n^{4+o(1)}\) arcs. For a covering arc \(J\), if \(2qu\le1\), apply (1) to its actual image to obtain a preimage of measure at most \(n^{o(1)}(u/n+n^{-6}/q)\). If \(2qu>1\), split the image into whole turns and at most two remainders and use \(|E_V|\le n^{-2+o(1)}\). The resulting \(\ll n^{-2+o(1)}u\) is smaller than the \(u/n\) term. Summing over the cover proves (2).

To prove (3), thicken each supplied shift by \(u/3\). These thickenings are disjoint, and for each \(s'\) in the vicinity of \(s\), the original set \(B\cap(B-s)\) maps by \(+s'\) into \(E_{V/2}\), by the derivative bound. Consequently the integral of \(|B\cap(E_{V/2}-s')|\) over the enlarged common arc is at least a constant times \(\rho u\) for every kept shift. Fubini and (1) upper-bound that integral by
\[
 |B|\,n^{o(1)}(n^{-6}+(\ell+u)/n).
\]
Use \(|B|\le n^{-2+o(1)}\) and the lower bound on \(\rho\) to obtain (3). Each retained overlap really uses the same original high set \(B\); no assertion about the precise Lebesgue density of \(B\) at one shift is required.

## 2. Why abstract near-six high-set facts cannot supply the prohibited overlap

Let \(Q=n^4,\ \delta=(100n^2)^{-1}\), and take the explicit measurable comb
\[
                        C=\{\theta:\|Q\theta\|\le\delta\}.
\]
Then \(|C|=2\delta\), and for all fixed \(k,l\) with \(k+l\ge1\),
\(kC-lC=\{\|Q\theta\|\le(k+l)\delta\}\) for sufficiently large \(n\).
It has the stronger local estimate
\[
                   |C\cap I|\ll \delta(|I|+1/Q).
\]
For every prime \(p\nmid n\), multiplication by \(Q\) permutes the \(p^3\) grid.
The **actual** overlap between \(C\) and its translates by \(a/p^3\) is
\[
             |C\cap(C-a/p^3)|=(2\delta-\|Qa/p^3\|)_+ .
\]
Thus \(\asymp p^3/n^2\) actual native shifts have overlap at least \(\delta\) when \(p^3/n^2\) tends to infinity, uniformly over all these primes. Removing \(p\mid a\) deletes only \(O(1+p^2\delta)\) keys, so the same bound holds with primitive fractions. This is not just an overlap of grid neighborhoods.

Nevertheless for every integer \(q\ge1\), every real \(\sigma\),
\[
 |\{\theta\in C:q\theta+\sigma\in C\}|
   =\int_{-\delta}^{\delta}\mathbf 1_{\{\|qv+Q\sigma\|\le\delta\}}\,dv
   \ll \delta^2+\delta/q.
\]
Indeed the image interval of \(v\) meets at most \(O(1+q\delta)\) unit intervals, each giving measure \(O(\delta/q)\) back in the \(v\)-line. No polynomial multiplier has a subpower return fraction. This is an auxiliary measurable counterexample to the inference from just common high overlap, small fixed folds, and the local bound (1). It is **not** a true cubic counterexample. Its natural dual is the integer progression \(Q[1,n^2]\), which cannot contain \(n^{1-o(1)}\) actual cubic scores at polynomial height by the [sharp real progression occupancy](https://github.com/Su-long-ai/math/blob/d17bd17b18c52c8f617f8f4e71f350ecf102d0bd/checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md).

**Next test.** To use (2), derive a real affine return from an additional property of the *true* common cubic spectrum that is demonstrably absent from this comb. To use (3) instead, produce many separated true same-bank overlaps in a window shorter than \(n^{-5+o(1)}\), paying the possible clustering below \(u\). Neither follows by relabelling the top digit of the same native fraction or by treating many rational keys in one fine cell as disjoint frequencies.
