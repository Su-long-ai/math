# Genuine two-axis switch: the \(q\)-profile square budget and curved direction pruning

This note concerns the original eight-root corpus on [the true transposed lists](support-native-common-shift-complete-private-score-graph.md). It uses **two genuine colours** at root scale:
\[
 p\mid \tau=T(U_0)-T(U_1)=T(V_0)-T(V_1)\ne0,\qquad
 q\mid h=T(U_i)-T(V_i)\ne0,
\]
with \(p\nmid h,\ q\nmid\tau\) on the retained lower corpus. The latter unit cuts can be dropped in upper bounds when explicitly stated. The two primes are typically good, \(p,q\asymp n\); \(M=n^{O(1)}\) except in the optional CRT pointwise estimate. Cross orders of the original physical pairs may be treated separately; no original row denominator or marked vertex is replaced.

Write \(g=(p,q,h,C,D)\), where \(C\ne D\) are the two native \(p\)-score planes and \(e=(U,V)\) is an actual vertex with exact \(h\) and the stated modular planes. Let \(f_g(\omega)\) be the raw count of these actual vertices with four physical root residues \(\omega\in\mathbb F_q^4\), \(m_g=\|f_g\|_1\), and \(K_g=\|f_g\|_2^2\). Assume the available \(q\)-good root and score second moments, in particular \(\sum_v A_q(v)^2\ll n^{1+o(1)}\) and \(\max_C d_{q,C}\ll n^{1+o(1)}\), where \(A_q\) denotes actual root occupancy and \(d_{q,C}\) actual ordered binary score occupancy. Distinctness of the two true \(q\)-native sets of root and centered score residues up to sign is imposed after the symmetric fifth-scale relation trim. This trim can be applied at \(q\) by transposing the source: \(q\) divides the literal \(h\), and each remaining \(p\) is one of bounded genuine divisors of the nonzero \(\tau\). In particular we do not claim \(q\) divides any freely attached split product. An individual tuple with a fixed nonzero scalar attaches to only boundedly many primes from a root-scale bank by the divisor bound.

## 1. A global \(q\)-profile square budget before direction selection

For each fixed \(q\),
\[
 \sum_{p,h,C,D} K_g\ll n^{4+o(1)},\qquad
 \sum_g K_g\ll n^{5+o(1)}.
\]
In the expansion of \(K_g\), fix two true vertices with the same literal \(h\) and exactly the same four \(q\)-root residues. If their switching difference \(\tau\ne0\), each permitted native \(p\) divides that exact \(\tau\), so this part is
\[
 \ll \sum_{\omega}\bigl(\prod_{j=1}^4 A_q(\omega_j)\bigr)^2
 =(\sum_v A_q(v)^2)^4 .
\]
If \(\tau=0\), both exact pair scores for the second vertex are given by the first. The exact binary sum divisor bound supplies \(M^{o(1)}\) second vertices. There are at most \(O(n)\) \(p\)'s, and the number of first vertices with \(q\mid h\) is at most \(\sum_C d_{q,C}^2\ll n^{3+o(1)}\). This pays the exact diagonal as well. These \(K_g\) proxy counts can include pairs with \(q\mid\tau\), even though the original lower corpus explicitly excludes them. This is a positive upper and not an assertion that that unit cut is an identity before choosing the two vertices.

Let \(S=\sum_g m_g^2\) for the resulting genuine double-label supplier; deleted diagonal/forbidden sectors have only fifth-scale raw count. The estimates below apply whenever that actual supplier is super-fifth. Multiplicity is bounded by the true attachments on the off-diagonal, not by treating \(p,q\) as arbitrary independent modular outputs.

## 2. All contained \(q\)-lines pay fifth scale

Let \(H_q(\omega)=T(U)-T(V)\bmod q\). Every profile of a true vertex has \(H_q=0\). A line between two distinct profiles is called *contained* only if \(H_q\) vanishes identically as a polynomial on the line. Handle this case separately; one cannot just say every line meets a cubic in at most three points.

### Nonpure fixed cubic

Use the centered variables and normalize the score polynomial to \(X^3+\ell X+d'\) with \(\ell\ne0\bmod q\); omit the finitely many bad characteristics. The complete contained-line identity, including the constant term because \(q\mid h\), says that the two true same-sign trajectories \(U_0+r(U_1-U_0)\) and \(V_0+r(V_1-V_0)\) have the **same full binary score polynomial** in \(r\) over \(\mathbb F_q\).

Represent an inner trajectory by two affine linear forms \(A,B\), and let \(R=P(A)+P(B)\). Nonconstant \(R\) has an absolute bounded number of such ordered affine decompositions. Indeed with \(S=A+B\) and \(E=A-B\),
\[
 3S E^2=4(R-2d')-S^3-4\ell S .
\]
If \(S=\lambda(r-r_0)\), the root \(r_0\) must be one of at most three roots of \(R-2d'\). In \(v=r-r_0\) write \(R-2d'=v(R_0+R_1v+R_2v^2)\). The discriminant necessary for the affine square is
\[
 16R_1^2-4(4R_0-4\ell\lambda)(4R_2-\lambda^3)=0.
\]
It has a nonzero fourth degree leading term as \(\ell\ne0\). Each \(\lambda\ne0\) gives at most two signs of the affine square root. If \(S\) is constant and nonzero, only quadratic nonconstant \(R\) can occur; the discriminatory leading coefficient of that quadratic is nonzero, and the square condition is instead a nonzero cubic in \(S\), again bounded. \(S\equiv0\) forces constant score. The \(R\)-constant case in an actual clean trajectory is impossible: its direction is nonzero (the corresponding true roots have distinct residues), and a constant binary score on a nonconstant affine line forces centered \(B=-A\) for a nonpure cubic, as follows by successively comparing cubic, quadratic and linear coefficients. This would make its two centered score residues oppose each other. Thus the identity on true profiles is a bipartite graph of bounded degree **both ways**.

Fix a good \(q\). On the outer profile put weight spanning the four chosen outer roots, \(u(\omega)=\prod_{\text{four}}A_q(\omega_j)\). On a predicted inner profile put weight for just one actual same-sign transition, say \(w(\nu)=A_q(y_0)A_q(y_1)\). Once those six actual roots are chosen, the opposite inner transition has exact score difference \(\tau-[P(y_0)-P(y_1)]\); at nonzero difference it costs a binary divisor fibre. The zero case repeats a physical endpoint and is already excluded. The true \(p\) is selected after the two outer pairs by their actual nonzero \(\tau\), at bounded cost. Cauchy on the bounded-degree residue graph proves that the cost at this \(q\), before subpower constants, is at most
\[
 \left(\sum_{\mathcal G}u(\omega)^2\right)^{1/2}
 \left(\sum_{\mathcal G}w(\nu)^2\right)^{1/2}
 \ll \big((\sum A_q^2)^4\,q^2(\sum A_q^2)^2\big)^{1/2}
 \ll n^{4+o(1)}.
\]
The \(q^2\) comes from the two inner residue coordinates not used in \(w\). Summing the \(q\)-bank gives \(n^{5+o(1)}\), with no cold-bucket maximum hypothesis. This bound applies to all contained lines, not merely to any chosen menu.

### Pure cubic after depression

Here \(H_q=0\) is the homogeneous four-cube cone. A contained affine line either is radial in centered coordinates or projects to a line on the diagonal projective cubic surface. Each such projective line has two pairs of proportional coordinate forms: four cubes of distinct projective binary linear forms are linearly independent, so cancellation with at least two directions requires two proportional pairs. This would imply a signed centered score collision in the original profile, already removed at \(q\). Thus actual surviving contained patterns are radial: all four centered coordinates of the target are \(\lambda\) times those of the anchor modulo \(q\). Zero centered coordinates may be excluded by a fixed bounded-fibre test at this prime; alternatively use an available nonzero coordinate where a scale is pinned.

If one shore has nonzero **integer** determinant of the two centered pair vectors, choose that shore's four actual roots. It fixes \(p\) by \(\tau\), and \(q\) by the nonzero determinant of polynomial height, at bounded cost. Its \(\lambda\) is fixed mod \(q\). The other shore's first actual same-sign transition compatible with this scale costs at most \(\sum_r A_q(r)A_q(\lambda r)\ll n^{1+o(1)}\) by the original good-prime second moment. The last transition has a prescribed nonzero exact difference, at divisor cost. Thus this whole case costs \(n^{5+o(1)}\) across both labels.

Otherwise both shores have exact (centered rational) scale ratios \(\rho_U,\rho_V\). If they are equal, the same nonzero exact \(h\) implies \(\rho_U^3h=h\), hence \(\rho_U=1\) and identical records. If the ratios differ, select one actual anchor/target root pair from each shore (\(n^4\) choices). Their cross determinant is nonzero and fixes \(q\) up to bounded divisor choices. Choose the remaining anchor root in the \(U\) shore (\(n\) choices); its mate in the other vertex is determined by the true exact scale. The nonzero actual \(\tau\) now fixes \(p\) up to its bounded genuine divisors. The depressed score of \(V_0\) is fixed by \(\tau=(1-\rho_V^3)T_{\mathrm{dep}}(V_0)\), since \(\tau\ne0\); one of its roots was already fixed, and the remaining single root has bounded fibre. Its other mate is again determined by its exact scale. This also costs \(n^{5+o(1)}\). This argument uses neither modular rays as true rational rays nor a new label.

## 3. Paid fixed projective directions and the optional rooted version

On the \(q\)-level \(H_q=0\), a line not contained has at most three points. With a prescribed menu of \(J\) projective directions at each complete cell \(g\), chosen independently of the two unknown vertices, the induced symmetric profile graph therefore has degree at most \(2J\). Schur on the actual counts and Section 1 give \(O(J n^{5+o(1)})\). This remains true for reciprocal rooted menus only if the (2J) outgoing and incoming degree bounds hold on the **projected profile graph**. For example one can prescribe the reciprocal menu as a function of a raw profile and the cell. Reciprocal degree on individual physical lifts does not suffice if different lifts of the same profile choose different menus. It is not true to replace incoming degree by an arbitrary one-sided rooted prediction as an operator inequality. Contained edges cost only the separate \(n^{5+o(1)}\) in Section 2.

An optional direct bound is available even for one-sided rooted menus. For each first actual \(e\), genuine \(p,q\), and one noncontained \(q\)-direction, the target profile has at most two allowed values. If all actual roots used are \(q\)-cold, with occupancy at most \(B_q\), choose the first root of its prescribed outer residue pair at cost \(B_q\). The \(p\)-plane \(C\) then fixes at most three possible \(p\)-residues of the other root; combine with its prescribed \(q\)-residue by CRT. At \(M\ll pq\asymp n^2\) there are \(O(1)\) physical lifts, and the other exact pair score follows by subtracting \(h\) and has divisor fibre. For each initial \(e\), \(q\) divides its literal \(h\) and has bounded choices, whereas an initially unchosen \(p\) ranges over \(O(n)\) possible primes. Thus this bound is \(O(J B_q n^{5+o(1)})\); the raw good-prime second moments alone permit \(B_q\le n^{1/2+o(1)}\). A \(q\)-cold refinement with threshold \(n^\kappa\) may be imposed **before** co-binning in the actual positive second-label supplier: a fixed true root is hot for only \(O(n^{1-\kappa})\) primes \(q\asymp n\), as each such prime is attached to \(n^\kappa-1\) actual nonzero physical differences from that root, and each difference has only bounded eligible prime factors. Thus the average over prospective \(q\) loses only \(o(1)\) of actual first-vertex mass under the original positive co-binning argument. This is not deletion from a previously constructed signed equality.

If the one-sided menu instead depends on the actual anchor, its exact \(h\) and genuine \(q\mid h\) but **not** on an as-yet-unchosen \(p\), it can be much larger. A fixed direction still provides at most two target \(q\)-profiles. Choose both target roots of one shore at cost \(B_q^2\), and then use the exact score of the other shore at divisor cost; the \(p\)-plane is not used for this operation. At this point the actual \(\tau\ne0\) fixes the available \(p\)'s. Thus the raw captured mass is \(O(J B_q^2 n^{4+o(1)})\), at arbitrary polynomial physical height. In particular, any \(O(q)\)-sized menu depending on a genuine anchor and \(q\) (even a planar curve or an arbitrary set of the same size), but not on the yet unknown \(p\), costs \(n^{5+2\kappa+o(1)}\) in the advertised \(q\)-cold refinement. Its scope is different from the cell-dependent nonplanar curve result below.

For a bounded-degree rooted curve independent of \(p\), the same fifth scale holds without coldness if every irreducible one-dimensional component of its **noncontained target profile locus** has one shore on which both physical coordinate functions are nonconstant. In fact the \(q\)-level cuts the affine translated cone over that curve in bounded-degree one-dimensional components outside lines of contained directions. On each such component, either of the nonconstant coordinate projections on the chosen shore has every finite fiber bounded by degree. Its two actual raw coordinate residue graph therefore has bounded degrees both ways; Cauchy costs at most \(O(\sum_r A_q(r)^2)\) true root pairs on that shore, with the other exact pair score again a divisor fibre. Components with a fixed physical residue on both shores are not claimed in this additional no-cold variant; the preceding cold variant does cover them.

## 4. A degree curve can be paid even when it has order \(q\) directions

First let a prescribed projective curve in \(\mathbb P^3(\mathbb F_q)\) be projectively equivalent to the twisted cubic, or any direction family in which up to four distinct direction vectors are linearly independent. On the \(q\)-level consider only noncontained edges of this curve. Distinct profiles \(x,y\) have at most an absolute number of common neighbors. Indeed \(y-x\) is then a two-term combination of curve directions. If the two directions differ, the independent-four property makes its two-term support and coefficients unique, and interchanging the two shores provides at most two neighbors. If they coincide, both edges lie on the single line through \(x,y\); its noncontained case provides at most a constant number of points. This explains why permitting contained lines without the separate cut would break the inference.

Normalize by the true \(m_g\) to a probability \(\mu_g=f_g/m_g\). For two independent profiles \(Y,Y'\), the conditional mass of their common neighbors is \(O(\|\mu_g\|_\infty)\) when distinct, and is at most one at equality. Cauchy in an independent reference profile implies that squared edge probability is \(\ll\|\mu_g\|_\infty+\|\mu_g\|_2^2\). Thus its raw mass is \(\ll m_g^{3/2}K_g^{1/4}\). Summing via Hölder,
\[
 \sum_g m_g^{3/2}K_g^{1/4}
 \le S^{3/4}\Big(\sum_gK_g\Big)^{1/4}
 \ll S^{3/4}n^{5/4+o(1)} .
\]
In a genuinely \(n^{5+\delta}\) corpus this is a power-small fraction, even for curves varying with \(g\). A union of \(J\) curves pays a factor \(J\).

### All fixed bounded-degree geometrically integral nonplanar curves

Here use the classical Segre-locus theorem outside the curve (see [Calabri–Ciliberto, Theorem 1](https://emis.dsd.sztaki.hu/journals/AG/1-1/1_097.pdf)) and the classical trisecant lemma on the curve (see [Lin–Swanepoel, §2](https://arxiv.org/pdf/1808.10847#page=6) for the inner-center formulation). Over characteristic zero, for a geometrically integral nonplanar curve \(X\subset\mathbb P^3\), there are only finitely many points \(d\) for which the set of distinct \(a,b\in X\setminus\{d\}\) with \(a,b,d\) collinear has positive dimension. Outside \(X\), these are the centers of nonbirational plane projection; on \(X\), the incidence of trisecant lines and their points on \(X\) has dimension at most one (the family of trisecants has dimension at most one and no line is a component), so positive-dimensional fibers can occur at only finitely many inner points.

For clarity the bounded-degree positive-characteristic passage is a **finite-type dimension transfer**, not the misuse of a characteristic-zero theorem in each individual finite field. A curve of degree at most \(D_0\) is cut out set-theoretically by degree-\(D_0\) forms in \(\mathbb P^3\): for any outside point, project to a plane from a center outside the cone over the curve with that outside point as vertex; the center's fiber through the point misses the curve, and pulling back the degree-at-most-\(D_0\) projected plane equation separates it. Multiply by a form not vanishing at the point if the degree is smaller. A basis of all such forms has length bounded solely in \(D_0\). Parameterize their coefficient lists over \(\mathbb Z\) and restrict to the constructible stratum with geometrically irreducible nonplanar one-dimensional support. In this finite-type family, use the incidence of \((X,d,a,b)\) above, and twice the constructibility of fiber dimension: first for the centers \(d\) with positive-dimensional incidence fiber, and then for the parameters \(X\) with a positive-dimensional center set. The latter constructible locus has image in only finitely many primes, since it misses characteristic zero. Stratification by fiber dimension and uniform boundedness of finite fibers of a finite-type quasi-finite morphism give both a bound \(O_{D_0}(1)\) on the finite exceptional center set and a bound \(O_{D_0}(1)\) on the finite secant fibers away from it. This also explains why the characteristic threshold and constants are uniform for independently prescribed curves over different primes, not only for one fixed integral curve.

Away from those exceptional center directions \(d=[y-x]\), distinct \(x,y\) therefore have bounded common-neighbor count in the noncontained edge graph by the same secant argument; if both directions coincide, use the noncontained cubic line again. On the exceptional differences, let \(B_g\) be the mass of ordered \(y,y'\) pairs with those directions. The fixed-direction budget and the all-contained budget give \(\sum_g B_g\ll_{D_0}n^{5+o(1)}\). The diagonal \(y=y'\) is paid by \(K_g\). Consequently Cauchy now bounds the raw curve mass by \(O_{D_0}(m_g^{3/2}K_g^{1/4}+m_g\sqrt{B_g+K_g})\). Summing gives
\[
 \ll_{D_0} S^{3/4} n^{5/4+o(1)}+ S^{1/2} n^{5/2+o(1)} .
\]
This pays any fixed subpower-sized menu of such curves, and with quantitative slack up to \(n^{\delta/4-\epsilon}\) if \(S\ge n^{5+\delta-o(1)}\). For reducible inputs the estimate may be applied componentwise only to the nonplanar geometrically integral components, or directly to any subset already covered by that type of menu; no planar component is paid by this argument.

**Remaining gap.** The exact shared \(h\) and the native private complete comparison graph have not been shown to force a short direction/curve menu, reciprocal rooted incidence, or another global saving. These are upper bounds for verified geometric sectors of the genuine two-label corpus. The arbitrary scalar theorem remains open.

[Exact small regression](../experiments/check_support_native_two_axis_direction_cut.js) verifies the binary affine identity and bounded nonpure decomposition counts, the pure radial characterization on sign-distinct sample anchors, two-term uniqueness for the twisted cubic including infinity, and the \(q\)-profile square obtained independently by true exact-score and native prime divisibility expansion. The finite checks themselves do not prove the general degree-curve statement.
