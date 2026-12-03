# Target-only moment tags give a true modulated primitive action on the old transverse operator

**Proved:** one may tag only the *targets'* first and second moments, without matching the source moment residues, without recomputing old weights, and without changing the original physical ordering. This gives genuine primitive additive/order-11 multiplicative action and trace lower bounds on the **same** original rational voltages and quotients. The unsigned scalar eighth and the matching arithmetic upper remain open.

## 1. Remove real mixed degeneracies before any small product is selected

Fix one old native \(p,q\) pair on the regular two-color root/score-injective support. All records are the true ordered quartets \((x,u;y,v)\) of the original walk, at nonzero exact \(t=P(x)+P(u)-P(y)-P(v)\), with \(p\mid t\). The cross score \(h\) is nonzero, with \(q\mid h,\ p\nmid h,\ q\nmid t\). Keep the actual original weight \(b_r\) and the actual old \((t,J\bmod q)\) blocks. Denote a source's gaps \(j_0=x-y,\ k_0=u-v,\ \ell_0=u-y,\ \ell'_0=x-v\), and its first score \(G_0=P(x)-P(y)\).

Remove cases in which the **actual integer** target moment \(L=(A+W)-(V+B)\) equals one of \(j_0,k_0,\ell_0,\ell'_0\). Each equation involves all four target roots and two old source roots, one plus and one minus. Choose five of these six true roots, solve the sixth from the nontrivial linear condition, and use the original exact equality to determine the remaining source chord's binary score. That score is nonzero on the physical private monotone support; the binary cubic divisor bound leaves subpower choices. Thus these are \(n^{5+o(1)}\) cases globally even with the two original prime attachments to the nonzero true \(t,h\). This argument does not replace a modular linear equality by an exact one without justification. The remaining differences \(L-j_0,L-k_0,L-\ell_0,L-\ell'_0\) are now nonzero integers, to be treated as individual bad-prime menus.

Also \(2G_0-t\ne0\) as an integer, indeed at the old native \(p>2\) its residue is \(2G_0\ne0\) by score injectivity. On the target remove exact \(L K(K-L^4/16)=0\), with \(K\) its actual resultant. These are bounded nonzero polynomial tests on a single real target quartet, giving \(O(n^3)\) targets and at most \(n^{2+o(1)}\) actual source partners each (pick an outer pair and then use the exact binary sum for the inner pair). The two old primes are already attachments to real nonzero scores. All target ratios below are now defined over \(\mathbf Q\).

The literal raw chart flags must be nonzero as rational data. If the chosen old order is already live at either original prime, this follows. More generally the finitely many **old-prime** chart failures in any fixed order can all be priced without assigning independent chart weights. At \(p\) fix the genuine source, its \(p\mid t\), and the first target endpoint. The corresponding opposite endpoint is at most two actual choices if the gap or score difference, or either secant bracket, fails: score/root injectivity handles the linear or score equations, while the two bracket polynomials in that opposite endpoint have leading coefficient \(a j_0^2\) or \(a(A-x)\), units by the clean support. The other target chord has its exact score fixed by \(t\), giving divisor-many possibilities. This is fifth scale with \(p\) attached to the source and \(q\) to the true \(h\). For a bad chart at \(q\), first use the exact [reciprocal physical transposition](support-c08-cross-partition-phase-transport.md): the regrouped records have exact carry \(h\), their actual \(q\) now attaches to the regrouped source, \(p\) attaches from the original \(t\). The flagged factors interchange by the literal secant/gauge identities, with all root/score units available. The same count applies. The argument also holds in an arbitrary prechosen original order, so no later edge-dependent re-pairing is necessary.

Choose \(m=\lfloor\sqrt{\log n}\rfloor\) and a product \(R\) of \(m\) different primes from \([B,2B]\) all \(1\bmod11\), where \(B=n^{\theta/m}\) and \(\theta>0\) can be as small a fixed power as required. Thus \(R=n^{\theta+o(1)}\). For each remaining original **actual pair**, the new bad primes are factors of finitely many polynomial-height nonzero integers: the above true source/target tests, the mixed linear differences, \(2G_0-t\), and the cleared integer factors of its existing live literal phase. There are \(O(\log M/\log B)\) such primes in the bank. The ratio among random \(m\)-subsets tends to zero since the bank has \(\gg B/\log B\) candidates. Average on the **whole original positive paired mass** and fix a typical product retaining \(1-o(1)\) of that mass. These are legitimate pairwise deletions: we do not form new pairs by re-squaring a vertex set afterwards. In particular the absence of a new source moment match eliminates the earlier concern that bad-pair loss is larger than a \(1/R^2\) co-binning lower.

## 2. The rooted map on a different target moment curve

At one \(r\mid R\), fix any source and any **target** moment tag \((L,U)\), with target exact \(t\) shared with that source. No hypothesis compares the source's signed first or second moment with this tag. On the target alone the signed third moment is fixed since the leading coefficient \(a\) of \(P\) is a unit. As in [the rooted elliptic slice](support-native-moment-elliptic-voltage.md), put \(d=L/2,\ z=U/(2L),\ X=j-d,\ Y=\ell-d\) for its actual gaps \(j=A-V,\ \ell=W-V\), and get the smooth curve
\[
 E:\ (X^2-d^2)(Y^2-d^2)=K.
\]
Its genuine target roots are reconstructed from
\[
 V=z-d+(X-d)(Y-d)/L,\quad A=V+X+d,\quad
 W=V+Y+d,\quad B=V+X+Y.
\]
Let \(G=P(A)-P(V)\) be their literal first score and \(k=d-X=W-B\). This time use the full original graph formula, not the same-source-moment simplification:
\[
 H=(G_0-G)\left[1+\frac{A-x}{j_0-j}+\frac{W-u}{k_0-k}\right].    \tag{1}
\]
The boundary points are rational because \(d=L/2\). The following calculations keep the original order.

- At \(Y=\infty,X=d\) the two first-port roots \(A,V\) are bounded and the second-port roots \(W,B\) have simple poles with equal leading coefficient. Here \(j\to L,\ k\to0,\ G\to g_+=t+3aK/L\). Because \(L\ne j_0\) and \(k_0\ne0\), the bracket in (1) has a simple pole of nonzero residue from the second-port term. Thus \(H\) has a simple pole unless \(G_0=g_+\).
- At \(Y=\infty,X=-d\) it is \(A,V\) that have simple poles with the same leading coefficient and \(W,B\) that are bounded. Here \(j\to0,\ k\to L,\ G\to g_-=-3aK/L\), and the first-port term gives the simple pole unless \(G_0=g_-\). Both score limits follow from the midpoint formula in (1) of the linked note (use \(j=L\) or \(j=0\)), the exact level, and \(12K=L^4+3U^2-4LV_{\rm signed}\). Their sum is \(t\), so at least one simple rational pole survives \(2G_0\ne t\).
- At \(X=\infty,Y=d\), the target limiting pattern is \((A,W;V,B)=(X+z,z+d;\ z-d,X+z)+O(X^{-1})\); at \(X=\infty,Y=-d\) it is \((z+d,-X+z;\ -X+z,z-d)+O(X^{-1})\), respectively. The bracket's leading constants cancel. Its coefficient of \(1/X\) is \(L-\ell_0\) in the first case and \(\ell'_0-L\) in the second, by expanding both gap denominators. The old \(G_0-G\) has leading \(-aX^3\) in both cases, so both rational poles have order two by the pretrimmed inequalities.
- In the affine chart the only possible poles are \(j=j_0\) or \(k=k_0\). Each prescribes one \(X\)-value and has total pole degree at most two, because the \(X\)-projection of \(E\) has degree two. If their values coincide the sum does not increase the bound.

Therefore the rooted ordinary \(H\) has degree at most ten, with a rational simple pole and a different rational pole. It is separable and tame for \(r>11\). The ordered off-diagonal pair of the two poles is a smooth rational point of the fibre product even if the second pole is ramified: one map is étale there. Thus the unique geometric irreducible component through the pair is defined over \(\mathbf F_r\). Its normalization dominates the target, has degree at most \(10\cdot9\), and has bounded genus uniformly, since the branch set of the original genus-one cover is bounded by Riemann–Hurwitz and the cover is tame. Its finite unbranched part supplies \(r+O(\sqrt r)\) ordered pairs of different residue points with the same rooted \(H\). With fibre size at most ten and \(r+O(\sqrt r)\) affine points, this gives
\[
 |\{H\ \text{attained}\}|\le 9r/10+O(\sqrt r).
\]
No classification or full geometric irreducibility of the entire off-diagonal fibre product is needed. Removing the non-live residue points or retaining only actual integer partners can only shrink the support. The original directed \(Q\) is still the one from the same two physical ports of (1); its living values exist on all retained actual edges by the preceding true pairwise r-screen.

## 3. One diagonally modulated deterministic input, not a new old-prime label

Since every \(H\)-fibre has at most ten points, the real rooted \((H,Q)\) row has at most ten occupied quotient classes at fixed \(H\) in \(\mathbf F_r^\times/(\mathbf F_r^\times)^{11}\). Center in those quotient classes first, retaining at least \(1-10/11\) of the squared norm; then center in the additive \(H\) direction, retaining at least \(1/10-O(r^{-1/2})\) again. For **every complex table** on the genuine rooted row support, the double projection has minimum squared singular value bounded below by a constant. Tensoring across all primes of the fixed \(R\) and using the \(O(r)\)-point rooted support, as in [the primitive many-place proof](support-native-primitive-many-place-voltage-and-quotient-action.md), gives for each separate actual target tag \(\lambda=(L,U)\bmod R\) the lower
\[
 \frac1{R\,11^m}\sum_{(\xi,R)=1}\sum_{\chi\text{ local order }11}
 \left|\sum_{s:\lambda(s)=\lambda}
     b_s 1_{\text{old/live}}(i,s)e_R(\xi H_{is})\chi(Q_{is})\right|^2
     \ \ge\ R^{-1}n^{-o(1)}L_{i,\lambda}^2,
 \qquad L_{i,\lambda}=\sum_{s:\lambda(s)=\lambda}b_s1_{\text{old/live}}(i,s).
\]
No source residue tag is imposed. CRT identifies the frequencies on the same genuine rational phases, primitive additive and primitive multiplicative of exactly order 11. Let \(M_{\xi,\chi}\) be the corresponding original square-root weighted matrix, \(M_{is}=\sqrt{b_i b_s}1_{\text{old/live}} e_R(\xi H_{is})\chi(Q_{is})\). Let \(W_S=\sum_i b_i\), \(W_T=\sum_s b_s\), and \(L_{\rm full}=\sum_i b_i\sum_\lambda L_{i,\lambda}\). Then
\[
 \mathbb E_{\xi,\chi}^{\rm prim}\ \mathbb E_{a,b\bmod R}
       \| M_{\xi,\chi}v_{a,b}\|^2
 \ \ge\ n^{-o(1)}\frac{L_{\rm full}^2}{R^3W_S},
 \qquad
 v_{a,b}(s)=\sqrt{b_s}\, e_R(a L_s+b U_s).                    \tag{2}
\]
Here \(\mathbb E^{\rm prim}\) uses the full normalization \(R11^m\) and only indicated frequencies; the moment frequency average is fully normalized by \(R^2\). That average is exactly orthogonality of *target columns*, i.e. the sum of the tag actions above. Cauchy over at most \(R^2\) tags and the source measure gives (2). One genuinely fixed \((a,b)\), independent of \(\xi,\chi\), attains the summed weighted lower (and the primitive \(\chi\) can be pigeonholed from only \(10^m\) possibilities if desired). The new input phase factors into the four true single-root phases \(e_R(\varepsilon_j(a x_j+b x_j^2))\), so it is a deterministic physical diagonal unitary, not an arbitrary copied vector or an extra pair-label projector at the original \(q\).

There is also a trace consequence using the orthonormal vectors \(u_\lambda=\sqrt b\,1_\lambda/\sqrt{W_\lambda}\), \(W_\lambda=\sum_{s:\lambda}b_s\). For each matrix,
\(\|M\|_{S_4}^4\ge\sum_\lambda\|M u_\lambda\|^4\). Apply Jensen to the normalized primitive sum, Cauchy on the rows separately per tag, and Hölder in the remaining tags. With \(L_\lambda=\sum_i b_iL_{i,\lambda}\),
\[
 \mathbb E_{\xi,\chi}^{\rm prim}\|M_{\xi,\chi}\|_{S_4}^4
 \ \ge\ n^{-o(1)}\frac{1}{R^2 W_S^2}
                 \sum_\lambda \frac{L_\lambda^4}{W_\lambda^2}
 \ \ge\ n^{-o(1)}\frac{L_{\rm full}^4}{R^4 W_S^2 W_T^2},     \tag{3}
\]
because \((\sum_\lambda W_\lambda^{2/3})^3\le R^2 W_T^2\). This avoids claiming a degree-eight relative map when the sources have different moment tags. On an old fixed exact \(t,J\bmod q\) block of size \(N\), physical shared-root conflicting records have degree at most subpower by the \(q\)-score mask and exact binary score bound. Therefore the signed fourth-trace expansion can discard all repeated roots at relative cost \(O(n^{o(1)}R^4/N)\) on dense such blocks, as in [the private-trace argument](support-native-primitive-relative-s4-private-rectangles.md). One may take \(\theta\) much smaller than the given excess \(\delta\) so this is a power saving on old heavy blocks.

[Executable check](../experiments/check_support_native_target_only_elliptic_voltage.js) tests 144 rooted finite curves with distinct source moments and 88,739 live comparisons; it also constructs a true integer fixed-\((p,q,t,J)\) fixture at \(p=101,q=107\), where at \(r=199\equiv1\bmod11\) the source reduces to \((3,5;10,38)\), while two real targets in one common moment tag reduce to \((1,2;4,7)\) and \((103,100;105,106)\). The true literal old-order \(H_r\) values are 158 and 32. The actual ordered roots, primitive cubic and exact carries are printed; this is not a test with synthetic free residue targets in place of actual lifts.

**Boundary:** there is no claim that the original pair carries a divisor mark for this \(R\): *the targets* are tagged and the sources are not co-binned into those tags. A typical product is available for each old positive marked family, but summing such tests across products cannot be deduplicated as if \(R\mid K_x-K_y\) were imposed. The missing upper must act on this same matrix with its original weights and the genuine \(R\)-phase (and may use the deterministic input (2)); an independent \(p\)- or \(q\)-phase average would be a different operator.
