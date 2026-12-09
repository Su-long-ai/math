# Global exact ghost-curl signatures, including monochromatic rectangles

**Unrestricted cubic eighth moment OPEN.** The [multicolour receiver](https://github.com/Su-long-ai/math/blob/033a64b3accb25e5177f52210de1ee55f696f1c4/notes/support-original-multicolour-ghost-c4-receivers.md) extends to every prime pattern and to simultaneous summation over different unknown exact levels \(C\ne0\). The added phase is the [same ordinary clock's existing high ghost word of polynomial conductor](https://github.com/Su-long-ai/math/blob/a38c77deb7a680a4eef20254afa97ec3091abd3c/notes/support-original-one-clock-high-wild-ghost-word.md), not a replacement theorem for the undecorated old \(H',I\).

Take only original actual marked four-cycles satisfying the gates of the multicolour note, in particular complete 16-slot signed-score privacy and real nonzero lags at their attached primes. Their coefficients may be arbitrary and coupled, but are fixed before high wild averaging. In the position convention \(00,01,10,11\) with signs \(+,-,-,+\), let \(g,g'\) be the real source upper scores and \(h,h'\) the target ones. Set \(x=h'-h,\ y=g'-g\); each lower score is upper score minus the exact \(C\) of its rectangle. Exclude the case \(x=y=0\) for the moment. Then each exact prime-labelled ghost signature of any type has at most \(\mathcal L n^2\) actual preimages **globally**, not just conditional on \(C\). Thus, with real predetermined marked motif weights \(w\) or arbitrary complex ones,
\[
 \left\|\sum_{\rm true\ marked\ nonclone\ four\ cycles}
         w\,(\text{high ghost curl at the same }z)\right\|_{L^2_z}
 \ll \mathcal L n\left(\sum_{\rm true\ marked\ nonclone\ four\ cycles}|w|^2\right)^{1/2}.       \tag{1}
\]
The sum may be taken over all the exact \(C\)'s of the original stock without a Minkowski cost for their number. Here \(\mathcal L=M^{o(1)}\), as usual. Only finitely many orientation/colour multiplicity types are split before applying signature orthogonality. The all-1 monochromatic signature has no nonclone occurrence, by the one-clock note's first centred trace result.

## 1. Integer receipt on a single nonaffine Möbius level

For distinct integers \(a,b\), write \(M(z)=(z-a)/(z-b)\). Suppose real integers \(u,u'\) on the regular chart obey \(M(u)/M(u')=R\in\mathbb Q^\times\setminus\{1\}\) and all data have polynomial height. Then
\[
       u'=M^{-1}(M(u)/R)=\frac{\alpha u+\beta}{\gamma u+\delta}.
\]
This is a nonidentity Möbius homography fixing two distinct **finite** points \(a,b\), hence it cannot be affine. In particular \(\gamma\ne0\). Clear the fixed rational coefficients to integers; the determinant is nonzero. The exact equation gives
\[
             (\gamma u+\delta)(\gamma u'-\alpha)
                       =\gamma\beta-\alpha\delta\ne0.
\]
There are only \(\mathcal L\) possibilities for the integer pair \((u,u')\) by the divisor bound on the fixed nonzero polynomial-height integer. This reads the **two integers** rather than merely pricing a rational curve in square boxes.

## 2. Monochromatic curl reads the whole true rectangle with two actual roots

Assume \(h\ne h'\); otherwise transpose both physical shores, and use \(g\ne g'\) on a nonclone. Given the exact eight-component signature, reveal just the two corresponding upper source heads \(a=A_1(E)\), \(b=A_1(E')\) as signed scores of actual raw roots; they are distinct by privacy. In the complementary source upper slot the actual ghost numerator \(A_2-t_{00}\) is \(h-A_1\). Consequently that slot's exact ghost curl is
\[
                      R=\frac{(h-a)(h'-b)}{(h'-a)(h-b)}\ne1 .
\]
Apply the integer homography to recover \(h,h'\) in \(\mathcal L\) ways. This step did not use \(C\). The two actual upper target chords now follow up to \(\mathcal L\) by the exact nonzero cubic difference. If \(g\ne g'\), one of their complementary upper slot curls gives the same two-anchor homography with the source upper scores unknown: the appropriate anchors are the negatives of the complementary *signed target* scores. This reads \(g,g'\). If \(g=g'\), the other source upper curl is
\[
              R_1=\frac{(h-g+a)(h'-g+b)}{(h'-g+a)(h-g+b)} .
\]
The numerator-minus-denominator is a nonzero constant (a signed product of \(h'-h\) and \(b-a\)), so \(R_1\ne1\), and its equation is quadratic in \(g\). This pays the upper true source scores and hence both exact upper source chords in \(\mathcal L\) ways. No cancelled lower score is used.

It remains to read the exact \(C\), which was **not** given with the signature. The real source lower signed pair satisfies \(A_3+A_4=g-C\), so the actual source slot-3 ghost numerator is \(h-(A_4+C)\), and likewise in the three other positions. Thus the fixed exact curl of this slot is the ratio of two known-anchor functions \(M'(v)=(h-v)/(h'-v)\), tested at the unknown integers
\[
                               v=A_4+C,\qquad v'=A_4'+C .
\]
They are distinct by the genuine raw score privacy, and the chart is regular as every actual ghost numerator is a unit at its native prime. This is again the nonaffine integer homography receipt: it reads \(v,v'\) up to \(\mathcal L\). Use the other actual source lower slot to get \(A_3+C,A_3'+C\) the same way. Now
\[
                       (A_3+C)+(A_4+C)-g=C .
\]
So \(C\) is itself recovered. After this each entire real lower chord has one fixed nonzero exact score, with divisor-many realizations. The two original anchors cost at most \(n^2\) actual choices. This proves a uniform exact signature bound \(\mathcal L n^2\) across all levels, including a one-shore exact score tie. The [exact regression](https://github.com/Su-long-ai/math/blob/729273d0eabfa89d096ac2c249e41d4b94b2d78c/experiments/check_original_global_ghost_curl_two_root_receiver.js) verifies both upper homographies and both \(C\)-shifted lower homographies on a real \(p=53\), \(C=126\), private 16-root monochromatic rectangle.

## 3. Global level readout for every multicolour type

Compared monomials are orthogonal unless their exact products agree at every genuine prime, by the one-clock \(p\)-adic digit-band packing. In the multicolour cases the set of appearing primes is detected since each used word is nonprincipal (including a repeated three-edge word, as proved there). No prime cost arises from grouping into the finitely many sorted-name multiplicity and orientation types.

* For rainbow, \(2+1+1\), and \(3+1\), there is a true singleton colour. Equality of its full edge word gives every signed raw score and \(C\) up to one common rational scale. Reading one actual raw root in a specified slot determines the scale (the relevant score and actual lag are nonzero). Thus there are at most \(n\) choices for the true level and that actual singleton anchor. Once fixed, the cited receivers give \(\mathcal L\) within its known \(C\). The global cost is \(\mathcal L n\).
* For adjacent \(2+2\) with differing opposite upper scores, the true wedge ratios give \(A_i=s+d u_i\). Read any two distinct same-sign actual source scores \(A_i,A_j\) at two slots, one per upper and lower chord. They are distinct and \(d\ne0\), so \(u_i\ne u_j\). Solve for \(d,s\), hence all four source scores and the signed difference \(C\). Pay the known-level receiver. This is \(\mathcal L n^2\). If opposite upper scores are equal but source scores differ, equation (2) in the multicolour note determines \(\lambda\) independently of \(C\). One true target score determines the scale \(t\), since one nonzero score is a prescribed nonzero multiple of \(t\); the upper-minus-lower signed target sum then reads \(-C\). The global cost is only \(\mathcal L n\).
* For opposite \(2+2\), the two-raw-root divisor receipt determines all source signed scores up to a bounded list **before** using a fixed \(C\). Their upper-minus-lower sum now reads the exact \(C\), and only then are the other complete quartets recovered by the nonzero binary differences. Thus this bound is already \(\mathcal L n^2\) globally.

This proves (1) uniformly with no cost in the \(C\)'s. It also applies to the polynomial-length progression of the one-clock note: products in a second moment of four-cycles have at most eight genuine primes, individual effective periods of polynomial height, and a crude \(H_X^{-1}\mathcal P_0^8\|w\|_1^2\) truncation error. Take the progression length polynomially larger than \(\mathcal P_0^8\) times the total finite marked motif count. All old clocks and the full specified secondary packet remain fixed. One need not average over a complete product of every active period.

## 4. Exact clones and normalized comparison

The exceptional \(x=y=0\) rectangles are exact score clones, not just finite congruence coincidences. Through a marked edge the other two vertices have divisor-many choices on their exact binary scores, and the other three marks divide the same nonzero polynomial-height true lag. For a matrix-generated motif with actual frozen entries \(B\), their entire absolute contribution is therefore \(\ll\mathcal L\sum_{\rm marked\ edges}|B|^4\) (AM–GM). With free motif weights use their true absolute sum instead.

For example, with one assigned prime per physical edge, bounded unit weights, total physical edge count \(W\) and true maximum row/column degree \(R\) in the sum of exact-\(C\) blocks, the number of true four-cycles is \(O(WR^2)\): choose a first edge, one alternate actual row and one alternate actual column, then the fourth edge has at most one recorded mark. With several marks per entry their number divides the true nonzero lag and by the usual divisor count only adds \(\mathcal L\). The right side of (1) is then \(\ll\mathcal L nR\sqrt W\). On a regular degree-\(R\), unit-weight physical stack the natural self trace is of order \(WR\), so (1) beats that reference by the factor \(\mathcal L n/\sqrt W\), **without any single-C thick block assumption**. The suited normalization in other masks is the actual weighted \(\sum |w|^2\) and actual self terms, not this equal-degree formula.

This is a centred \(L^2\) upper for the new physically appended phase. It does not bound the undecorated original centred statistic, nor provide a structural positive excess about its self trace. The exact C-cut and t-cut apply to different physical four-cycle diagrams; the fact that the high term factors on one cut does not port a signed lower to the other.
