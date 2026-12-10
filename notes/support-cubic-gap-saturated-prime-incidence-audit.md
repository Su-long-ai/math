# Cubic GAP dilation: audit of unmasked codegrees and the saturated coefficient graph

**The unrestricted eighth moment is open.** These are genuine occupancy bounds for integer progressions, including nonproper presentations. The strongest estimate saturates one raw \(p\)-inverse class per actual score residue. This is different from a uniform estimate of the entire unmasked dilation graph. It does close an explicit upper-end portion of the **solid fixed-fraction amplitude** branch, which really supplies a fixed-rank GAP of the right volume. It does not supply such a GAP on an arbitrary subpower-loss band.

Use a fixed integral cubic \(f\), \(|x|\le M\), and a genuine integer GAP of rank \(r\), with integer coefficient box \(0\le a_i<H_i\), volume \(W=\prod_i H_i\), and arbitrary translate and strides. Let \(n_*\) actual roots have their scores in the GAP. We may select one actual root per distinct score (losing at most a factor three) and one fixed coefficient vector \(a(x)\) per such score. Write \(L=M^{o(1)}\). All results below are for fixed \(r\). One may suppose \(W\) is polynomially bounded in \(M\), since otherwise \(n_*\le 2M+1\) makes the estimates trivial. Small dilation banks with \(J\le(\log M)^C\) can likewise be priced by the trivial \(n_*\ll_r W\) when \(J\) is selected as a fixed positive power of \(W\). In the nontrivial regime the prime number theorem gives \(\gg J/\log J\) primes in \([J,2J]\); the finitely many bad fixed cubic coefficient primes can be omitted.

## 1. Saturation and the exact nonproper coefficient graph

For each prime \(p\) and each actual score residue \(f(x)\bmod p\), there are at most three actual raw inverse classes \(x\bmod p\). Retain a heaviest one, across the actual roots; this retains at least a third for each \(p\), regardless of score and witness distribution. On each direction take a short coefficient interval of length
\[
             Z_i=\max(1,\lfloor H_i/(2J)\rfloor).
\]
The left vertices are the **coefficient vectors** \(\mathbf z\) of this short box. The right vertices are \((p,\mathbf a(x)+p\mathbf z)\), with the full expanded coefficient vector, not its scalar GAP image. An edge means one genuine retained root \(x\). Each right coordinate lies in a doubled box, so there are \(O_r(WJ)\) right vertices. The graph is simple because the score roots and their fixed witnesses are distinct.

If two distinct left vectors \(\mathbf z,\mathbf z'\) have a common right vertex, then
\[
        f(x)-f(y)=ps,\qquad s=\mathbf w\cdot(\mathbf z'-\mathbf z).
\]
If \(s=0\), the two scores, hence chosen roots and chosen witness vectors, would be identical and \(\mathbf z=\mathbf z'\). In particular repeated scalar images of the short vectors cause no new edge. Moreover \(f(x)\equiv f(y)\pmod p\) and the same retained inverse class forces \(p\mid j=x-y\). Since \(d=f(x)-f(y)=jQ(x,y)\), the nonzero actual normalized difference \(Q(x,y)\) divides \(s\). Each divisor gives only \(L\) actual \((x,y)\), by the positive definite Eisenstein norm after the fixed affine cube-depression map if needed. The actual \(p=d/s\) is then specified. Thus the left codegree, **over the whole prime bank**, is \(L\).

Let \(Z=\prod_i Z_i\). The number of true edges is \(\gg_L n_* ZJ\). Cauchy on the \(O_r(WJ)\) right vertices and this codegree estimate give \(n_*\ll_{L,r}\max(W/Z,\sqrt{W/J})\). The true short-axis profile gives \(W/Z\ll_r\prod_i\min(H_i,O(J))\). In particular \(J=W^{1/(2r+1)}\) yields
\[
                            n_*\ll_{r,f} L\,W^{r/(2r+1)}.           \tag{1}
\]
This requires no properization theorem or assumption on the scalar images of the short directions, and it even handles a completely redundant stride. An alternative proof using only actual pairs gives the same profile: for each \(p\), split witness vectors modulo \(p\) and refine by at most three raw inverse classes, giving \(\gg n_*^2/\prod_i\min(H_i,2J)-n_*\) ordered distinct pairs. The quotient scalar \(s\ne0\) lies in a common difference-box image of size \(O_r(W/\prod_i\min(H_i,2J))\); each \(s\) costs \(L\) ordered primitive-free true pairs over the whole bank by the same Eisenstein argument. Balance as above. Merely using a scalar left vertex for an arbitrary nonproper presentation would not justify its short direction count.

## 2. Independent checks of the unmasked incidence estimates

If the raw inverse mark is **not** pruned, the same p-dilation codegree is \(\ll L\sqrt J\). For \(p\mid j\) use the above norm receiver. If \(p\nmid j\), then \(j\mid s\); for each divisor \(j\), the genuine quadratic \(Q(x,x-j)\) lies in the arithmetic progression \((s/j)[J,2J]\). The square-root estimate follows either from [Bourgain–Demeter, Theorem 0.1](https://arxiv.org/pdf/1811.11919) or by subtracting its first actual hit and factoring the quadratic difference. Allocation of the AP stride to the two true integral affine factors forces one quotient \(O(\sqrt J)\), and the zero difference has bounded multiplicity. This proves the fully unmasked codegree bound, which with the same single-prime shrink gives \(L W^{2r/(4r+1)}\); it is not needed for the stronger saturated estimate.

The square-prime \(p^2\) graph also gives \(L W^{2r/(4r+1)}\) with its deeper shrink and \(L\) codegree after a small nonpure guard. Work in the depressed cubic (the integral affine change preserves the GAP box volume). If \(d=p^2s\):
* \(p^2\mid j\) again fixes \(Q\) to one of the divisors of \(s\).
* \(v_p(j)=1\), so \(j=pa,\ Q=pb,\ ab=s\), and the integral identity gives \((a^2p-2b)^2+3a^2 X^2=4b^2-4\kappa a^2\) for \(X=x+y\). The fixed norm yields \(L\) physical pairs and prime names.
* \(p\nmid j\) leaves \(j\mid s\), and \(3X^2-4(s/j)p^2=-j^2-4\kappa\). Unless the right hand side is zero, a fixed quadratic norm (Pell or split divisors) gives \(L\) pairs uniformly in polynomial height. In the exceptional case \(j^2+4\kappa=0\), \(p>3\) must divide \(X=2x-j\). For the finitely many fixed exceptional \(j\), omit their finitely many \(x\)'s with \(2x=j\), then omit prime marks dividing \(2x-j\). Each remaining actual \(x\) loses only \(L\) marks. This gate is vacuous for pure cubes and is exercised on actual \(\kappa=-1\) data.

For the earlier pure \(p^3\) proof, [Heath-Brown, Theorem 1.3](https://arxiv.org/pdf/2601.07817) literally applies to the signed primitive triple in \(x^3-y^3=s p^3\) for every fixed nonzero scalar \(s\), uniformly in all nonzero diagonal coefficients. No pairwise-coprimality premise is present. Omit \(p\mid x\) (and optionally \(x=0\)) to ensure \(\gcd(x,y,p)=1\). The larger direction shrink gives \(L W^{3r/(6r+1)}\); the other proofs above are elementary and stronger for the present target.

## 3. Correct splice and its rank limits

The [solid high-band theorem](https://github.com/Su-long-ai/math/blob/9978a00a8ae9dda37ab03db5560d563fd417b8f3/checkpoints/original-solid-high-band-constant-rank-and-true-anchors.md), for fixed amplitude \(V\ge c n\) and fixed relative mass \(\mu n^8\ge c'T\), supplies a translated/reflected true root block of \(\gg_{c,c'} n\) scores inside a GAP of fixed rank \(r=r(c,c')\), genuine volume \(O_{c,c'}(\mu^{-1})\). Applying (1), for polynomial physical height,
\[
                          T\ll_{c,c',f,\varepsilon}
                                   M^\varepsilon n^{6-1/r}.
\]
Equivalently it excludes genuine scalar excess \(n^{5+\delta}\) in that fixed-constant branch when \(\delta>1-1/r\) with margin. Using the actual axis profile may be better: when \(W=n^{3-\delta+o(1)}\), take \(J=n^{1-\delta+\epsilon}\); then occupancy \(\gg n\) forces \(\prod_i\min(H_i,O(J))\ge n^{1-o(1)}\). None of these proves that the subpower-loss 18-root compact model itself has a fixed rank, or yields a rank-uniform power saving when the number of actual long directions grows.

## Official real regression

The [GitHub Actions run 48558018831](https://github.com/Su-long-ai/math/actions/runs/48558018831), job 149192425005 at [60215a90](https://github.com/Su-long-ai/math/commit/60215a9050344419d8f5f74b1d2f52995de2dc1b), ran the actual cubic coefficient graphs. The pure cubic-prime audit passed ranks 1–5, 54,530 true edges, 3,825 actual same-prime collisions, and 34,685 dual fibre checks. The elementary unpruned single/square dilation passed 24 pure/nonpure shapes, 215,000 physical edges, all \(p\)-adic codegree arms and the actual nonpure degeneracy cut. The saturated graph passed 28 proper/nonproper shape panels, 347,880 true edges, 84,979 live codegrees and 7,120 distinct zero-image directions that correctly produced no common right vertex. These checks validate the exact physical graph and pruning, not the asymptotic divisor or rank bound.
