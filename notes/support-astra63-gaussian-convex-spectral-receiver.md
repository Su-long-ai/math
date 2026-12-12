# Gaussian convex spectral receivers with only exponential rank loss

**Supplement to the [true continuous angular-energy receiver](astra63-true-dominant-band-angular-energy-receiver.md).** Once an efficient convex carrier is obtained, its conversion to a physical mean-square upper need cost only \(\exp(O(r))\), not a discrete-John factorial. Nothing is assumed about the representational kernel. With any available cube-root occupancy up to the relevant rank this returns the actual eighth bound on that band. The unrestricted estimate remains open.

Use the mesh cells and selection in the earlier note. Assume \(m\) actual high cells (before separation) lie in a translate of a convex progression
\[
                  P=\phi(\Lambda\cap C)\subset\mathbb T
\]
whose image has size \(\le S m\), where \(S\ge1\) is the multiplicative size loss. Here \(C\) is a centrally symmetric norm ball in \(\mathbb R^r\), \(\Lambda\) is a full rank lattice, and \(\phi\) is the restriction of a real linear map to the circle mod one. In the actual use \(\phi\) sends an integer progression index to its mesh angle, after Raghavan's convex cover; no general homomorphism issue arises (any homomorphism on a lattice admits such a real linear lift). Restrict to the span of the lattice as necessary. The degenerate rank zero case has at most one cell and follows by the same one-point argument with no Gaussian or by adding a constant rank.

By [Milman's \(M\)-ellipsoid theorem](https://homepages.cwi.nl/~dadush/papers/m-ellipsoid.pdf#page=2), each of \(C\) and its \(M\)-ellipsoid can be covered by \(e^{O(r)}\) translates of the other with a uniform absolute constant. Select a translate of the ellipsoid containing representatives of \(\gg m e^{-O(r)}\) true selected cells, and recenter at one of its representatives. Their differences are now in an origin-centred dilated ellipsoid \(B\) (twice the \(M\)-ellipsoid). The image of \(B\cap\Lambda\) is covered by \(e^{O(r)}\) translates of the image of \(4C\cap\Lambda\): cover \(B\) by scaled translates of \(2C\) and subtract one occupied lattice representative in each translate. The distinct image count on \(4C\) is at most \(17^r\) times the original count on \(C\), by the earlier convex covering argument (applied to the image on the circle rather than the integers). Thus the new image size is \(\le e^{O(r)}Sm\), and in comparison to the new high-cell population still has size loss at most \(S e^{O(r)}\). Write \(m\) for this new population and \(S\) for the new ratio. By a bounded loss using the original mesh, a subset of \(\gg m\) of these centres has mutual distances \(>2M^{-3}\). After a linear coordinate change \(B\) is the Euclidean unit ball; this changes the lattice but not the frequencies or the preimage lengths in the chosen body.

## 1. A Gaussian cluster bound without a progression representation

For a lattice point \(\lambda\), let \(g(\lambda)=e^{-\pi r\|\lambda\|^2}\) and \(J=\sum_{\lambda\in\Lambda}g(\lambda)\). Put \(D\) equal to the maximum of \(\sum_{\lambda:\,\phi(\lambda)\in I}g(\lambda)\) over arcs \(I\) of length \(M^{-3}\). If \(x_i\in B\cap\Lambda\) represents any of the separated actual high sites, the sums \(x_i+\lambda\) over a fixed arc cluster are disjoint across \(i\): a common sum would force the two high sites' distance to be at most the arc width. Since
\[
 e^{-\pi r\|x_i+\lambda\|^2/2}\ge e^{-\pi r}g(\lambda),
\]
summing these shifts and using Poisson at the zero character gives
\[
                        D/J\ll e^{O(r)}/m.                           \tag{2}
\]
In detail the mass of the wider Gaussian with exponent coefficient \(r/2\) is \(\le2^{r/2}J\) because the dual Gaussian central sum decreases with the tighter dual exponent. This comparison has no dependence on the determinant or successive minima of the actual lattice.

Write \(\phi(\lambda)=a\cdot\lambda\bmod1\). Its normalized real even kernel
\[
 G(t)=J^{-1}\sum_{\lambda\in\Lambda}g(\lambda)e(t\phi(\lambda))
     =\frac{\sum_{\nu\in\Lambda^*} e^{-\pi\|\nu-ta\|^2/r}}
            {\sum_{\nu\in\Lambda^*}e^{-\pi\|\nu\|^2/r}} \ge0
\]
is a translated Gaussian sum by Poisson. If \(B_0\asymp_f M^3\) is chosen larger than the actual score-difference range, the discrete triangular Fejér majorant in \(t\), followed by the arc bound defining \(D\), gives
\[
                        \sum_{|t|\le B_0} G(t)\ll_f B_0D/J.           \tag{3}
\]
Indeed the majorized sum is \(J^{-1}\sum_\lambda g(\lambda)K_{2B_0}(\phi(\lambda))\) up to a constant, and the usual inverse-square shell majorant for \(K_{2B_0}\) costs \(O_f(B_0 D/J)\).

Let \(\tau(t)=\operatorname{dist}(ta,\Lambda^*)\). The two uniform Gaussian estimates are
\[
 e^{-\pi\tau(t)^2/r}\ \le\ G(t)\
      \le 2^{r/2} e^{-\pi\tau(t)^2/(2r)}.                             \tag{4}
\]
For the lower bound subtract a closest dual lattice point and pair each dual vector with its negative. After factoring the displayed exponential the remaining cosh average is at least one. For the upper bound split the exponent in half and use the minimum distance on one half. The translated larger-width Gaussian is bounded by the central larger-width Gaussian, by Poisson with positive Fourier coefficients. Its central ratio to the narrower Gaussian is again at most \(2^{r/2}\). This proves (4) with no smoothing-parameter assumption.

## 2. Sharp cubic occupancy pays the dual shells

For \(L>0\), let \(B_L\) be the number of distinct genuine integer readings \(t\) with \(|t|\le B_0\) and \(\tau(t)\le Lr\). Then \(B_L\ll_f e^{\pi r L^2}B_0 D/J\) by (3) and (4). For any fixed actual \(x\in A\), count the genuine \(y\) in each shell \(jr\le\tau(f(y)-f(x))<(j+1)r\). Apply the cube-root occupancy theorem to the lattice
\[
            \{(t,ta-\nu):t\in\mathbb Z,\ \nu\in\Lambda^*\}
\]
with first-coordinate reading and the symmetric body \([-B_0,B_0]\times (j+1)r B\). A witness for each actual \(y\) has first coordinate \(f(y)-f(x)\), so the differences have the required readings. At dimension \(r+1\) within the relevant occupancy range the count is at most \(M^\epsilon B_{j+1}^{1/3}\). Thus for arbitrary common real offset \(s\),
\[
\begin{aligned}
 \sum_{\lambda}g(\lambda)|F(s+\phi(\lambda))|^2
 &\le J\sum_{x,y}G(f(y)-f(x))\\
 &\ll_{f,\epsilon} M^\epsilon Jn (B_0 D/J)^{1/3} e^{O(r)}.
\end{aligned}
\]
The shell exponent after taking the cube root is
\(rO(1)+\pi r((j+1)^2/3-j^2/2)\), which is bounded above by \(rO(1)-c rj^2\) after adjusting constants. So the infinite shell sum is summable at cost \(e^{O(r)}\). This use of the power \(1/3\) pays the Gaussian tail and does not require a product Fourier majorant in the dimension.

## 3. Retaining the actual high cells and their genuine multiplicities

Let \(K_0\) be the largest \(\phi\)-fibre size on \(B\cap\Lambda\), now with equality in the circle. Then
\[
                              J\le e^{O(r)}|P|K_0.
\]
Indeed the number of lattice points in \(L B\) is at most \((1+4L)^r|B\cap\Lambda|\) by elementary coverings. Summing Euclidean shells against \(g\) gives \(J\le e^{O(r)}|B\cap\Lambda|\), and each fibre has \(\le K_0\) points. Every original retained high site has one representative \(x\in B\cap\Lambda\). Adding the \(K_0\) differences from a maximum fibre supplies \(K_0\) distinct representatives of exactly that same site in \(3B\), each of Gaussian weight \(\ge e^{-9\pi r}\). This does not substitute missing physical corners. For high **cells** rather than exact high centres, use the positive local \(L^2\) reproducing-kernel upper from the preceding note and integrate the Gaussian mean-square bound at every common displacement. We obtain
\[
                   V^2\ll_{f,\epsilon}
                           M^\epsilon S e^{O(r)} n(M^3/m)^{1/3}.
\]
Inserting \(m\ge\mu M^3/M^{o(1)}\), \(S,e^{O(r)}=M^{o(1)}\) gives \(T\ll_{f,\epsilon} M^\epsilon n^5\). Thus the spectral geometry contributes only exponential rank loss; the remaining rank restriction is exactly that of the actual cube-root occupancy (and the supplied convex structural theorem).

There is also a direct check on the near-full input used by the earlier note. For any true angular \(E\) of measure \(\mu\) with \(|F|\ge V\), \(\int_E |F|^4\ge\mu V^4\). Writing \(r(t)\ge0\) for the actual coefficients of \(|F|^4\), we have \(\|r\|_1=n^4\), \(\|r\|_2=T^{1/2}\), and \(\|r\|_{4/3}\le n^2T^{1/4}\). Hölder therefore gives
\[
  \frac{\mathcal A(E)}{\mu^3}\ge
                    \frac{\mu V^8}{T}\left(\frac Vn\right)^8 .
\]
This proves the near-full energy supply directly in its quantified range, with no retesting of phases after choosing a carrier. At genuinely middle amplitude the right-hand side can be power-small. The Gaussian receiver does not remove that distinction.
