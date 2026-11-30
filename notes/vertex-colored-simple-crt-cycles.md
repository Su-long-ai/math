# Vertex coloring extracts actual simple CRT cycles at the eighth-moment fifth-power threshold

This strengthens the long-cycle part of the
[weighted CRT walk inverse](target-threshold-weighted-crt-walks.md).
All vertices and all actual root edges are distinct. The extraction
uses a direct Hermitian adjacency argument rather than a
nonbacktracking transfer or a repeated-walk subtraction. It
does not improve the small-prime **eight-root** multigraph stratum
to vertex simplicity, and is not an arithmetic upper bound.

## 1. A finite vertex-color trace inequality

For a Hermitian \(N\times N\) matrix \(H\) and a fixed even integer
\(L\ge4\), write \(T=\|H\|_{S_L}\), and put
\[
 V=\sum_v\bigl((H^2)_{vv}\bigr)^{L/2}.
\]
Let \(I_L(H)\) be the chronological simple-cycle trace
\[
 I_L(H)=\sum_{\substack{v_1,\ldots,v_L\\\text{pairwise distinct}}}
             H_{v_1v_2}\cdots H_{v_L v_1}.
\]
Entries may be complex; \(I_L(H)\) is real by reversing the
cyclic order. Then
\[
 I_L(H)\ge c_L T^L-C_L V.                                \tag{1}
\]
In particular it is nonnegative and \(\gg_L T^L\) when
\(T\gg_L V^{1/L}\), and is always at least \(-C_L V\).

To prove this, independently assign every vertex one of \(L\)
uniform colors, and let \(D_j\) be the coordinate projection onto
color \(j\). Expansion gives exactly
\[
 \mathbb E\operatorname{tr}(D_1H D_2H\cdots D_LH)
     =L^{-L} I_L(H):                                    \tag{2}
\]
a repeated vertex cannot carry two prescribed colors, and each
distinct chronological pattern is retained with probability
\(L^{-L}\). There is no assumption that the \(D_j\) across
different colors are independent.

Set \(C=|H|^{1/2}\) and \(S=\operatorname{sign}(H)\), a commuting
Hermitian contraction. By cyclicity the trace on the left of (2)
equals \(\operatorname{tr}\prod_{j=1}^L(CD_jCS)\).
Each factor has mean \(H/L\). Put \(A_v=C e_v e_v^* C\) and
\(\rho_v=(|H|)_{vv}\). Then \(A_v^2=\rho_v A_v\), and
\(\rho_v^2\le (H^2)_{vv}\) by Cauchy--Schwarz. For any fixed color
\(j\), apply self-adjoint noncommutative Khintchine after
symmetrization of the independent, centered vertex indicators:
\[
 \left(\mathbb E
  \big\|C(D_j-I/L)CS\big\|_{S_L}^L\right)^{1/L}
 \ll_L \big\|\big(\sum_v A_v^2\big)^{1/2}\big\|_{S_L}.
\]
Writing \(\sum_v A_v^2=C\,\operatorname{diag}(\rho_v) C\), and
using the equality of nonzero singular values after taking the
positive square root, followed by Schatten Hölder, gives the
**local** estimate
\[
 \begin{aligned}
 \big\|\big(\sum_v A_v^2\big)^{1/2}\big\|_{S_L}
 &=\big\|\operatorname{diag}(\rho_v)^{1/2} C\big\|_{S_L}\\
 &\le \big(\sum_v \rho_v^L\big)^{1/(2L)}\|H\|_{S_L}^{1/2}
 \le V^{1/(2L)} T^{1/2}.                                \tag{3}
 \end{aligned}
\]
The contraction \(S\) on the right of the centered factor causes
no norm loss.

For completeness the version of Khintchine just used follows in
finite dimension by a Gaussian calculation (cf. the discussion of
this inequality in [Tropp, §4.7.2](https://tropp.caltech.edu/books/Tro14-Introduction-Matrix-FnTML-rev.pdf)).
For deterministic Hermitian \(B_i\), take independent standard
Gaussians \(g_i\), \(Y=\sum_i g_i B_i\), \(V_0=\sum_i B_i^2\).
Gaussian integration by parts expands \(\mathbb E\operatorname{tr}Y^L\)
as the sum over \(i,0\le j\le L-2\) of
\(\mathbb E\operatorname{tr}(B_iY^jB_iY^{L-2-j})\).
In an eigenbasis for \(Y\), weighted AM--GM and
\(|(B_i)_{uv}|^2=|(B_i)_{vu}|^2\) bound the absolute value
of each such trace by \(\operatorname{tr}(B_i^2|Y|^{L-2})\).
Schatten and probability Hölder give
\[
 (\mathbb E\|Y\|_{S_L}^L)^{1/L}
 \le\sqrt{L-1}\|V_0^{1/2}\|_{S_L}.
\]
Write \(g_i=\varepsilon_i|g_i|\); Jensen over the independent
magnitudes replaces the Gaussians by Rademacher signs at the
absolute cost \(1/\mathbb E|g_i|\). For independent centered
indicators use Jensen with an independent copy and subtract it.
The differences are independent symmetric variables of magnitude
at most one; condition on the magnitudes and apply the Rademacher
bound. Their square sum in positive-semidefinite order is at most
\(\sum_v A_v^2\), justifying (3).

Finally telescope the product against \((H/L)^L\) and use
Schatten Hölder inside expectation, and scalar Hölder across the
\(L\) factors inside each expected product. If
\(R=T/L\) and \(E=C_L V^{1/(2L)}T^{1/2}\), this gives
\[
 \left|\mathbb E\operatorname{tr}\prod_j(CD_jCS)
          - \operatorname{tr}((H/L)^L)\right|
 \le L E(R+E)^{L-1}.                                   \tag{4}
\]
This argument allows dependence among all \(D_j\).
Since \(L\) is even, \(\operatorname{tr}((H/L)^L)=R^L\).
If \(T\) exceeds a sufficiently large \(L\)-dependent multiple
of \(V^{1/L}\), the error is at most \(R^L/2\). Otherwise both
sides in (4) are bounded in size by \(O_L(V)\). Multiply by
\(L^L\) in (2) to obtain (1).

## 2. Large-prime true-simple CRT application

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\asymp\sqrt M\), and
\(P\) be an integral cubic of fixed polynomial coefficient height.
Put \(F(\beta)=\sum_A e(\beta P(x))\) and
\(T_8=\int_{\mathbb T}|F|^8\), with \(e(t)=e^{2\pi it}\).
Assume \(T_8\ge n^{5+\delta}\) for fixed \(0<\delta<1\).
By the exact binary difference bound and dyadic pigeonholing,
some \(\lambda=n^\sigma\), \(3/4+\delta/12\le\sigma\le1\), has a
true high phase set \(\mathcal E\) of measure
\(\gg_\delta n^{5+\delta-8\sigma}/\log n\).
Indeed \(\int|F|^4\ll n^{2+o(1)}\), and amplitudes below
\(n^{3/4+\delta/10}\) cost \(n^{5+2\delta/5+o(1)}\); dyadic rounding
is harmless. Put \(d=\sigma-3/4\); take
\[
 a=1/2+d,\qquad Q=n^a,
\]
or the older choice \(a=1/2+3d/2\) with a smaller signal margin.

For most distinct primes \(p,q\asymp Q\), form the true simple
CRT graph by deleting all roots in multiple \((p,q)\)-cells.
The pair-divisor averaging details are identical to
[the weighted inverse, §1](target-threshold-weighted-crt-walks.md#1-keep-high-phases-without-capping-degrees):
the deleted set has at most \(n^{2-2a+\eta}\) roots, the ordinary
degree-square sums are \(O(n^{2-a+\eta})\), and the true scalar
fourth congruence moment modulo \(pq\) is \(O(n^{4-2a+\eta})\).
Here \(\eta>0\) may be sufficiently small in terms of \(\delta,L\),
and the exceptional fractions of prime pairs are power-small.
The fourth norm of the deleted root sum shows that
\(|F_{A'}|\ge\lambda/2\) on all but \(o(1)\) of \(\mathcal E\) in
measure, since the relative discarded-phase exponent is
\(4\sigma-4a-1-\delta+O(\eta)=-\delta+O(\eta)\)
for \(a=1/2+d\).

Write \(R_0=pq\). The \(R_0\)-orbit saturation of that retained
phase set has measure
\[
 \mu\gg n^{m-O(\eta)}/\log n,\qquad
 m=\max\{\,1+\delta+2a-4\sigma,\ 4+\delta-6\sigma\,\}.      \tag{5}
\]
For the first exponent, on every orbit the sum of fourth powers
is \(\ll n^{4+\eta}\), by its actual congruence moment. For the
second, the CRT graph is simple: each actual root residue mod
\(R_0\) occurs once, and the score residue has at most nine such
preimages if \(p,q\) do not divide the cubic leading coefficient.
Consequently the orbit sum of squared moduli is at most \(9R_0 n\).
Divide these two bounds by \((\lambda/2)^4\) and
\((\lambda/2)^2\), respectively, to bound the maximal number of
retained high phases on one orbit. Saturation expands measure by
at least \(R_0\) divided by either such count. The test is uniform
in phase and can be applied to \(F_{A'}\) throughout.
The exceptional primes dividing the leading coefficient are
bounded in number by polynomial height.

Give the two orientations of each edge \((r,s)\) actual weight
\(b_e=(w_r w_s)^{-1}\), \(w_v=\max(d_0,\deg v)\), \(d_0=n^{1-a}\),
and magnetic phases \(e(\beta P(x_e))\) and its conjugate, to form
the Hermitian adjacency \(H(\beta)\). Then \(b_e\le d_0^{-2}\) and
each weighted row sum of absolute values is at most \(d_0^{-1}\).
On the simple graph,
\[
 (H^2)_{vv}=\sum_{e\ni v}b_e^2\le d_0^{-3},\qquad
 V\le O(Q)\tau^L,\qquad \tau=d_0^{-3/2}.
\]
Testing the two rectangular vertex parts against their vectors
\((w_r)\) and \((w_s)\) gives
\[
 s_0=\|H\|_{\mathrm{op}}\ \text{at least}\ n^{\sigma-2+a-O(\eta)}
\]
on the retained high phases. CRT gives a unitary diagonal gauge
of \(H\) when \(\beta\) is shifted by \(1/R_0\), so this same
lower bound persists on the entire saturation. Thus the signal
ratio is at least \(n^{d/2-O(\eta)}\) for \(a=1/2+d\)
(resp. \(n^{d/4-O(\eta)}\) for \(a=1/2+3d/2\)).

Take \(L\) fixed even and sufficiently large in terms of \(\delta\)
(for instance \(L\ge400/\delta\) suffices for either choice)
and \(\eta\) sufficiently small. Integrating (1), the positive
term \(\gg_L\mu s_0^L\) dominates \(O_L(Q\tau^L)\) by a fixed power.
On expanding the simple-cycle trace and integrating, only true
zero scores \(\sum_{i=1}^L(-1)^iP(x_i)=0\) survive. All summands
then have positive weights at most \(d_0^{-2L}\).
Consequently each good prime pair has
\[
 \gg_{L,\delta,\eta} n^{\,m+L(\sigma-a)-O_L(\eta)}         \tag{6}
\]
ordered vertex-simple CRT \(L\)-cycles with true zero score.
A vertex-simple cycle gives pairwise distinct actual roots.
One turn in each part gives a fixed nonzero actual root
difference divisible by that part's prime; thus each ordered
actual root pattern has only \(O_L(1)\) admissible prime labels.
Summing over the good pairs multiplies the lower bound by
\(\gg Q^2/(\log n)^2\) up to bounded multiplicity.

For any fixed additional list of exact polynomial flags one may
insert extra continuous phases. Indeed each phase is also
gauge-invariant on the grid \(R_0^{-1}\mathbb Z/\mathbb Z\).
A window of radius \(\ll s_0/(d_0^{-1}\max_{x\in A}|Q_j(x)|)\)
in its coefficient preserves the high singular norm, by the
absolute row-sum matrix bound (shrink by the number of flags).
A fixed list of polynomial-height flags imposes only a fixed
additional power loss in the high phase measure, which a larger
fixed \(L\) can absorb. Exact joint orthogonality then selects
their zero defects as well. This does not permit a list growing
like the number of roots of the cycle and does not constitute
an arithmetic upper bound.

## 3. Limitations: universal origin peak and parallel edges

For a fixed cubic the universal interval \(|\beta|\ll M^{-3}\)
already has \(|F_{A'}|\asymp n\) for every retained set
\(A'\) of size \(n-o(n)\). Its CRT saturation has measure
\(\gg n^{2a-6}\). The same matrix argument on it alone, when
\(L\) is large enough to dominate the variance term, gives the
unconditional simple-cycle lower scale
\(n^{\,2a-6+L(1-a)-O_L(\eta)}\).
For fixed \(\sigma<1\) and sufficiently large \(L\), this can
exceed (6). Thus (6) need not distinguish a true \(T_8\) excess
from generic high-order cycles generated by the origin peak.
A further argument would have to remove that contribution or
relate these cycles to the original eighth-power mass.

Also, at small prime scales the CRT graph is typically a
multigraph, and its entry in a cell is the **sum** of its parallel
actual root phases. Then \((H^2)_{vv}\) sums squared absolute
values of these cell sums, not the squares of single-edge
amplitudes; the bound \((H^2)_{vv}\le d_0^{-3}\) does not follow.
The [eight-distinct-root multigraph inverse](target-threshold-weighted-crt-walks.md#5-short-walks-at-small-prime-scales-eight-distinct-actual-roots)
uses a different error estimate on actual oriented edges and
cannot silently be made vertex-simple by (1).
