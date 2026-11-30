# Scalar divisor orthogonality for true cubic lengths

An ordinary cubic chord of length \(h\) has its true scalar score in \(h\mathbb Z\). Unlike cones after dropping the horizontal coordinate, these arithmetic bands have both uniformly bounded scalar projections and divisor-size overlap. At fixed length the score is quadratic. Combining those facts gives a genuine weighted scalar cubic estimate, and an improved necessary ordinary-energy threshold for the [depth-two large-\(q\) six-root branch](large-q-hexagon-prime-power-depth.md). It does not require a common horizontal coordinate, a window of ordinary defects, or an estimate on the uncontrolled high-ordinary-energy input.

## 1. Genuine scalar analogue of the cone interpolation

Let \(f\in\mathbb Z[X]\) be a fixed cubic and \(A\subset[1,M]\) lie on an injective monotone piece. Preserve arbitrary true endpoint weights \(w_{x,y}\) supported on a bank of nonzero chords, with \(|w_{x,y}|\le1\). For each actual nonzero signed length \(h=x-y\), define
\[
 G_h(\alpha)=\sum_{\substack{x,y\in A\\x-y=h}}
          w_{x,y}\,e\big(\alpha(f(x)-f(y))\big).
\]
Every score is a nonzero integer in \(h\mathbb Z\), of size \(O_f(M^3)\). For any collection of \(K\) different true nonzero lengths,
\[
 \boxed{\quad
 \Big\|\sum_h G_h\Big\|_{L^3(\mathbb T)}^3
       \ll_{f,\eta} M^\eta K\sum_h \|G_h\|_3^3.\quad}       \tag{1}
\]
No inferences about unweighted model scores or cancellation of an already-absolute phase are used.

Choose \(V\) so the actual spectrum lies in \([-V,V]\). Convolve with the de la Vallée Poussin kernel \(2F_{2V}-F_V\) built from Fejér kernels with Fourier coefficients \((1-|v|/V)_+\). Its multiplier is exactly one on \([-V,V]\), supported in \([-2V,2V]\), and its \(L^1\) norm is at most 3. Next project onto \(h\mathbb Z\), by the average of the \(|h|\) translates by \(j/|h|\), and remove the zero coefficient. Call the composed operator \(P_h\), so \(P_hG_h=G_h\). Each \(P_h\) has uniform \(L^\infty\) norm. On the other hand any nonzero Fourier mode in the common cutoff belongs to at most \(2\tau(|v|)\) of the divisibility projections; the zero coefficient was removed from all of them. Hence by weighted Cauchy on each coefficient and Plancherel,
\[
 \left\|\sum_h P_h g_h\right\|_2
      \ll_{f,\eta} M^\eta\left(\sum_h\|g_h\|_2^2\right)^{1/2}.
\]
The operator on the product of the counting index and the torus has \(L^\infty\to L^\infty\) norm \(O(K)\). Riesz--Thorin at parameter \(1/3\) gives (1) after cubing and renaming the arbitrarily small exponent. The exact plateau in the common cutoff, its bounded \(L^1\) norm, and removal of zero are all needed here. This is the arithmetic replacement for the cone step in [Cushman--Demeter--Wu v3, Proposition 3.4](https://arxiv.org/html/2608.12316v3), not their planar ordering recurrence.

**Fixed-length weighted norm.** If \(f(x)=a x^3+b x^2+c x+d\), \(S=x+y\), then
\[
  \frac{12a}{h}\big(f(x)-f(y)\big)
     =(3aS+2b)^2+3a^2h^2+12ac-4b^2 .
\]
Consequently the sums of two scores at fixed \(h\) are coded by sums of two integer squares. At a nonzero such norm their ordered multiplicity is \(M^\eta\) by the Gaussian divisor bound; norm zero fixes both square coordinates. Since \(S\) determines the actual endpoints at fixed \(h\), Cauchy on each actual two-score fibre yields
\[
      \|G_h\|_4 \ll_{f,\eta} M^\eta
                  \left(\sum_{x-y=h}|w_{x,y}|^2\right)^{1/2}.
\]
In particular if the actual unweighted whole-input multiplicity \(r(h)\) is in \([R,2R)\), then \(\|G_h\|_3^3\ll M^\eta R^{3/2}\). For a dyadic population of such lengths, let \(W_{\rm full}=\sum_h r(h)\); then (1) gives
\[
              \Big\|\sum_h G_h\Big\|_3^3
                  \ll M^\eta W_{\rm full}^2 R^{-1/2}.    \tag{2}
\]
Here \(R\) is the **unweighted** popularity of actual length \(h\), not a popularity of artificial score supports. Equation (1) retains the actual weights and may be applied with disparate \(h\) populations; the crude specialization (2) uses the full multiplicities for a positive upper.

## 2. An unconditional bound on the genuine common-depth-two sector

Let \(\mathcal B\) be the labelled true \(p,q\) six-distinct hexagon count with all three native \(q\)-gaps nonzero and divisible by \(q^2\), where \(q\asymp Q\) is the large prime from the branch. Write \(L=1+M/Q^2\), and
\[
 E_\square=\sum_{\substack{h\ne0\\q^2\mid h\text{ for some band }q}}r(h)^2 .
\]
A genuine \(h\ne0\) at physical height has boundedly many such \(q\), and at critical super-square-root \(Q=n^{1/2+\beta},M\asymp n^2\) it has at most one. We prove
\[
              \boxed{\ \mathcal B\ll_{f,\eta}
                M^\eta Q^{1/5}L^{6/5} E_\square^{4/5}.\ }     \tag{3}
\]
No derivative condition is needed for this upper.

First the old \(p\)-labels attach to the actual six distinct roots by divisors of a genuine nonzero old \(p\)-gap. Thus one may count without that \(p\)-label at a subpower cost, **before** dropping the old matching restrictions for the Fourier majorant. Dyadically split the three whole-input multiplicities of the true native ordinary lengths (and consider the boundedly many ways of choosing which slots have which sizes). For a fixed ordered assignment \(R_1\ge R_2\ge R_3\ge1\), let \(W_{q,i}\) be the full actual bank mass from \(q^2\mid h\) and \(r(h)\in[R_i,2R_i)\). Let \(\mathcal B_R\) be its actual marked count.

One direct bound exposes the two lower-popularity actual edges. There are \(O(L)\) possible nonzero signed lengths at fixed \(q\); each respective edge has at most \(2R_i\) choices after its length is known. Completing the third at its prescribed **nonzero exact score** has divisor-many lifts. Thus
\[
                    \mathcal B_R\ll M^\eta Q L^2 R_2R_3. \tag{4}
\]
For the second bound, exact orthogonality at each \(q\) counts the genuine zero scalar sum of the three true native edges. Before estimating, enlarge to the independent whole-\(R_i\) actual banks by positive coefficient counts; do not assume norm monotonicity of an arbitrarily removed Fourier family. Then Hölder in \((q,\alpha)\) and (2) give
\[
 \mathcal B_R\ll M^\eta
       \prod_{i=1}^3\left(\sum_q W_{q,i}^2 R_i^{-1/2}\right)^{1/3}.
\]
Indeed \(\sum_q W_{q,i}^2\ll L E_{\square,i}\) by Cauchy over the actual \(O(L)\) lengths per \(q\), followed by the boundedness of the true label count of each length. One may retain the true dyadic energy pieces \(E_{\square,i}\); using \(E_\square\) instead gives
\[
 \mathcal B_R\ll M^\eta\,\frac{L E_\square}{(R_1R_2R_3)^{1/6}}
        \le M^\eta\,\frac{L E_\square}{(R_2R_3)^{1/4}}.    \tag{5}
\]
The particular allocation of three popularity marks costs only \(O(\log^3 M)\) after summation. The weighted geometric mean of (4) with exponent \(1/5\) and (5) with exponent \(4/5\) removes \(R_2R_3\) and proves (3).

At \(M\asymp n^2,\ P=n^a,\ Q=n^b,\ b=1/2+\beta\), if this sector survives at \(M^{-\eta}T/(nP Q^2)\) with \(T\ge n^{5+\delta}\), then (3) forces the actual lower
\[
           E_\square\gg M^{-\eta} n^{\,2+(5(\delta-a)+b)/4}.       \tag{6}
\]
To see the exponent, divide the two count scales by \(L\asymp M/Q^2\): one needs \(n^{2+\delta-a}\ll M^\eta(Q L)^{1/5}E_\square^{4/5}\), with \(Q L\asymp n^{2-b}\). This is stronger than the [pinned ordinary-energy threshold](pinned-stationary-length-and-ordinary-energy.md#2-the-fixed-length-variant-gives-a-stronger-necessary-ordinary-energy) \(2+2(\delta-a)\) whenever \(b>3(\delta-a)\), in particular in the intended small-excess range. It prunes the near-Sidon-through-intermediate actual square-marked ordinary-energy regime, not arbitrary high \(E_\square\). The eight-root branch and the generic exact scalar target remain open.

For comparison, direct Cauchy on each dyadic population in (1) also gives the fractional-energy benchmark \(O(M^\eta L\sum_{h\ {\rm square\ marked}}r(h)^{3/2})\) for its general unweighted analogue, grouping populations before applying the scalar norm. With \(\sum r(h)\le n^2\), this alone gives only the earlier threshold \(2+2(\delta-a)\), so balancing the two lower-popularity exposures in (4) is essential to the gain in (6).
