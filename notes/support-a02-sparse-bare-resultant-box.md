# A bare-resultant power gain on genuinely sparse first-prime root supports

**Proved, uniformly on the actual sparse \(A^2\) compression.** At the historical A01/A02 scale \(p\asymp n^2\), a complete-plane \(O(p)\) bound is no improvement over the \(n^2\) pair matrix size. For the literal additive bare-resultant operator, a four-variable box argument gives a fixed-power gain on the sparse physical support, for arbitrary \(\ell^2\) vectors there. Averaging the one truly shared frequency gives a slightly stronger elementary saving. This does not exhibit the same additive phase in an original signed lower.

## 1. Four genuine differences, not a scalar-cubic transference

Let the actual roots be injective mod \(p>3\), \(A\subset\mathbf F_p\), \(|A|=n\). The literal bare resultant of the two physical binary pairs is
\[
 R(x,u;a,b)=(x-a)(x-b)(u-a)(u-b).
\]
For a common additive frequency \(\zeta\), let \(F_\zeta=e_p(\zeta R)\), and set \(\beta_\zeta=\|F_\zeta\|_{\Box_4(A)}\), with normalized averaging over the four independently duplicated slots. The only monomial of \(R\) involving all four variables is \(2xuab\). Consequently, with each \(\delta\) an actual difference of two roots from its own slot,
\[
 \beta_\zeta^{16}=
 \mathbb E e_p(2\zeta\delta_x\delta_u\delta_a\delta_b).           \tag{1}
\]
This is exact. Adding any polynomial whose every monomial misses at least one slot has the same box quantity. In particular the usual corrected term \(hL/3\) has this form; this observation is not a replacement for the old literal phase calculation.

Let \(\mu(z)=n^{-2}r_{A-A}(z)\) be the genuine first-difference probability, and \(\nu(z)=\sum_{vw=z}\mu(v)\mu(w)\) its multiplicative convolution, retaining zero. The complete one-dimensional bilinear additive bound gives, for \(\zeta\ne0\),
\[
 \beta_\zeta^{16}\le \sqrt p\,\|\nu\|_2^2.
\]
To bound the true weighted difference-product energy, use [Murphy–Petridis, *Products of Differences over Arbitrary Finite Fields*, Discrete Analysis 2018:18, Theorem 15](https://arxiv.org/pdf/1705.06581). It is a **prime-field** estimate for the eight-variable number
\[
 D^\times(A)=\#\{(x_1-x_2)(x_3-x_4)=(x_5-x_6)(x_7-x_8)\}
 \ll n^8/p+\sqrt p\,n^{11/2}.
\]
These are difference multiplicities, not merely cardinality of the product-difference set. Thus
\[
 \beta_\zeta^{16}\ll p^{-1/2}+pn^{-5/2}.                         \tag{2}
\]
At \(p\asymp n^2\) this is \(O(n^{-1/2})\). No assumption about additive doubling, root spacing in the integers, or a progression geometry enters (2).

There is an independent stronger averaged result. Sum over the very same \(\zeta\) in all sixteen terms of the box. Additive orthogonality in (1) counts exactly duplicated real slots modulo the original prime:
\[
 \frac1p\sum_\zeta\beta_\zeta^{16}
   =1-(1-1/n)^4\le4/n .                                         \tag{3}
\]
The perfect equality uses the old raw-root injectivity; without that hypothesis replace \(1/n\) by the actual orbit collision probability in each of the four slot distributions. No unknown sign correlation is asserted at a prescribed \(\zeta\) by (3).

## 2. Actual raw pair operator, with no bounded-coefficient bottleneck

Let \(T_\zeta\) be the \(A^2\times A^2\) matrix with entries \(F_\zeta(x,u,a,b)\). For arbitrary bounded pair coefficients \(b(x,u),c(a,b)\), the four-dimensional box Cauchy–Schwarz inequality yields
\[
 \left|\sum_{x,u,a,b\in A}b(x,u)c(a,b)F_\zeta(x,u,a,b)\right|
       \le n^4\beta_\zeta\|b\|_\infty\|c\|_\infty .
\]
Indeed each coefficient misses at least one original coordinate and can be placed on its missing face. The argument also accommodates any fixed product of additional unit-bounded lower-face multipliers; it does not accommodate an arbitrary entry-dependent mask. Exact constraints on the difference of two separated scores may be projected by full normalized additive integration; the associated factors are still vertex gauges, and no new loss is introduced. Likewise compression to separately chosen actual source/target supports preserves the norm.

Thus \(\|T_\zeta\|_{\infty\to1}\le n^4\beta_\zeta\), while \(\|T_\zeta\|_{1\to\infty}\le1\). Riesz–Thorin yields
\[
 \boxed{\quad\|T_\zeta\|_{2\to2}\le n^2\beta_\zeta^{1/2}.\quad}  \tag{4}
\]
There is no dyadic logarithm and the input may be any actual pair vector, not necessarily rank one. Combining (2) and (4) gives \(\|T_\zeta\|\ll n^{2-1/64}\) on the genuine \(p\asymp n^2\) physical roots for every nonzero \(\zeta\); more generally the factor is \(O((p^{-1/2}+pn^{-5/2})^{1/32})\) in the range where this is \(<1\). Combining (3) and (4) gives
\[
 \frac1p\sum_\zeta\|T_\zeta\|^k
  \le n^{2k}(4/n)^{k/32}\quad(0<k\le32).
\]
For example the squared operator mean is \(O(n^{4-1/16})\), and for all but \(O(n^{-32\epsilon})\) of the frequencies the operator norm is \(O(n^{2-1/32+\epsilon})\). This is a sparsity gain over the complete plane there. At the different scale \(p\asymp n\), the direct \(O(p)\) full-plane calculation is stronger.

## 3. Contact with the actual A01/A02 old phase

In the true A02 same-level rectangle one may fix the second old diagonal record and retain the original paired complex coefficient and even the centered Mellin phase \(\chi(W_\square)\). For a fixed second record the three other terms in \(\Delta_\square R\) are vertex gauges or constants on the variable first record; moreover \(W_\square=-\Delta A\,\Delta B\) with each difference involving only one of its pair shores, so this Mellin test and the genuine old \(\lambda_{00}\) factor \(1/N_{g(x,y)}\) are lower-face multipliers. The exact first-record level can be imposed by normalized Fourier integration in its separated pair scores. The **fixed common additive \(\zeta\) test on the literal \(\Delta_\square R\)** is therefore controlled by the raw box before absolute values under these scoped multipliers, rather than estimating a Mellin expansion by its Fourier \(\ell^1\) norm. This does not include a freely chosen four-coordinate chart/port mask, nor does it assert all old B09 phases are lower-face functions.

Inserting (4) in the actual bare-resultant diagonal trace gives the same improvement without altering the old diagonal masks or reciprocal pads (the placement and scale are in the companion A02 phase audit). It is a small improvement at the historical sparse first-prime scale, not the full missing power in the unrestricted problem. In particular the A01/A02 real additive mode is that of the switching score \(\Delta C\), whose conversion to \(\Delta_\square R\) uses an atom-dependent reciprocal unsigned shift and an extra physical compensator. Formula (1) need not hold for such a varying frequency or for a generic rational amplitude. No above-principal signed lower for a fixed bare-resultant additive mode has been supplied here.

[Exact physical box regression](../experiments/check_support_a02_sparse_bare_resultant_box.js) checks the full mixed identity across all \(2^{4}\) corners, the literal duplication floor in the shared frequency mean, and the weighted product-energy application on finite sparse sets. The finite sets do not certify asymptotic sharpness. The unrestricted scalar eighth remains open.
