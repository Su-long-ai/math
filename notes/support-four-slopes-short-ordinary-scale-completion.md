# A cubic-cone scale bound after four exact slope recoveries on one true projected row

**Proved conditional completion improvement, not a global count.** In the pure-cube four-place recovery with four supplied exact primitive directions, the remaining scale count can exploit the *actual* short ordinary defect, in addition to the exact scalar identity and four native residues. For comparably short primitive heights its size is at most \(M^\epsilon(L^{4/3}+L^{7/4}/h_*^{7/12}+1)\), where \(L\asymp1+n/H\) and \(h_*\) is the largest primitive ordinary gap. This is strictly better than finishing two free scale intervals at \(L^2\). No claim is made that four slopes can be recovered for **two** missing records simultaneously, or that the remaining older partial-circuit sum is bounded at the main target.

## 1. True scale variables and a short ordinary slab

Use the original positive pure-cubic support \(A\subset[M,2M]\), \(M\asymp n^2\), \(J\asymp n\). In one retained actual eight-root record let the four oriented opposing pairs have given primitive directions \((a_i,b_i)\), with \(a_i,b_i>0\) and \(a_i\ne b_i\). Write
\[
 H_i=\max(a_i,b_i),\quad h_i=a_i-b_i,\quad c_i=a_i^3-b_i^3,\quad
 (x_i,y_i)=k_i(a_i,b_i).
\]
Assume the four exact nonzero score classes are pairwise different modulo rational cubes, one of the absolute deletions available before marking. Equivalently, the four \(c_i\) have pairwise different classes, since the scale multiplies each score by \(k_i^3\). Orientation signs are part of these actual chords; \(-1\) is itself a rational cube.

Let \(p_i\) be the four distinct native primes of [the actual four-place supplier](support-projected-fixed-curve-four-place-private-common-denominator-circuits.md), with the true residues from the same scale \(C\), \(p_i\nmid 7C\). If the native selector uses a fixed orientation sign \(\sigma_i\), then \(\sigma_i c_i k_i^3\equiv7C^3\bmod p_i\); the signs of \(c_i,h_i\) in the exact equations remain those of the original opposing matching. In either convention \(c_i,k_i\) are units at \(p_i\). The inert primes give one unit scale residue \(k_i\equiv r_i\bmod p_i\). In fact the theorem below only needs those four given unit residues, not their origin. Require \(P=\prod_i p_i>2M\).

Write \(k_i=r_i+p_i z_i\), \(z_i\in\mathbf Z\), and \(L_i=1+2M/(p_i H_i)\). The actual constraints are
\[
 \sum_i c_i k_i^3=0,\qquad \left|\sum_i h_i k_i\right|\le J,\qquad
 1\le k_i\le 2M/H_i .
\]
If no scale tuple exists there is nothing to bound. Otherwise translate by one actual solution \(z^0\). Every resulting difference belongs to the symmetric full-dimensional convex body
\[
 \mathcal K=\{\,|z_i|\le L_i,\quad |\sum_i h_i p_i z_i|\le2J\,\}\subset\mathbf R^4.
\]
Slicing the box in one coordinate gives
\[
 \operatorname{vol}(\mathcal K)
 \ll \Big(\prod_i L_i\Big)\min\left(1,\frac{J}{\max_i|h_i|p_iL_i}\right)
 \ll \Big(\prod_i L_i\Big)\min\left(1,\frac{J}{M\rho}\right),\qquad
 \rho=\max_i |h_i|/H_i .
\]
This uses the original *signed* ordinary relation, not a fresh restriction on unrelated heights or on an auxiliary density.

## 2. Every rational affine two-plane slice is a cubic or at most three payable rays

The homogeneous diagonal surface \(S:\sum c_i X_i^3=0\) in \(\mathbf P^3\) has no rational line under the distinct-class hypothesis. Indeed on any rational line the four coordinates restrict to rational binary linear forms. Group its nonzero forms by proportionality; the cube powers of any at most four pairwise nonproportional binary forms are independent (the degree-three Veronese Vandermonde over \(\mathbf Q\)). Thus each group's terms must cancel separately. A line requires at least two groups, each of size at least two. There must be exactly two groups of size two, and either cancellation makes a ratio \(c_i/c_j\) a rational cube up to sign, contradiction. This also excludes linear planes contained in the affine cone.

In particular, a rational affine line in the cone \(\mathcal C:\sum c_i k_i^3=0\) is radial, i.e. contained in a line through its vertex \(0\). Otherwise its central projection to \(S\) is a rational projective line. A radial line \(\mathbf Q v\) has at most one allowable true lift here: choose primitive integral direction \(v\), so integral points are \(m v\). For a feasible point each \(v_i\) is a unit mod \(p_i\) because \(k_i\equiv r_i\ne0\). The four native residues fix \(m\) modulo \(P\), whereas positive scales give \(m\) in an interval of length at most \(2M\) (orient \(v\) to make its nonzero coordinates positive). If some coordinate zero or signs make positivity impossible, there are no true lifts.

Now intersect \(\mathcal C\) with any rational affine 2-plane \(\Pi\).
- The total degree cannot fall below three: otherwise its homogeneous cubic leading part would vanish identically on the two-dimensional direction plane of \(\Pi\), giving a rational line in \(S\).
- If \(\Pi\) does not contain the vertex, this cubic is irreducible over \(\mathbf Q\), since any rational factorization of a cubic would give a rational affine line in \(\Pi\). If the cubic is not absolutely irreducible, its rational points lie in intersections of distinct conjugate components, hence are \(O(1)\) by Bézout. If absolutely irreducible, [Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) gives \(O_\epsilon(B^{1/3+\epsilon})\) integral points when the two integral slice coordinates are in a box of sides \(O(B)\). No coefficient-height dependence is introduced.
- If \(\Pi\) contains the vertex, its restriction is a binary homogeneous cubic in coordinates centered at \(0\). Its rational nonzero solutions belong to at most three rational rays, each having at most one actual scale as just verified.

On any one rational affine line, the actual count is at most three, whether the cubic polynomial is nonzero on that line or vanishes identically there (in the latter case use the radial exception).

## 3. Anisotropic slice bound and balanced consequence

Let \(\lambda_1\le\cdots\le\lambda_4\) be the successive minima of \(\mathcal K\) for \(\mathbf Z^4\). [Mahler, Theorem 5](https://ems.press/content/book-chapter-files/27419#page=18) gives reciprocal upper bounds for the successive minima of the polar body in the dual lattice. Choose independent integral linear forms from those polar minima, in reverse order. Their values on an integral vector in \(\mathcal K\) are integral, with widths \(\ll\lambda_i^{-1}\); their linear coordinate map is rational and injective. A width less than one gives the single centered integral value zero, so discard these coordinates. Write \(B_1\ge\cdots\ge B_r\ge1\) for the remaining widths with the dimension-only constants absorbed. This is an enclosing integral box; no assertion that its points all map back to actual tuples is needed. If \(L_1^\downarrow\ge\cdots\ge L_4^\downarrow\) is the ordering of the original \(L_i\), then \(B_i\ll L_i^\downarrow\): when \(\lambda\ll1/L_i^\downarrow\), integer vectors in \(\lambda\mathcal K\) have zeros in the \(5-i\) physical coordinates of width at most \(L_i^\downarrow\), so cannot supply \(i\) independent vectors. For \(r=4\), Minkowski's second theorem gives
\[
 B_1 B_2 B_3 B_4\ll \operatorname{vol}(\mathcal K).
\]

For \(r\ge2\), fix all but the two longest integral coordinates, which gives a rational affine 2-plane in \(k\)-space. Section 2 bounds actual points in each by \(O_\epsilon(M^\epsilon \min(B_2,B_1^{1/3}))\): the \(B_2\) estimate fixes its shorter coordinate and uses the line bound. For \(r\le1\) there are only \(O(1)\) true lifts. We obtain
\[
 \boxed{\quad
 \#\{\textrm{true scales}\}
 \ll_\epsilon M^\epsilon
 \begin{cases}
 1,&r\le1,\\
 \min(B_2,B_1^{1/3})\displaystyle\prod_{i=3}^r B_i,&r\ge2 .
 \end{cases}
 \quad}
\]
For \(r=4\) the part \(B_1^{1/3} B_3 B_4\) is at most \((B_1 B_2 B_3 B_4)^{7/12}\): the log difference is \((3\log B_1+7\log B_2-5\log B_3-5\log B_4)/12\ge0\). Thus the full-rank case is at most \(M^\epsilon\operatorname{vol}(\mathcal K)^{7/12}\). For \(r=3\) the bound is at most \(M^\epsilon (L_1^\downarrow)^{1/3} L_3^\downarrow\); for \(r=2\), at most \(M^\epsilon (L_1^\downarrow)^{1/3}\). These bounds can be intersected with the earlier two-scale Thue minimum.

In particular when the four \(H_i\asymp H\le n\) and \(p_i\asymp n\), all \(L_i\asymp L=1+n/H\). Put \(h_*=\max_i|h_i|\). Then \(M\rho/J\gg L h_*\), so the completion count is
\[
 \boxed{\quad O_\epsilon\big(M^\epsilon(1+L^{4/3}+L^{7/4}h_*^{-7/12})\big).\quad}
\]
Even \(h_*\ge1\) improves \(L^2\) by at least \(L^{1/4}\) apart from the harmless \(\epsilon\)-loss. This is a fixed-power improvement when \(L\) is power-sized, but not a subpower bound throughout the balanced range.

## 4. A small primitive-gap cut on the same original source

Under the original projected excess \(W=S_4(J)\ge n^{4+\delta-o(1)}\), one can demand \(|h_i|>n^{\delta/2-\sigma}\) simultaneously for every opposing chord (indeed for every two distinct slots), at power-small cost for any fixed \(0<\sigma<\delta/2\). For a fixed actual \(x\), its first primitive coordinate \(a\) divides \(x\); if \(|h|\le H_0\), there are \(O(H_0)\) choices for \(b=a-h\), and the actual second root is then \((x/a)b\). Thus the physical relation has size \(M^\epsilon n H_0\). Apply the original [two-root projected relation estimate (2)](support-scalar-private-imbalance-and-two-prime-norm.md) to get \(M^\epsilon H_0 n^2 \sqrt W=o(W)\) by a fixed power at \(H_0=n^{\delta/2-\sigma}\). This cut is before the prime selectors and combines with the existing large common-divisor truncation. The improvement does not depend on treating the ambient integers as relatively prime.

[Exact regression](../experiments/check_support_fixed_e7_scale_completion_cone.py): the two actual quartets \(61(12,16,19,23)\) and \(61(13,14,21,22)\) have equal scalar score and ordinary sum, disjoint positive roots, pairwise different exact classes and one common native integer scale at \((23,29,41,47)\). The test checks the input reductions, the nonvertex diagonal cubic slice, and the exactly one remaining permissible radial dilation.

**Remaining.** The bound enters the single-erasure decoder only after all four primitive slopes have been recovered. For two erased rows the four local translation correspondences leave a genuine product of slope choices (the [one-column obstruction](support-fixed-e7-two-erasure-one-column-barrier.md) is linear), and the simultaneous original scalar/ordinary relations have not been used to force a subpower joint slope menu. Nor has the power gain above been summed over all actual partial contours.
