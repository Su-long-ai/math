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


## 3. The actual score congruence improves the result for every measurable target

For every integer \(q\ge1\), any measurable \(W\subset\mathbb T\), and any real \(\sigma\), the same true high set satisfies
\[
 \boxed{|\{\theta\in E_V:q\theta+\sigma\in W\}|
             \ll n^{o(1)}(1/q+1/n)|W|.}                         \tag{4}
\]
In particular if \(|E_V|\ge n^{-2-o(1)}\), the image \(qE_V\) has measure
\[
                    |qE_V|\gg n^{-2-o(1)}\min(q,n).             \tag{5}
\]
This is genuinely stronger than (2): the target does not need to be a high set, and the bound is relative to its own measure, not to \(n^{-2}\). It distinguishes the rational comb in §2, whose image at \(q=Q\) has measure \(2\delta\).

It is enough first to handle \(q\le C_f M^3\). For some uniform subpower cutoff \(L\), discard the true roots where \(\gcd(f'(x),q)>L\). This changes each Fourier value by less than \(V/4\). Indeed [the derivative-divisor estimate (5) of the all-grids theorem](https://github.com/Su-long-ai/math/blob/d17bd17b18c52c8f617f8f4e71f350ecf102d0bd/checkpoints/original-critical-all-grids-and-raw-square-lifting.md#1-enough-actual-score-cells-with-no-averaging-over-moduli) bounds, for each \(g\mid q,\ g\ge n^\kappa\), the number where \(g\mid f'(x)\) by \(n^{1-\min(\kappa/8,1/2)+o(1)}\), uniformly. There are only \(n^{o(1)}\) divisors of each \(q\); choose \(\kappa\downarrow0\) sufficiently slowly for the given threshold. Denote the survivor sum by \(F_q\).

Split by \(g=\gcd(f'(x),q)\le L\). For one fixed \(g\) and one fixed score residue modulo \(q\), the local polynomial inverse in that theorem locates the roots in only \(n^{o(1)}\) raw classes modulo \(D=q/g\). Thus if \(N_{a,b}\) counts these surviving roots with raw residue \(x\bmod D=a\) and score residue \(f(x)\bmod q=b\),
\[
 \sum_b\Big(\sum_a N_{a,b}\Big)^2
       \le n^{o(1)}\sum_{a,b}N_{a,b}^2
       \le n^{o(1)}\sum_{a\bmod D}|\{x\in X:x\equiv a\bmod D\}|^2.
\]
If \(D\le n\), the all-grid raw bound prices the last expression by \(n^{o(1)}(n+n^2/D)\). If \(D>n\), use its \(|j|\le 2M/D\) case and Cauchy, including the \(n\) diagonal: the bound is \(n^{1+o(1)}\), since the number of eligible nonzero raw gaps is at most \(O(n^{1+o(1)})\) and their squared multiplicities sum to \(n^{1+o(1)}\). Summing by \(g\) and using Cauchy for the at most \(L\) strata gives the **score** collision bound \(n^{o(1)}(n+n^2/q)\). If \(q>C_f M^3\), distinct true scores cannot be congruent at all, so the same bound is immediate without any deletion.

For every real base \(\theta_0\), Parseval on the actual \(q\)-orbit gives
\[
 \sum_{a\bmod q}|F_q(\theta_0+a/q)|^2
 \ \le\ q\, n^{o(1)}(n+n^2/q).
\]
On a true high angle, \(|F_q|\ge3V/4\). Therefore any orbit contains at most \(n^{o(1)}(1+q/n)\) genuine \(E_V\) points, uniformly in its base. Integrate this pointwise bound over the target variable \(q\theta+\sigma\), with each inverse point having Jacobian \(1/q\), to get (4). In (5), take \(W=qE_V\).

## 4. A sharper irrational comb: (4) alone does not supply the contradiction

Take a fixed badly approximable real \(\alpha\), for instance the golden ratio, with \(\|k\alpha\|\gg_\alpha 1/|k|\) for all nonzero integers \(k\). Set \(N=\lfloor n^4\rfloor,\ u=10^{-3}n^{-6}\), and
\[
 C_\alpha=\bigcup_{j=-N}^N (j\alpha+[-u,u])\bmod1.
\]
The arcs are disjoint since the centers are \(\gg 1/N\) apart. This set has measure \(\asymp Nu\), fixed-fold growth \(O_{k,l}(Nu)\), and the stronger local arc bound \(O(u+Nu|I|)\). It also satisfies (4) with an absolute loss depending on \(\alpha\), **for every \(q\)**.

To see the orbit bound, for \(qu<1/3\) use the lattice
\[
 \Lambda_q=\{(j/N,(qj\alpha-r)/(qu)):j,r\in\mathbb Z\},
 \qquad\det\Lambda_q=(Nqu)^{-1}.
\]
Any one orbit contains at most as many \(C_\alpha\) points as a fixed-size translated box contains points of this lattice. Each \(j\) gives at most one integer \(r\) there, with equality not needed. If a shortest nonzero vector has length \(\lambda_1\), then \(\lambda_1^{-1}\ll_\alpha q\sqrt{Nu}\ll q/n\): for \(j\ne0\), the defining coordinates imply \(1/(q|j|)\ll\lambda_1 q u\) and \(|j|\le \lambda_1 N\); for \(j=0\), the inverse length is at most \(qu\). The number of lattice points in a fixed-size translated box is \(O(1+\lambda_1^{-1}+(\det\Lambda_q)^{-1})\). An elementary proof counts points on lines parallel to a shortest primitive lattice vector: their spacing on a line is \(\lambda_1\), and the lines have separation \(\det\Lambda_q/\lambda_1\). If \(\lambda_1\) exceeds the box diameter there is only one point. Thus the count is \(O_\alpha(1+q/n)\). When \(qu\ge1/3\), each real arc contains \(O(qu)\) orbit points, so the total is \(O(Nqu)\), even smaller. Integration proves (4) for this comb.

The same comb still has true native overlap supply. For \(q u<1/3\), the origin rectangle \(|j|\le N/2,\ |qj\alpha-r|\le qu/2\) has \(\gg Nq u\) lattice points. Indeed translate its rectangular half to average the count at the volume divided by determinant, then subtract one of the found lattice points to return an equal number to the origin rectangle. The resulting \(r/q\bmod1\) are distinct: otherwise two distinct centers \(j\alpha\bmod1\) would be at distance \(\le u\), impossible; \(r\) at each \(j\) is unique in the window. Every such rational shift pairs \(\gg N\) genuine arcs, with overlap length \(\gg u\), because it differs from the true \(j\alpha\) by at most \(u/2\).

Even primitive \(q=p^3\) keys, for almost every prime \(p\asymp n^\beta\) with \(2/3<\beta<1\), attain the natural count \(\gg p^3/n^2\). To prove this, suppose the \(p^2\)-grid has at least \(K=p^3n^{-\eta}/n^2\) keys in the same origin rectangle, with \(0<\eta<(3\beta-2)/2\) fixed. The upper lattice count (now at \(q=p^2\), with determinant inverse \(O(1)\)) forces a nonzero short vector of length \(O(1/K)\). Its \(j\ne0\), since the \(j=0\) vectors have length at least \(1/(p^2u)\). Put \(s=p^2j\). Then
\[
 |s|\ll n^{6+\eta-\beta},\qquad
 \|s\alpha\|\ll n^{-4+\eta-\beta}.
\]
Bad approximability spaces the points \(s\alpha\) for these signed integers by \(\gg n^{-6-\eta+\beta}\), hence there are \(O_\alpha(1+n^{2+2\eta-2\beta})=o(n^\beta/\log n)\) possible nonzero \(s\). Each such \(s\) has only boundedly many prime divisors in the dyad. So almost every \(p\) has fewer than \(K\) keys with \(p\mid r\) on the \(p^3\)-grid. The primitive count follows. Thus enforcing the actual orbit upper (4) in a purely abstract high-set model does not remove the native high overlap construction.

Nevertheless there is a direct **true cubic veto** for sharing this irrational comb. For every arbitrary translated copy \(C_\alpha+\sigma\),
\[
                 |E_V\cap (C_\alpha+\sigma)|
                    \ll n^{-1/4+o(1)}|C_\alpha|.               \tag{6}
\]
Indeed the exponential coefficient of the comb at score frequency \(d\in\mathbb Z\), divided by its measure, is bounded by
\[
              O\!\left(\min(1,(N\|d\alpha\|)^{-1})\right)
\]
by the sum over the actual centers. A real translation contributes only a unit phase. Separate the true chords of \(F\) according as \(\|\alpha(f(x)-f(y))\|\le n^{-15/4}\) or not. The complement contributes at most \(n^{7/4}\) to the integral divided by \(|C_\alpha|\). In the narrow band, fix the actual root \(y\). Then the true integer reading \(d=f(x)-f(y)\) belongs to
\[
               |d|\le C_f M^3,\qquad
               |d\alpha-b|\le n^{-15/4},\quad b\in\mathbb Z .
\]
This is an actual rank-two lattice chart, with linear score and no ambiguity of lifts. Bad approximability spaces the \(\alpha d\bmod1\) for \(|d|\le C_f M^3\) by \(\gg M^{-3}\), so this chart has at most \(n^{9/4+o(1)}\) readings. By [sharp fixed-rank cubic occupancy](https://github.com/Su-long-ai/math/blob/d17bd17b18c52c8f617f8f4e71f350ecf102d0bd/checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md), there are at most \(n^{3/4+o(1)}\) actual choices of \(x\) for each \(y\). Hence this part contributes \(n^{7/4+o(1)}\) as well, and Chebyshev at \(V=n^{1-o(1)}\) proves (6).

The model and receiver isolate a stricter missing step: one would need to produce a few such **true compact angular generators** (or another substantive cubic-sensitive relation) from the common real high set. Finite-field displacement labels with unrestricted true high carries do not imply a real irrational comb.
