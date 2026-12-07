# A real six-step Ceva count and a new source-dependent integer price

**Main theorem OPEN.** This result is about the exact rational canonical curl on the *original unmarked integer population*. It is not a transfer from four separate native characters. At any fixed true source let a short list of allowable six-edge curls be chosen specifically for that source, with no comparison of names at different sources. If every marked six-walk starting there uses the list, a fixed fraction of the excess is impossible even for lists of size almost \(n^{2+2\delta}\).

Write \(E=(x,y;X,Y)\), \(F=(u,v;U,V)\) at the same exact nonzero old \(C\), and \((j,r)=(x-y,X-Y)\), \((k,s)=(u-v,U-V)\). Use \(P(E,F)=jk-rs\ne0\) over the **integers**, and on the ordinary chart \(r k\ne0\). True radial source ratio \(z=j/r\) and true reciprocal target ratio \(t=s/k\) each have multiplicity \(\le L=M^{o(1)}\) within the true level. Indeed for a reduced primitive gap vector and fixed \(C\), the common gap multiplier divides \(C\); each true gap vector then has divisor-many integer midpoint pairs on the [actual nonzero centre norm](https://github.com/Su-long-ai/math/blob/1ccf0ef741c91410322bc4cce4344ce2e3e6aaec/notes/support-crossed-hks-separated-power-classes.md). The exceptional zero norm is paid globally with its genuine original square weights, \(Ln^4\), before any marked test. The zero chord/zero-level and nonunit charts are not manufactured by changing a modulus.

Let \(m_C=\sum_E w_E\le Ln^2\), \(0\le w_E\le1\), \(\sum_C m_C\le n^4\), \(T=\sum_Cm_C^2\). On a closed six-walk \(E_i,F_i\), \(i\bmod3\), write the signed rational
\[
                 \Gamma=\prod_{i=1}^3\frac{P(E_i,F_i)}{P(E_{i+1},F_i)}
                     =\prod_{i=1}^3\frac{z_i-t_i}{z_{i+1}-t_i}.
\]
The unary factors of the actual nonzero canonical integer \(\mathcal A=C(j-r)ks(k-s)P\) cancel from this alternating product. All six edges are required to be on the actual domain. Repeated vertices and walks are included unless explicitly discarded; the resulting upper therefore does not rely on the existence of all-distinct cycles.

## Equality is collinearity of three actual paired points

Form the three plane points
\[
 (z_1+t_2,z_1t_2),\quad (z_2+t_3,z_2t_3),\quad (z_3+t_1,z_3t_1).
\]
Their affine determinant, up to overall sign, is exactly
\(\prod_i(z_i-t_i)-\prod_i(z_{i+1}-t_i)\), by expansion. Thus \(\Gamma=1\) entails collinearity, with no nondegeneracy caveat for the upper. This is the classical involution/Ceva six-label identity; a [related finite-field construction](https://github.com/Su-long-ai/math/blob/41b2ba2238a7311b0d5c26bff2791a4181a24125/notes/c4-l2-pgl2-ceva-involution-spectrum.md) concerned residue labels and an unproved weighted transfer. Here the points are made from real rational slopes of the true integer rows and their multiplicities were already paid.

On two unweighted rosters of total size \(S\), the possible plane points number \(N\le S^2\). Each has at most two ordered slope-pair preimages, by the quadratic with prescribed sum and product, and each ordered slope pair costs \(L^2\) actual row pairs. Each line \(\alpha X+\beta Y+\gamma=0\) contains \(O(S)\) distinct points: it gives \((\alpha+\beta z)t=-\alpha z-\gamma\), which determines \(t\) except at at most one \(z\); the exceptional vertical constituent gives at most \(S\) more. The case \(\beta=0\) is immediate. In particular split lines such as \((z-z_0)(t-z_0)=0\) are not omitted. By the [real planar Szemerédi–Trotter incidence theorem (Theorem 1.1)](https://www.math.tau.ac.il/~michas/pst5.pdf), there are \(O(N^2/d^3+N/d)\) lines with at least \(d\) distinct points. Summing their ordered triples by dyadic \(d\le O(S)\) costs \(O((N^2+NS^2)\log(2S))\); triples with repeated *points* cost \(O(N^2)\). Restore slope and row multiplicities. Therefore all \(\Gamma=1\) six-walks cost \(LS^4\). In particular the two shores are not charged for independent ambient slope sets of size \(M^2\).

For the actual fractional row weights, Bernoulli-sample each true row on each shore with its own probability \(w_E\) (independently on the two copies). Repeated vertices on one shore give a probability at least the product over their occurrences. The unweighted count and \(\mathbb E S^4\ll m_C^4\) for \(m_C\ge1\) imply the genuine weighted diagonal count \(\le Lm_C^4\); use the trivial \(m_C^6\) for \(m_C<1\). Coupled real edge masks in \([0,1]\) only lower this positive count.

## The six-walk offset may be named afresh for each starting source

For a fixed real marked graph at \(C\), define \(K_\chi(E,F)=\sqrt{w_Ew_F}\,a(E,F)\chi(P(E,F))\) with nonnegative edge densities \(0\le a\le1\), and entry zero for all forbidden edges. Use the character group of the finitely generated subgroup of **signed** \(\mathbb Q^\times\) containing every edge value, including its sign character where necessary. On the probability Haar dual,
\[
              H_E(\chi)=[(K_\chi K_\chi^*)^3]_{E,E}\ \ge0.
\]
Its Fourier coefficient at \(\lambda\), up to inversion by convention, counts actual weighted six-walks with first source \(E\) and \(\Gamma=\lambda\), including weights at the starting source. Denote this nonnegative count by \(N_E(\lambda)\). Consequently
\[
                            N_E(\lambda)\le N_E(1)
\]
for **every** exact signed rational \(\lambda\), at **this same original source**. The proof uses a positive-semidefinite matrix with positive physical coefficients in its path expansion. It does not claim the result at a previously specified source triple, nor for an arbitrary signed mask's path counts.

Suppose all marked six-walks starting at each actual \(E\) have \(\Gamma\) in a list of at most \(J\) signed rationals selected from \(E\) (and its true \(C\)), but not afresh from the subsequent five vertices. The full positive sixth trace is then \(\le J\sum_E N_E(1)\le LJm_C^4\) at levels \(m_C\ge1\). Conversely, for total marked edge weight \(W_C=\sum w_E w_F a(E,F)\), the vectors \((\sqrt{w_E})\), \((\sqrt{w_F})\) show \(\|K_1\|_{\rm op}\ge W_C/m_C\). Thus \(W_C^6/m_C^6\le\operatorname{tr}(K_1K_1^*)^3\). Returning to all genuine levels:
\[
             W\ \ll\ L n^4+L J^{1/6}\sum_C m_C^{5/3}
                   \ \le\ L n^4+L J^{1/6} n^{4/3}T^{2/3}.                \tag{1}
\]
Hölder used \(\sum m_C\le n^4\); levels \(m_C<1\) cost at most \(n^4\). Under \(T\ge n^{5+\delta}\), \(J\le n^{2+2\delta-\epsilon}\) cannot cover a fixed fraction of physical excess this way. This is a positive unrestricted-height **receiver** for a source-specific six-walk property. We have not shown that the arbitrary large graph has such short lists.

## Operator consequence in the global integer character model

For Haar characters of the actual signed rational integers, the same equality count, nonnegative Schatten moment, and arbitrary fixed bounded edge phases (estimated absolutely after opening the six-walk) give
\[
  \left\|\sum_C \sup_{\substack{|g_E|\le1\\ |h_F|\le1}}
     \Big|\sum_{E,F\ {\rm at}\ C} w_Ew_F a(E,F)b(E,F)g_Eh_F\chi(P(E,F))\Big|
  \right\|_{L^6(d\chi)}\ \ll\ L n^4+L n^{4/3} T^{2/3}.
\]
Here \(b(E,F)\) is fixed before this draw. Source and target factors may adapt to \(\chi\). Unary factors in \(\mathcal A\) are absorbed by those same allowed gauges on its nonzero chart. For multiplicative characters of **positive** rationals applied to \(|P|\), a surviving walk has \(\Gamma=\pm1\), costing at most twice the prior unshifted bound. This improves the previous uniform higher-order envelope \(L n T^{3/4}\) at order six. On one sufficiently deep **common** prime fixed across the block, full character Haar also lifts to the exact equality by product height. Wild-only restrictions have additional Teichmüller offsets; for fixed \(k\), at \(p^d>2H_0^{6k}\), \(H_0\) bounding \(|P|\), the possible signed rational three-product ratios reducing to Teichmüller have cardinal \(\le Lp^{1/k}\) by the [bounded-height rational product lemma](https://github.com/Su-long-ai/math/blob/67a594626501deea3aae5c4d46938fb9c605f93d/checkpoints/original-superlinear-primitive-and-same-tame-wild-persistence.md). Each offset is paid by the pinned positivity above on the absolute real edge mask; take a sixth root of this extra factor. This is **not** an estimate for an arbitrary predetermined native character, a randomly renamed prime at each edge, or a sign claim on a different support.

[Exact diagnostic](https://github.com/Su-long-ai/math/blob/e2adbe0b21d5af164686db4026e857cb4330afff/experiments/check_global_native_ceva_sixwalk.js) checks 262,144 actual six-walks at \(C=220\), including 360 exact ratio-one walks with distinct directions on each shore, and compares every attained rational offset against the correct pinned diagonal with nonuniform original weights and a coupled true-edge mask (121,352 walks). The determinant and all eight pinned-source tests pass.

The sign/RMS calibration on distinct native primes and this **positive, common-integer** curl price have different hypotheses. A mechanism pricing the actual global population rather than a marked subgraph with short anchored curl lists is still missing.
