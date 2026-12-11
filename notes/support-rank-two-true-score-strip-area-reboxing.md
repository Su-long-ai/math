# Rebox the actual thin score strip, not the displayed rank-two rectangle

**The unrestricted cubic eighth moment and the sharp general rank-two occupancy bound are open.** Let \(P\in\mathbb Z[X]\) be the fixed cubic and preserve one actual integer coefficient vector per genuine distinct cubic score in
\[
      a+g[0,U)+h[0,V),\qquad W=UV,\qquad A_{\rm box}=|g|U+|h|V.
\]
The displayed parameters need not be proper, primitive or polynomially bounded. Let a chosen physical root packet \(B\) have actual score diameter \(D\), and let its chosen coefficient vectors span affine rank two. Use the **actual integer difference lattice**
\[
               \Lambda_B=\langle z(x)-z(y):x,y\in B\rangle_{\mathbb Z}
                         \subseteq\mathbb Z^2,\qquad d_B=[\mathbb Z^2:\Lambda_B].
\]
Then the same true scores admit a rank-at-most-two enclosing integer box of volume
\[
 W_{\rm box}'\ \ll\ W_*:=\frac{W}{d_B}
                     \min\left(1,\frac{D}{A_{\rm box}}\right).
\]
The sum of the two new physical stride-times-side widths is \(O(D)\). This is an **area** saving from the ratio of score widths, not merely a bound \(O(W)\) on the new volume. The display remains valid with \(d_B=1\), so no lattice hypothesis is needed to use the score-strip saving.

Let \(\lambda_1\le\lambda_2\) be the successive minima defined below. The following bounds are all on the same true root packet, with \(L=M^{o(1)}\):
\[
 \# B\ \ll\ L W_*^{2/5},\qquad
 \# B\ \ll\ L\bigl(\lambda_2^{-1}+W_*^{1/3}\bigr),\qquad
 (\#B)^4\ \ll\ L W_* |B-B|.
\]
The first two are the existing [uniform rank-two](../checkpoints/original-fixed-rank-cubic-score-prime-quotient.md) and [long-axis](../notes/support-fixed-rank-long-axis-cubic-occupancy.md) occupancy receivers, applied to the smaller true rebox. The third uses a true raw-difference eighth-moment estimate. The actual integer input count differs from the distinct score count by at most the factor three, so deduplication does not affect these exponents.

## 1. Lattice proof including very thin strips

If there is only one distinct actual score, at most three actual roots occur. Otherwise \(D>0\), \(A_{\rm box}>0\). Fix one actual occupied coordinate vector \(z_0\). Every actual difference vector of the selected packet is in the symmetric convex body
\[
 {\cal K}=[-U,U]\times[-V,V]\cap
                  \{|g u+h v|\le D\}.
\]
In particular all actual \(z(x)-z_0\) belong to \({\cal K}\cap\Lambda_B\). This body has real area \(O(W\min(1,D/A_{\rm box}))\): for example if \(|g|U\ge A_{\rm box}/2\), at every \(v\) the allowed \(u\)-length is at most \(2D/|g|\). The two line sections in the proof may be interchanged when the other generator dominates. No lattice-count rounding term \(O(U+V)\) is introduced. Thinness matters only through the actual rank of the differences.

In rank two, the lattice has covolume \(d_B\) and the two successive minima \(\lambda_i=\lambda_i({\cal K},\Lambda_B)\) satisfy \(\lambda_2\le1\), because the body actually contains two independent true differences. Minkowski's second theorem gives
\[
             \operatorname{area}({\cal K})\lambda_1\lambda_2\asymp d_B .
\]
For completeness choose \(b_1\in\lambda_1{\cal K}\) to be a minimum nonzero lattice vector; it is primitive **in \(\Lambda_B\)**, even if not in \(\mathbb Z^2\). Choose \(w\in\lambda_2{\cal K}\) independent of \(b_1\), and write \(q=\det(b_1,w)/d_B\), a signed nonzero integer. Take a complement \(b_2^0\in\Lambda_B\) with \(\det(b_1,b_2^0)=d_B\). The difference \(b_2^0-w/q\) is a real multiple of \(b_1\). Subtracting an integer multiple of \(b_1\) gives a complement \(b_2=w/q+\theta b_1\), \(|\theta|\le1/2\), lying in \((3/2)\lambda_2{\cal K}\).

For \(z\in{\cal K}\cap\Lambda_B\), its two basis coordinates are integers, bounded by
\[
 |\det(z,b_2)|/d_B\ll\lambda_2\operatorname{area}({\cal K})/d_B\ll1/\lambda_1,
 \qquad
 |\det(b_1,z)|/d_B\ll\lambda_1\operatorname{area}({\cal K})/d_B\ll1/\lambda_2 .
\]
The first determinant inequalities follow, for example, from the area of the convex hull of the two vectors and their negatives in a rescaled copy of \({\cal K}\). Since \(\lambda_i\le1\), the enclosing integer basis-coordinate side lengths are \(O(1/\lambda_i)\) including endpoints, and their product is \(O(\operatorname{area}({\cal K})/d_B)=O(W_*)\). There is no issue when the score strip is extremely thin: actual two-dimensional lattice occupancy itself forces \(\operatorname{area}({\cal K})\gg d_B\). Translating the signed integer coefficient box onto nonnegative coordinate intervals changes only the score offset.

The new physical strides are exactly \(g'_i=(g,h)\cdot b_i\). Thus \(|g'_i|\ll \lambda_i D\), so the physical side width \(|g'_i|L'_i\) is \(O(D)\) on each axis. The new short side length is at most \(O(1/\lambda_2)\), whether or not the new strides have signs different from the old ones. A zero projected stride may simply be omitted; it does not create new actual distinct scores. No assertion is made that either new basis coordinate literally is one of the original digit functions. This is the same elementary basis mechanism as the [older critical-volume normalization](../notes/rank-two-integer-cubic-score-progression.md), but keeping the width-intersection area, the exact difference sublattice and the separate new physical widths gives genuinely smaller volume on the stated cases.

The rank distinction is made **after** taking the actual packet. If its affine difference rank is one, use its primitive \(\mathbb Z^2\) direction \(e\); the actual positions are all \(z_0+k e\), \(k\in\mathbb Z\). The \(k\)-span is at most \(\max(U,V)-1\). If \(q=(g,h)\cdot e\ne0\), it is also at most \(D/|q|\), so the rank-one count is
\[
   \# B\ll L\left(1+\min\{\max(U,V)-1,D/|q|\}\right)^{1/3}.
\]
If \(q=0\), this actual line lies in an original nonproper **kernel direction**, and its projected score is identically one value; it has at most three genuine raw roots, irrespective of how many encodings were allowed for that one score. This is distinct from the case of a two-dimensional crop whose new basis happens to have one zero stride, and distinct from an original rank-two presentation in which a narrower crop happens to become rank one. Rank zero is easier.

More generally any explicitly supplied affine coefficient coset \(z_0+\Lambda\) can be used in place of the actual \(\Lambda_B\), dividing the area by its covolume. Thus this receiver also covers **oblique** simultaneous congruences, not just diagonal axis-by-axis cosets. It does not treat independent marginal coordinate occupancies as a shared actual sublattice.

## 2. Same-root raw concentration and a new strong-tilt window at critical height

The raw difference estimate used here can be seen without a progression hypothesis. Write the genuine cubic exponential sum \(F_B\) and
\[
 |F_B|^2=\sum_{j\in B-B} G_j,\qquad
 G_j(\theta)=\sum_{x,\,x+j\in B}e((P(x+j)-P(x))\theta).
\]
Pointwise Cauchy gives \( |F_B|^8\le |B-B|\,|F_B|^4\sum_j |G_j|^2\).
For nonzero integer frequency \(r\), each coefficient of \(\sum_j|G_j|^2\) counts
\[
 P(x+j)-P(x)-P(y+j)+P(y)
      =j(x-y)(3a_f(x+y+j)+2b_f)=r ,
\]
where \(a_f,b_f\) are the fixed cubic and quadratic coefficients. The first two factors have \(L\) joint signed divisor choices; the third then reads \(x+y\) and gives \(L\) total true choices. The zero coefficient is \(O(|B|^2)\): for nonzero \(j\) either \(x=y\) or the last linear expression vanishes, with at most a constant number of choices of \(y\) per genuine \((j,x)\), and \(j=0\) contributes \(|B|^2\). The ordinary zero fourth coefficient of \(F_B\) is \(O(L|B|^2)\) by the basic binary cubic divisor bound, while the sum of all its nonnegative fourth coefficients is \(|B|^4\). Multiplying the genuine frequencies and integrating proves \(T_8(B)\ll L |B|^4|B-B|\). On the same packet \(\#(4P(B))\ll W_* \) by the rebox; Cauchy gives \(T_8(B)\gg |B|^8/W_*\). This proves the third bound above.

For an actual packet in \([N,N+R]\) with \(R\le N\) on a monotone real shell, \(D\ll_f N^2 R\) and \(|B-B|\ll R+1\). The simultaneous size/count bound in rank two includes
\[
        (\#B)^4\ \ll L\,
           \frac{W}{d_B}\min\!\left(1,\frac{N^2R}{A_{\rm box}}\right)(R+1).
\]
For instance a smaller actual raw cluster occupying an \(R/H\) fraction of the full coordinate score aperture obeys the scale \((\#B)^4\ll L W R(R+1)/(d_B H)\), stronger than using the whole ancient box volume on that same cluster. This is not a claim that a large cluster is forced on arbitrary sparse raw inputs.

At \(M\asymp n^2,\ W\le n^{3-\delta}\), \(D\ll_f n^6\) always. If the supplied original presentation has
\[
                   A_{\rm box}\ge n^{\,6.5-\delta+\epsilon_0},
\]
then \(W_*\ll_f n^{2.5-\epsilon_0}\), and the selected packet contains \(L(n^{1-2\epsilon_0/5}+n^{1-\delta/3})\) actual roots allowing both rank cases. Thus this strange high physical tilt is not hard even if the raw height is genuinely \(n^2\) and the raw difference bound \(\sqrt H\) of the [adjacent-gap theorem](../notes/support-rank-two-cubic-adjacent-gap-high-tilt-upper.md) is ineffective. More generally a nearly linear packet in rank two must satisfy \(d_B A_{\rm box}\ll L WD/n^{5/2-o(1)}\) and \(d_B\ll L W/n^{5/2-o(1)}\); in particular at this height the exact difference index is at most \(n^{1/2-\delta+o(1)}\). Equivalently one may pass to the canonical smaller box whose aperture is comparable to the **actual** score diameter and whose volume absorbs the oblique lattice index. This leaves the real balanced, full-affine-span, moderate-width case with no large difference-lattice index. Neither the old raw fourth-moment receiver nor this argument proves a \(W^{1/3}\) bound there.

## Exact GitHub run

[Run 48791135713, job 150004194564](https://github.com/Su-long-ai/math/actions/runs/48791135713/job/150004194564) at [83376bbb](https://github.com/Su-long-ai/math/commit/83376bbb725ac0972e2d43f086d55190d88fdb79) exhausts the exact integer points of three selected difference strips in proper cubic boxes. The fixtures use the pure cubic and \(x^3-7x,\ x^3+11x\), one reflected negative physical generator, a real far root giving true affine rank two, and a tighter crop where the true small-root packet has rank one. The verified new box volumes are 1,473, 1,203 and 1,107 compared with original volumes 64,925, 43,164 and 36,000, with integral basis coordinates, score back-substitution and short axis 3 in each case. The separately shown cancellation line in a nonproper box projects to one genuine cubic score only. These are exact bookkeeping checks, not tests for the remaining balanced exponent.
