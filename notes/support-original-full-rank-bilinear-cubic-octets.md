# Absolute cubic octet bound under a full-rank crossed bilinear reading

**The unrestricted scalar eighth moment remains open.** This is an absolute upper for a fixed additional, genuinely nonseparable \(4+4\) reading of the eight original raw roots. It applies to arbitrary integer alphabets, including mixed signs around the cubic inflection. It does not supply that reading, make a phase congruence exact, or allow a different matrix for each physical level or earlier prefix.

Let \(f\) be a fixed integral cubic, \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(L=M^{o(1)}\). For any fixed invertible real \(4\times4\) matrix \(B\), vectors \(a,b\in\mathbb R^4\), and real scalar \(c\), the number of original ordered octets \((u,v)\in A^4\times A^4\) satisfying
\[
 \sum_i f(u_i)=\sum_i f(v_i),\qquad
 u^\mathsf{T} Bv+a\cdot u+b\cdot v=c
\]
is at most
\[
                               L n^5.                         \tag{1}
\]
The implied constants are uniform in all the real coefficients of the readout. A supplied \(J\)-element fixed menu costs \(J\) times this absolute bound; no such menu is implied by the original scalar problem.

## 1. True housekeeping and the regular cubic level

The fixed integral affine change \(x\mapsto 3a_3x+a_2\) for \(f=a_3x^3+a_2x^2+a_1x+a_0\) replaces its values by a fixed affine function of \(x^3+\kappa x\), with \(\kappa\) integral, and puts the roots on an inherited lattice. The bilinear readout retains its shape and full rank over \(\mathbb R\), so write \(F(u)=\sum_{i=1}^4(u_i^3+\kappa u_i)\), \(N_s=\{u\in A^4:F(u)=s\}\), and \(r_s=|N_s|\). A shifted Fourier coefficient bound and the cubic binary divisor bound give \(r_s\le T_4\ll Ln^2\). Explicitly a nonzero difference or sum of two depressed cubic values factors as \((x\pm y)(x^2\mp xy+y^2+\kappa)\), with \(L\) lifts; the zero-score binary fiber has \(O_f(n)\) lifts. Thus \(\sum_s r_s=n^4\), \(\sum_s r_s^2=T_8\ll L n^6\).

Pay for every true raw coincidence \(u_i=\pm u_j\) or \(v_i=\pm v_j\) within a shore. The indicated two roots have only \(O(n)\) choices; the other six with their genuine prescribed shifted signed score have at most
\[
  \int|F_A(\theta)|^6d\theta\le \sqrt{T_4T_8}\ll L n^4,\qquad
  F_A(\theta)=\sum_{x\in A}e((x^3+\kappa x)\theta).
\]
This costs \(Ln^5\) in total, whether or not the extra bilinear reading is imposed. Write \(N_s^\circ\) for the remaining true quartets, whose four squared raw coordinates are all distinct. There was no partition into convex slices that silently dropped mixed-sign octets.

**At most six level lines through a regular point.** For \(u\in N_s^\circ\), any affine line \(u+\mathbb R D\) contained in the cubic level has direction \([D]\in\mathbb P^3\) satisfying
\[
 P(D)=\sum_i D_i^3=0,\qquad Q_u(D)=\sum_i u_iD_i^2=0,\qquad
 L_u(D)=\sum_i(3u_i^2+\kappa)D_i=0.                           \tag{2}
\]
The last equation defines a genuine projective plane, since its coefficients cannot all vanish. Its section of \(P=0\) is a geometrically irreducible plane cubic. Here is an elementary check of the only relevant Fermat lines: parameterize any complex line on \(P=0\) by four binary linear forms. The cubes of up to four distinct proportionality classes of nonzero binary linear forms are independent, by putting them in a chart and using the Vandermonde determinant. At least two classes must occur since it is a line, and each class must contain at least two terms to cancel. Thus the four coordinates pair up with \(D_i=-\zeta D_j,\ D_k=-\eta D_l\), where \(\zeta^3=\eta^3=1\). If \(L_u=0\) contains such a line, its real paired coefficients are in ratio \(\zeta\) (and \(\eta\)) or are both zero. Real cube root unity \(1\) gives \(u_i^2=u_j^2\); a nonreal cube root requires both coefficients zero and gives the same forbidden equality. This excludes every Fermat line from the tangent plane. Hence the plane section is neither the entire plane nor reducible (a reducible ternary cubic over \(\mathbb C\) has a line factor).

Also \(Q_u\) is nonzero on that plane. Its quadratic form over \(\mathbb C\) has rank at least three, because at most one \(u_i=0\). Its radical has dimension at most one and its nondegenerate quotient has maximal totally isotropic dimension \(\lfloor\operatorname{rank}(Q_u)/2\rfloor\); in dimension four a totally isotropic subspace therefore has dimension at most two. Thus a three-dimensional vector hyperplane cannot be its zero set. Bézout in \(L_u\) now gives at most six geometric common directions for (2), in particular at most six real affine level lines through \(u\).

As a consequence any real affine two-plane contains \(O(n)\) members of \(N_s^\circ\), uniformly in all its real coefficients. If there is such a point, the entire plane cannot be contained in its level by the line bound. Choose two of the four true raw coordinates projecting the given affine plane injectively to \(\mathbb R^2\). The resulting nonzero plane polynomial of degree at most three, on the actual product of those two raw coordinate sets, has at most \(3n\) zeros by the polynomial grid bound. An empty plane needs no check. This conclusion does not assume that the plane is supplied early or rational.

## 2. Nonzero centered constant: a genuine semialgebraic cleanup

Write \(U=u-u_0,\ V=v-v_0\), with \(u_0=-B^{-\mathsf T}b,\ v_0=-B^{-1}a\), so the literal reading is \(U^\mathsf T BV=c_0\), \(c_0=c+u_0^\mathsf T Bv_0\). Discard the at most two exact levels \(s=F(u_0)\) or \(F(v_0)\), when physically attained: each costs \(O(Ln^4)\) by \(r_s^2\). This also handles a zero vector after translation.

Now suppose \(c_0\ne0\). From the original incidence graph at each \(s\), erode every edge \((u,v)\) if an **entire geometric level line through \(u\)** stays incident to \(v\), and symmetrically if an entire level line through \(v\) stays incident to \(u\). A real direction \(D\ne0\) for the first erosion is typed precisely by (2) and \(D^\mathsf T BV=0\); the second has its transposed condition. This predicate is semialgebraic uniformly: express its existence by these finitely many bounded-degree equations and a nonzero condition, then eliminate the quantified real coordinates with parameter variables \(B,u_0,v_0,\kappa,c_0\). In particular the cleaned graph is the restriction of a fixed-complexity real semialgebraic relation, not just an arbitrary subgraph of one.

For each fixed \(u\) there are at most six candidate directions. For each, \(U,D\) are independent: dependence would make its original level line pass through \(u_0\), forcing the already discarded level \(F(u_0)\). The two independent equations \(U^\mathsf T BV=c_0\) and \(D^\mathsf T BV=0\) cut a real affine two-plane in the original \(v\)-coordinates (or are empty), of occupancy \(O(n)\). Thus each source costs at most \(6\,O(n)\) actual distinct targets across all its line incidences, and the same transposed bound applies. The entire erosion at this level costs \(O(nr_s)\), which sums to \(O(n^5)\). No choice of a target-dependent “rich” finite line was used in defining the eroded graph.

The remaining graph has no \(K_{4,4}\). Indeed four distinct collinear points on either shore force their entire line to be in the level (the restricted score has degree three). Every complete incidence from that set to a point on the other side would then be among the erased line incidences. Thus a putative remaining \(K_{4,4}\) has source and target affine dimension at least two. Their homogeneous lifts \((U,1),(V,1)\) span vector spaces each of dimension at least three. Under the nondegenerate five-dimensional bilinear form \(\operatorname{diag}(B,-c_0)\) they would be mutually orthogonal, impossible because \(3+3>5\).

To get the intrinsic dimension, split each shore into the at most three monotone real branches of its fourth cubic coordinate (assign branch endpoints uniquely). In each branch, projection onto the first three actual raw coordinates is injective on \(N_s\). Its inverse is the unique fourth coordinate in that branch solving the score equation. The graph of this inverse and the line-eroded incidence restricted to any pair of charts are semialgebraic of uniformly bounded description complexity. Explicitly the projected relation existentially quantifies only the two fourth roots with their branch inequalities, in addition to the bounded-complexity line gate above. Uniform quantifier elimination follows by treating all level constants, coefficients and branch endpoints as parameter variables in this one fixed formula before specializing. The charts are not modeled by unrelated new vertex tuples.

Apply [Fox–Pach–Sheffer–Suk–Zahl, arXiv:1407.5705v2, Theorem 1.1(2)](https://arxiv.org/pdf/1407.5705v2#page=2) on each pair of charts in \(\mathbb R^3\times\mathbb R^3\) with \(k=4\). It bounds remaining incidences by \(O_\epsilon(r_s^{3/2+\epsilon}+r_s)\), uniformly in the real coefficients by the fixed description complexity. Summing, with \(\|r_s\|_\infty\ll Ln^2\),
\[
        \sum_s r_s^{3/2+\epsilon}
        \ \le\ (Ln^2)^\epsilon
               \left(\sum_s r_s\right)^{1/2}\!
               \left(\sum_s r_s^2\right)^{1/2}
        \ \ll L n^5 ,
\]
where \(\epsilon\) can be taken arbitrarily small. The line payments and raw coincidence payments are already on the original same records.

For comparison on a single strictly convex raw half-line, the unequal-center graph is already \(K_{3,3}\)-free without line erosion: any dependence of three \(U\) vectors adjacent to a common \(V\) has its coefficients summing to zero since \(c_0\ne0\), so the three source points would be affinely collinear. The arbitrary-alphabet argument above is what handles genuinely mixed-sign level lines.

## 3. Zero centered constant: literal point–plane incidence in projective three-space

For \(c_0=0\) retain \(s\) outside the two discarded apex levels. Projectivize the nonzero translated vectors; \([V]\) is a point of real projective \(3\)-space and \([B^{\mathsf T}U]\) is the exact dual plane normal. The literal bilinear reading \(U^\mathsf{T}BV=0\) is exactly the point-plane incidence. Each projective point on either shore represents at most three original quartets: the ray lies on an affine line through that shore's apex, where the true score polynomial does not vanish identically at level \(s\). Quotienting by directions therefore changes counts by only a factor at most nine, and causes no change of physical values assigned on any pair.

A projective line on either shore, with the inverse projective linear map from \(B\) for the dual shore, lifts to an affine two-plane through the corresponding apex. It contains at most \(3n\) actual retained quartets by the preceding plane bound. Thus the projective point set has at most \(3n\) collinear points, and the plane set has at most \(3n\) planes containing any common projective line (collinear in the dual). [Rudnev, arXiv:1407.0426v5, Theorem 3](https://arxiv.org/pdf/1407.0426v5#page=4) is stated directly in projective \(3\)-space; in characteristic zero there is no finite-field size gate. For \(m\ge l\) points versus planes it uses collinearity of the planes in the dual, giving \(O(m\sqrt l+km)\), and when \(m<l\) use the dual bound since both actual collinear counts were bounded. Here \(m,l\le r_s,\ k\le3n\), so \(E_s\ll r_s^{3/2}+nr_s\), after fixed direction multiplicities. Summing as before gives \(Ln^5\), completing (1).

This bounds the original extra-reading coincidences, not an arbitrary original CRT congruence or a freely selected coupled readout. In particular any hypothesized \(T_8\ge n^{5+\delta}\) with fixed excess leaves only a power-small fraction on this one supplied exact nonseparable readout.


## Independent physical regression

[GitHub Actions 48808186557, job 150064198461](https://github.com/Su-long-ai/math/actions/runs/48808186557/job/150064198461), PASS at 9a287fb833a432a41fce2625501ce9d0ec5004a8. The mixed-sign \(x^3+2x\) example is the **literal** level line \((5,3,1,-3)+t(1,-1,2,-2)\) of non-apex score \(138\). An invertible integral bilinear matrix gives a real \(K_{4,4}\) with distinct physical quartets from a 31-root alphabet; all 16 incidences meet the exact geometric line-erosion condition. The original affine two-flat produced by the two independent linear constraints has 16 actual targets. The separate centered-zero tests verify the projective line lifts, a genuinely nontrivial apex-direction multiplicity that must be paid, and 6,561 exact projected monotone-chart keys with no duplicate. These are arithmetic and incidence identities on real roots, not an assertion that the unrestricted count has reached \(n^5\).
