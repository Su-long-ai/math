# A sharp local sixth norm and moving score bands for long chords

A primary one-dimensional decoupling result gives a sharp
weighted sixth norm on actual short affine root progressions,
including on translated phase intervals of reciprocal-curvature
length. An endpoint-bin argument then gives fifth-power-scale
mixed bounds for two or three genuine **long** chord banks whose
scalar value bands may move with an independently exposed actual
chord. This is an upper on these band sectors, not a claim that
excessive unrestricted energy supplies the needed bands.

## 1. Weighted local sixth on an actual affine progression

Fix an integral cubic \(P\), and take \(X\) beyond a constant
depending on \(P\) so that on a slightly enlarged \([X,2X]\),
\(|P'|\asymp_P X^2\) and \(|P''|\asymp_P X\), of constant
sign. Multiply \(P\) by \(-1\) if necessary. Consider any
actual root subset of \(r+d\{0,1,\ldots,L-1\}\) with \(d\ge1\),
\(r\asymp X\), and \(L^2d\le c_P X\) for a sufficiently
small fixed constant. Put arbitrary complex weights \(b_j\)
on its indices, zero off the actual subset. Write
\(F(\alpha)=\sum_j b_j e(\alpha P(r+dj))\), with
\(e(t)=\exp(2\pi i t)\). Uniformly over real intervals \(I\),
\[
  \int_I |F(\alpha)|^6d\alpha
    \ll_{P,\eta} M^\eta (|I|+(Xd^2)^{-1})
             \Big(\sum_j |b_j|^2\Big)^3.                  \tag{1}
\]
Here \(M\) is any upper bound for the original root height;
one may harmlessly enlarge it by a constant if covering end
bins. In particular the torus mean has the same bound with
\(|I|+(Xd^2)^{-1}\) replaced by an absolute constant.

**Rescaling the primary estimate.** Use Definition 3.1 and
Corollary 8.2 of [Fu–Guth–Maldague, *Decoupling inequalities
for short generalized Dirichlet sequences*](https://arxiv.org/html/2104.00856v2#S8),
with \(p=6,q=2\), so \(1/q+3/p=1\). The cases \(L\le2\)
follow from Cauchy. For \(L\ge3\) set \(N=L^2\), and let
\(D_1=P(r+d)-P(r)\asymp_P X^2d\) and
\(D_2=P(r+2d)-2P(r+d)+P(r)\asymp_P Xd^2\).
Scale the frequencies to \(a_j=P(r+dj)/(ND_1)\); their first
gap is \(1/N\), and all second differences are within a fixed
factor less than four of \(\vartheta/N^2\), where
\(\vartheta=ND_2/D_1\le1\). This follows also by the exact
linearity of the second difference of a cubic in \(j\), since
\(Ld\ll X\). The paper's small parameter logarithm is
\(O(\log M)\) because \(\vartheta^{-1}\ll_P M\).
At the upper admissible interval scale \(T_0=N^2/\vartheta\),
both terms in the parentheses of its equation (60) are
\(T_0^{1/6}\): the first is \(N^{1/3}\vartheta^{-1/6}\)
and the second has no additional power of \(N\). Under
\(t=2\pi ND_1\alpha\) this is an interval of length
\(\asymp T_0/(ND_1)=D_2^{-1}\). The estimate is uniform under
translation of this real interval (equivalently multiply the
coefficients by phases). Cover any \(I\) by such translated
intervals, and absorb logarithms and the rescaled small
exponent into \(M^\eta\). This proves (1).

For nonnegative weights it follows, uniformly in the real
center \(c\), that the weighted number of six roots with
\[
 \left|P(x_1)+P(x_2)+P(x_3)-P(y_1)-P(y_2)-P(y_3)-c\right|
                    \le C D_2
\]
is \(\ll_{P,C,\eta} M^\eta(\sum |b_j|^2)^3\), for any fixed
\(C\). For clarity set \(R=2(C+1)D_2\), and use the real
nonnegative weight
\[
 k_R(\alpha)=\left(\frac{\sin\pi R\alpha}{\pi R\alpha}\right)^2,
 \qquad \widehat k_R(v)=R^{-1}(1-|v|/R)_+ .
\]
Integrate \(k_R(\alpha)e(-c\alpha)|F(\alpha)|^6\) over the
real line. By Fourier transform the integral is nonnegative,
and bounds the desired count divided by \(2R\). Its absolute
upper is \(O(M^\eta R^{-1}(\sum |b_j|^2)^3)\) by (1) on
intervals of length \(R^{-1}\) and the summable decay
\(k_R(\alpha)\ll (1+|j|)^{-2}\) on the \(j\)-th such interval.
The factor \(e(-c\alpha)\) does not change this upper.
Thus this is also an approximate sixth mean at actual score
resolution \(Xd^2\), not just an alias-free integer mean.
For unit weights on a set of population \(m\), the exact
scalar eighth moment on this short progression consequently
obeys \(T_8\ll M^\eta m^5\) by \(\|F\|_\infty\le m\).
This strengthens the sixth and near-equality information in
the [localized exact-eighth estimates](localized-cubic-moments.md).
Cases of at most two template indices in the near count
also follow directly by Cauchy on their two weights.

## 2. Exact mixed counts from three moving scalar bands

Let \(A\subset[X,2X]\cap\mathbb Z\), \(n=|A|\). A marked
bank consists of any actual ordered endpoint pairs from \(A\)
with score \(P(x)-P(y)\) in a specified real interval of width
\(W\ll X^{5/2}\). There is no assumption on the interval
center or the horizontal lengths; one may impose independent
further restrictions on the actual pairs, including that they
be genuine long chords. The following estimates are for actual
integer pairs, not just values in a support.

Partition the two root roles into consecutive bins of length
\(H\asymp 1+W/X^2\), with integer singleton bins if this is
bounded. The condition that a point in one bin and a point in
the other can give a marked score makes a bipartite compatible
bin graph of bounded degree on both parts. Indeed, the first
bin gives an \(O(W+X^2)\) score interval for the other by
monotonicity and the derivative bound; this lies in only
\(O_P(1)\) bins of length \(H\). The argument is symmetric.
At \(H\ll\sqrt X\), split each bin a bounded number of times
if needed to meet the small-constant hypothesis of (1) for
\(d=1\). The degree bounds persist with a new constant.

Before any integration, **enlarge** the actual marked family
to full compatible bin pairs, writing its enlarged phase
\[ \widetilde G(\alpha)=\sum_{(i,j)\in D}F_i(\alpha)
                                      \overline{F_j(\alpha)}. \]
Here \(F_i\) is the sum on the actual roots in bin \(i\);
\(D\) is the compatible graph. For nonnegative root weights
this enlargement is valid for exact or approximate coefficient
counts, whose summands are all nonnegative. It is **not** a
claim of coefficientwise monotonicity of an \(L^3\) norm for
arbitrarily deleted endpoint pairs. Writing \(m_i\) for the
bin populations, Hölder in each compatible edge, the triangle
inequality and the bounded bipartite degrees give
\[
 \|\widetilde G\|_{L^3(I)}
 \ll_{P,\eta} M^\eta (|I|+X^{-1})^{1/3}
                    \sum_{(i,j)\in D}\sqrt{m_i m_j}
 \ll_{P,\eta} M^\eta (|I|+X^{-1})^{1/3}n .               \tag{2}
\]
In the last sum use Cauchy on the graph edges and both degree
bounds. The same proof with two different role weightings
replaces the last \(n\) by the product of their \(\ell^2\)
norms, measuring an individual bin by its squared-weight sum.

For any three such bands, arbitrary signs of their scores and
any prescribed real center, the integer count of three actual
chords whose signed scalar sum is within \(O_P(X)\) of that
center is \(O_{P,\eta}(M^\eta n^3)\). Apply the same
\(k_R e(-c\alpha)\) weight as in §1 with \(R\asymp_P X\)
after the separate enlarge-before-count operations. Its upper
uses Hölder with the three \(L^3(I)\) estimates (2) on
translated intervals of length \(R^{-1}\); its positive
Fourier transform gives the count. Both a nonzero offset and
an exact total are therefore allowed. In the original mixed
eighth count, first expose the **fourth actual chord** in at
most \(n^2\) ways. Let the three bands be supplied after these
two actual endpoints have been seen. The just-proved uniform
bound at the exact opposite subtotal gives the absolute total
\(O_{P,\eta}(M^\eta n^5)\), even with such adaptive centers.

For the [#5737 true long-chord \(K_4\) pattern](six-chord-restricted-energy.md),
the three selected band-limited edges may be the edges of any
triangle of the four latent scalar vertices. Choose one
independent actual edge joining the fourth latent vertex to
that triangle in \(O(n^2)\) ways, then use the actual triangle
bound \(O(M^\eta n^3)\); its three band centers may depend on
that exposed edge. The remaining two scalar edge coordinates
are determined by the known triangle and independent edge;
nonzero cubic scores have divisor-many actual endpoint lifts.
Thus the marked support count, or its actual weighted lift,
is \(O(M^\eta n^5)\), with endpoint-disjointness or extra
longness restrictions only decreasing it. This does not bound
the sectors lacking such bands. In particular the old matrix
transfer by itself would map \(Q\ll n^5\) only to a main
term of size \(n^{17/3+o(1)}\), not to \(n^5\).

## 3. Two narrower bands, or larger bands with light physical bins

At the narrower scalar width \(W\ll X^{7/3}\), the compatible
physical bins have width \(H\ll X^{1/3}\). On each of these
bins the full local eighth bound is
\(\|F_i\|_8^8\ll M^\eta m_i^4\). Indeed expand \(P\) at
the integer bin origin. In an exact scalar collision the
ordinary first difference of moments has \(O_P(1)\) values
by the coefficient ratio \(P''/P'\ll X^{-1}\) and
\(H^2/X\ll1\). Given it, the quadratic difference of moments
also has \(O_P(1)\) choices since \(H^3/X\ll1\), and the
third is then fixed. Each specified moment vector gives a
Fourier coefficient of the full three-phase eighth norm and
is at most its zero coefficient bounded by [Bourgain–Demeter–Guth,
Theorem 4.1](https://annals.math.princeton.edu/wp-content/uploads/annals-v184-n2-p07-p.pdf).
See the [previous use of that theorem](localized-cubic-moments.md#sharper-bound-per-specified-triple-of-defects)
for the torus normalization. It follows that
\(\|\widetilde G\|_4\ll M^\eta\sum_{(i,j)\in D}\sqrt{m_i m_j}
\ll M^\eta n\). An unrestricted actual chord phase is
\(|F_A|^2\), of \(L^2\) norm \(O(M^\eta n)\) by the
true binary nonzero score divisor bound, counting separately
the zero score. After fixing the fourth actual edge, use
\(L^4,L^4,L^2\) on the remaining three phases. This gives
**two** adaptive bands of width \(X^{7/3}\) at absolute total
\(O(M^\eta n^5)\), without a physical occupancy assumption.
This claim is for exact integer equality.

For two adaptive bands of the larger width \(X^{5/2}\), let
\(B\) be the maximum occupancy of any root interval of that
compatible bin width \(O(\sqrt X)\). For an enlarged bank,
remove zero-score pairs (only actual equal roots on the
monotone tail), whose total phase is a constant at most \(n\).
This still majorizes the original family of nonzero long
chords. Raw nonzero population is \(O(nB)\); each nonzero
score has divisor-many actual representations. Thus the
\(L^2\) norm is \(O(M^\eta(nB)^{1/2})\). For \(L^4\),
(1) and the supremum give \(\|F_i\|_8\ll M^\eta m_i^{5/8}\),
so Minkowski on compatible bin pairs gives
\(\|\widetilde G\|_4\ll M^\eta n B^{1/4}\), still true
with the zero constant removed. Interpolation therefore gives
\(\|\widetilde G\|_{8/3}\ll M^\eta n^{3/4} B^{3/8}\).
After fixing the freely exposed fourth actual chord, use
\(L^{8/3},L^{8/3},L^4\) on the other three phases, the last
unrestricted with \(L^4\) norm \(T^{1/4}\), where
\(T=\int_{\mathbb T}|F_A|^8\). Sum over the exposed anchor
pair:\[
       \#\{\text{two adaptive marked bands}
              \}\ll M^\eta n^{7/2}B^{3/4}T^{1/4}.      \tag{3}
\]
If instead just one bank is marked, its \(L^2\) bound and
\(L^4,L^4\) on the other two give
\(O(M^\eta n^{5/2}B^{1/2}T^{1/2})\). For \(T\ge n^{5+\delta}\)
the two-band and one-band contributions are power-small
relative to \(T\) when respectively
\(B\le n^{1/3+\delta-\xi}\) and \(B\le n^{\delta-\xi}\),
with fixed positive \(\xi\) and sufficiently small \(\eta\).
These estimates are coefficientwise positive after enlargement;
neither requires an odd-norm monotonicity statement for the
original pair subsets. No assertion is made that the indicated
actual band choices or lightness follow from the unrestricted
fifth-power counterhypothesis.

## 4. Re-paired ordinary windows, including a common stride

There is a distinct real marking of the same six actual roots.
Choose **any re-pairing** of their six signed slots into three
pairs. For each pair put its ordinary signed gap \(x-y\) in a
specified interval of width \(O(\sqrt X)\). The interval may be
translated arbitrarily; the original long chord lengths need
not be short. Partition both root roles into physical bins of
that width (singletons at bounded widths). The interval on
\(x-y\), rather than on \(P(x)-P(y)\), gives the same
bounded-degree graph. On each compatible pair use a product
of the separately signed root phases, conjugating either
factor if needed. This does not require one plus and one
minus slot in each new pair. The proof of (2) and the
three-product upper then give \(O(M^\eta n^3)\) exact or
\(O_P(X)\)-near six-root count. Again the three windows can
be supplied after one independent actual edge is exposed.
The original six-edge support pattern therefore has the
same \(O(M^\eta n^5)\) bound in this distinct sector. At
\(H\asymp\sqrt X\) the all-three-short re-pair is stronger
than the direct [length-band exponent](cubic-length-band-energy.md)
based on the local eighth bound alone.

More generally for each of these new pairs impose a true
common residue \(x\equiv y\bmod g\), where the three moduli
may be different. The width can be as large as
\(O(\sqrt{Xg})\). Work within each common residue separately;
these roots have step \(g\), and physical bins of width
\(\sqrt{Xg}\) have index length \(O(\sqrt{X/g})\), so (1)
applies after a bounded subdivision. If the width in a row
corresponds to fewer than a bounded number of indices, use
singletons. The compatibility of ordinary gaps is still of
bounded degree within each row. The sum in the Schur bound
over all rows is \(\ll\sum_r n_r=n\), with no loss in \(g\).
The counterpart of (2) is uniform on physical phase
intervals of length \(\asymp 1/(Xg^2)\) and larger, exactly
as in (1). For all three pairs simultaneously the sinc
argument now permits score tolerance \(O_P(X\min g_i^2)\).
If \(g>X\), a genuine distinct-root pair in the same row
on \([X,2X]\) cannot occur, so such an axis needs no estimate.
In all cases the conclusion is for specified widths and
actual pairings, not a re-pairing asserted by high energy.

## 5. A moving relative band with no supplied centers

Let \(U,U',V,V'\) be four actual nonzero chord scores, and
count true equalities \(U-U'=V'-V\) in the sector
\(|U-U'|\le W\ll X^{5/2}\). Here no absolute band centers
are prescribed. If \(T_6=\int_{\mathbb T}|F_A|^6\), this
sector costs
\[
       \ll_{P,\eta} M^\eta \min\{n^3 T_6^{2/3},\, B n^5\},
                                                               \tag{4}
\]
where \(B\) is the maximum compatible physical bin occupancy
as in §3. Thus for \(T\ge n^{5+\delta}\), this is negligible
if \(T_6\le n^{3+3\delta/2-\xi}\) or \(B\le n^{\delta-\xi}\).
This is an explicit relative short-score-bridge sector; other
record cuts can exclude nearby scores by a different argument.

For the first bound fix the actual \(V'\) edge. Then \(V\)
lies in the band of width \(2W\) about that exposed score;
enlarge its actual phase to \(\widetilde G_{V'}\) as in §2.
Use contiguous, disjoint integer score intervals \(J_j\) of
length \(\lceil W\rceil\), and let \(H_j\) be the exact
Fourier projection of the full nonzero chord phase
\(G=|F_A|^2-n\) to \(J_j\). Their Fourier coefficients are
nonnegative. The condition on \(U,U'\) implies that their
bins are equal or differ by one of a bounded set of offsets
\(h\). Consequently the count at this exposed edge is
majorized by the sum of the corresponding exact coefficients
of \(\widetilde G_{V'}\sum_j H_j\overline{H_{j+h}}\).
For each \(h\), Cauchy pointwise gives
\(|\sum_j H_j\overline{H_{j+h}}|\le\sum_j |H_j|^2\).
Use [Rubio de Francia's disjoint-interval square function
inequality](https://doi.org/10.4171/rmi/7) at \(p=3\) to get
\[
    \Big\|\sum_j |H_j|^2\Big\|_{3/2}
          \ll \||F_A|^2-n\|_3^2\ll T_6^{2/3}+n^2 .
\]
The torus form follows directly by multiplying the periodic
trigonometric polynomial by a Schwartz cutoff at real length
\(L\to\infty\) with compact Fourier support. Use disjoint
real intervals with cuts at half-integers for the integer
frequency projections. For large \(L\) the projected pieces
are the products of the original torus pieces by the same
cutoff. Divide the real norm inequality by its cutoff
length factor and take periodic averages. Thus the estimate
has no loss depending on the number of score bands.
Now use \(\|\widetilde G_{V'}\|_3\ll M^\eta n\) from (2)
and sum over \(O(n^2)\) actual exposed edges. The additive
\(n^2\) in the square estimate is absorbed by \(T_6^{2/3}\)
since \(\|F_A\|_6\ge \|F_A\|_2=\sqrt n\).

For the second bound in (4), there are \(O(n B)\) choices
of the actual \(V\) endpoints at fixed \(V'\), by the same
compatible-bin graph. For each resulting exact discrepancy,
there are \(O(M^\eta n^2)\) choices of the actual \(U,U'\)
chords: choose one of their edges and complete the other
nonzero binary score by the divisor bound. Multiply by the
\(n^2\) anchor choices. Neither argument needs a lower bound
on how many tuples enter this sector, and neither asserts
that most high-energy tuples have nearby scores.

The [finite coefficient check](../experiments/adaptive_long_score_bands_checks.py)
tests the exact curvature rescaling, the adjacent-score-bin
orientation, and the actual-pair enlargement for both moving
score bands and genuine common-stride re-pairing. It is not
a numerical test or proof of either analytic inequality.
