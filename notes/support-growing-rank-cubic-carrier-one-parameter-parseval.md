# Growing-rank physical phase carriers with a one-parameter score cutoff

**Unrestricted scalar cubic eighth moment OPEN.** This extends the fixed-rank conditional [actual balanced phase-carrier theorem](https://github.com/Su-long-ai/math/blob/b981f90ba2efa9584613c6d2be43fd6867e2d4c9/notes/support-all-amplitude-balanced-real-carrier.md) to growing rank. The two changes are a high-order pad of mass \(O(L)\) **uniform in the smoothing order**, and Parseval on the *actual rank-one lifted line*, not a product covering of all its dual boxes. No proper/balanced carrier is deduced merely from the [filtered low-doubling theorem](https://github.com/Su-long-ai/math/blob/b981f90ba2efa9584613c6d2be43fd6867e2d4c9/notes/support-scalar-high-set-filtered-flattening.md).

Fix integral cubic \(P\), \(\mathcal A\subset[1,M]\), \(|\mathcal A|=n\), \(M\le n^{C_0}\), and fixed \(|w_x|\le1\). Put \(X=2+2\max|P(x)|\) on the ambient support and \(F(\theta)=\sum_{x\in\mathcal A}w_xe(\theta P(x))\). On the genuine grid \(\beta+\mathbf Z/N\), \(N>4X\), suppose a proper carrier with \(r\ge1\) directions \(d_i\) and lengths \(L_i\ge1\) has volume \(B=\prod_i L_i\). Let \(m\) carrier centers have \(|F|\ge V\le n\), and set \(\vartheta=m/B>0\). Take
\[
 s=\left\lceil C\left(1+r+\log\frac{n}{V\sqrt\vartheta}\right)\right\rceil,\qquad W=C' s
\]
with fixed sufficiently large constants. Suppose \(\vartheta V^2\ge C_1^r C_1 n\). The useful shape criterion, for \(r\ge2\), is
\[
 \left(\frac{B}{(r+1)!\,XW^r}\right)^{1/(r-1)}
       > 2(r+1)^{3/2}\max\left(1,\max_i L_i/W\right).       \tag{1}
\]
For \(r=1\) require only \(B>2XW\). Then
\[
            \frac{mV^8}{N}
       \ \ll_{P,\epsilon}\ M^\epsilon C_2^r(1+W\sqrt r)\,
                                      n^3V^2\vartheta^{-2}.           \tag{2}
\]
The arithmetic factor \(M^\epsilon\) can be reallocated to allow any fixed \(\epsilon>0\). No constant of the form \(r^{O(r)}\) occurs in (2); the factorial in (1) only affects how fine the supplied actual grid needs to be.

For instance, assume \(V\ge n^{3/4}/2\), \(\vartheta=n^{-o(1)}\), \(r=o(\log n)\) (including \(O(\log n/\log\log n)\)), \(B/N\ge n^{-3}\), and \(\max L_i\le n^\gamma B^{1/r}\) for fixed \(\gamma\). A sufficiently fine grid satisfies (1): a sufficient bound is
\[
 \log N\gg \log n+r\log X+r^2\log((r+1)W)+r^2\gamma\log n.
\]
The grid may be finer than polynomial; it is not an arithmetic conductor. In this range (2) is \(M^\epsilon n^{5+o(1)}(V/n)^2\), for the genuine selected high points. If \(B/N<n^{-3}\) this individual contribution is already \(\le n^5\). The condition on fine scale applies to the physical grid on which the carrier is supplied; a carrier on a different grid is not presumed to survive refinement as a proper balanced carrier.

## 1. A short pad gives many actual polynomial differences

For one side \(L\) use
\[
 k_L=1_{[-2L,2L]}*
       \left((2\lfloor L/(4s)\rfloor+1)^{-1}
                  1_{[-\lfloor L/(4s)\rfloor,\lfloor L/(4s)\rfloor]}\right)^{*\,2s}.
\]
Here convolution is on the integers. The weight is at most one, equals one on \([0,L-1]\), and has mass \(4L+1\le5L\). The geometric series bound gives
\[
 |\widehat k_L(a)|\le5L\min(1,C_3s/(L\|a\|))^{2s}.
\]
For \(L<8s\) the desired tail condition \(L\|a\|>W\) cannot occur anyway; this includes any singleton side. For \(L\ge8s\) the averaging radius is \(\gg L/s\), giving the displayed bound directly. Properness is used for the original parameter box; its padded weighted box need not stay proper.

In the product weighted sum of the actual \(|F|^2\), the original high tuples contribute at least \(mV^2\). Expanding in \(t=P(x)-P(y)\), the terms outside
\[
 |t|\le X,\qquad L_i\|d_i t/N\|\le W\quad(1\le i\le r)
\]
cost at most \(5^rBn^2(C_3s/W)^{2s}\). This is small versus \(B\vartheta V^2\) by the choice of \(s,W\). The exact zero-score differences cost \(O_P(5^rBn)\), small under the stated diagonal condition (the absolute base \(C_1\) can absorb the cubic multiplicity at most three). Each remaining ordered difference has coefficient of modulus at most \(5^r B\). Therefore at least \(\gg 5^{-r}\vartheta V^2\) actual ordered nonzero pairs satisfy the display. No assumption on the sign of a padded Fourier coefficient, or on the weights beyond their actual bound, has been made.

## 2. A uniform rank-one lift

Set \(\Lambda=\{(t,z_i):z_i=d_it\bmod N\}\), and consider its axis-parallel box \(\mathcal B=\{|t|\le X,\ |z_i|\le NW/L_i\}\). The covolume is \(N^r\). If \(r\ge2\) and at least two successive minima are \(\le1\), Minkowski's second theorem gives
\[
       \lambda_{r+1}^{r-1}\ge B/((r+1)!\,XW^r).
\]
To keep constants uniform, by diagonal scaling send \(\mathcal B\) to the \(\ell^\infty\) unit box. The Euclidean unit ball lies inside it. [Banaszczyk's Euclidean transference](https://doi.org/10.1007/BF01445125), followed by \(\|\cdot\|_1\le\sqrt{r+1}\|\cdot\|_2\) in the scaled polar coordinates, gives a nonzero dual vector of \(\mathcal B^\circ\)-norm at most \((r+1)^{3/2}/\lambda_{r+1}\). In the original coordinates it has the form \((b_0,\ldots,b_r)/N\), where \(b_i\) are integers, \(b_0+\sum d_i b_i=0\bmod N\), and
\[
 |b_i|\le \frac{(r+1)^{3/2}L_i}{W\lambda_{r+1}}\quad(i\ge1),
 \qquad |b_0|\le\frac{(r+1)^{3/2}N}{X\lambda_{r+1}} .
\]
Condition (1) gives \(b_i=0\) for all \(i\ge1\) and \(|b_0|<N\), so the congruence gives zero, impossible. In rank one \(B>2XW\) gives the same one-dimensional conclusion directly from the two-dimensional second theorem. Thus the actual dual lattice points lie on one primitive \(\Lambda\)-line. A nonzero \(t\) exists by the preceding chord count. In particular on this line the first coordinate is injective; we do not use a resultant or a lattice model with a projection kernel.

## 3. One-parameter Parseval, without the product loss

Write the primitive vector \((v_0,\ldots,v_r)\) of that line and its allowed lattice points as its integer multiples \(|j|\le R\), where
\[
 R=\min\left(X/|v_0|,\ W/\|u\|_\infty\right),\qquad u_i=L_i v_i/N .
\]
Use infinite ratio if \(u=0\). For every such \(j\) with \(|j|\|u\|_2\le c\) for a small absolute \(c\), the ordinary Fourier sum of the **proper original** carrier at \(jv_0\bmod N\) has modulus at least \(c_0 B\) with an absolute constant independent of \(r\). In fact, in each coordinate remove its interval midpoint phase. The modulus of its average is \(\ge1-C |ju_i|^2\) by the elementary cosine estimate, and their product is bounded below when \(\sum|ju_i|^2\le c^2\). There is no volume loss \(r^{r/2}\) from covering a full product box. All these grid frequencies are distinct since \(|jv_0|\le X\) and \(2X<N\). Parseval on the original proper carrier therefore bounds this **one consecutive segment** by \(O(N/B)\). Since \(R\|u\|_2\le W\sqrt r\), rescaling along the same single line gives
\[
                    1+R\ll (1+W\sqrt r)\,N/B .
\]
This also holds if \(c/\|u\|_2<1\), because the bound on \(R\|u\|_2\) then suffices, and \(N/B\ge1\).

The occurring differences are now in one actual integer progression of this length. Fix one true root at one end of the many ordered pairs from §1. Its translated progression receives \(\gg 5^{-r}\vartheta V^2/n\) genuine cubic scores. The [ordinary integer cubic AP count](https://github.com/Su-long-ai/math/blob/main/notes/fine-grid-cubic-spectral-carriers.md#2-proper-carrier-implies-a-populous-lifted-dual-box) is \(M^\epsilon |{\rm AP}|^{1/3}\). Cubing and using the preceding length bound yields (2). A generator exceeding physical height would permit at most one actual value and is already harmless.

For physical cells of length \(1/N\) around the true grid points, \(\|F'\|_\infty\ll nX\) controls variation uniformly. If \(N\) is large compared with \(nX/V\), a real dyadic intersection yields the same upper with the true cell density (and fixed threshold loss). The cutoff remains a statement for the actual original full-circle integral. The near-unit inverse, filtered flattening, and this supplied-carrier price do not yet supply (1) on an excessive general scalar level. In particular the [weak integer PFR theorem](https://arxiv.org/pdf/2311.05762#page=2) gives a low Freiman dimension subset, not bounded relative volume and balance of a proper carrier on this grid.
