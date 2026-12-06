# Simultaneous coefficient and box gain in the original affine determinant

For an actual weighted raw box, the classical two refinements should not simply be used in competition. The primitive equation's coefficients and the anisotropic weights occur in one archimedean quantity. The following elementary Plücker argument makes this precise and gives an additional conditional d=15 cut. It does not supply a short box, a large coefficient, or a main-proof conclusion.

## 1. Hybrid weighted auxiliary lemma

Fix \(r\ge1,d\ge2\) and a primitive absolutely irreducible degree-d form \(f(X_0,\ldots,X_{r+1})\) with integer coefficients. For an actual projective box \(B_i\ge1\) define
\[
 V=\prod_i B_i,\qquad T_*=\max_\nu |f_\nu|\prod_i B_i^{\nu_i}.
\]
Suppose \(\max(\|f\|_\infty,B_i)\le M^{O(1)}\). Then all rational points of \(f=0\) which have integral representatives in that box lie on a homogeneous form not divisible by \(f\), of degree
\[
 O_{d,r}\left((\log(2M))^{C_{d,r}}
       \left[1+\left(V/T_*^{1/d}\right)^{1/(r d^{1/r})}\right]\right).       \tag{1}
\]
The forms and box remain the original ones. With all \(B_i=B\), \(T_*=B^d\|f\|\) gives the usual exponent and coefficient saving of [Castryck–Cluckers–Dittmann–Nguyen](https://arxiv.org/abs/1904.13109). Ignoring coefficients gives the anisotropic monomial parameter in [Salberger, Theorem 1.2](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/plms.12508). We use the former paper's exact p-adic determinant lower bound; the extra step is the simultaneous weighted archimedean estimate below.

Fix a degree \(N\ge d\) and assume no new degree-N form. For the degree-N monomial evaluation matrix choose independent rows represented by primitive integer tuples in the box. Let \(a=\binom{N+r+1}{r+1}\) be the number of columns, \(b=\binom{N-d+r+1}{r+1}\), and \(s=a-b\) its rank (by the no-new-form hypothesis). Denote this integer matrix by \(E\) and the gcd of its maximal minors by \(\Delta\). The saturated integer kernel has basis \(K\) of coefficient columns of \(fX^\gamma\) for all \(|\gamma|=N-d\): rational divisibility follows by hypothesis, and integer division follows from the primitivity of \(f\) and Gauss' lemma.

For each monomial of degree N set \(B^\nu=\prod_i B_i^{\nu_i}\) and let \(D_B\) be the corresponding diagonal matrix. Rows of \(E D_B^{-1}\) have norm at most \(\sqrt a\), since each normalized monomial evaluation has absolute value at most one. By the complementary minor identity (or Hodge star of the primitive kernel wedge) and Hadamard:
\[
 \Delta\, \det(D_B)^{-1} \|\wedge^b(D_BK)\|
                    =\|\wedge^s(E D_B^{-1})\|\le a^{s/2}.                 \tag{2}
\]
The primitive kernel wedge has gcd one; the nonprimitive row wedge differs from its star by the actual minor gcd \(\Delta\). This is why the positivity of box weights and the saturation of the original polynomial ideal matter.

## 2. Mahler lower for the scaled ideal wedge

Put \(f_B(X)=f(B_0X_0,\ldots,B_{r+1}X_{r+1})\). The scaled kernel columns are the coefficient vectors of \(B^\gamma f_B X^\gamma\). Ignore the factors \(B^\gamma\) first and Gram–Schmidt the polynomial columns \(f_B X^\gamma\) in increasing lex order. A residual column is \(f_B g\), where \(g\) is lex-monic (its lex-largest monomial is \(X^\gamma\) with coefficient one); subtracting earlier columns does not change this. By the unit-torus Parseval identity its coefficient norm is its torus \(L^2\) norm, which is at least its Mahler measure. Jensen in the first variable and then its successors gives \(M(g)\ge1\) for a lex-monic polynomial. Also \(M(f_B)\ge c_{r,d}\|f_B\|_\infty=c_{r,d}T_*\): the one-variable coefficient bound \(|a_j|\le 2^d M(P)\) and Jensen on each coefficient polynomial give the multivariable assertion by iteration in the fixed number of variables. Mahler multiplication is exact, so every Gram–Schmidt residual has norm at least \(c_{r,d}T_*\). Restoring the factors:
\[
                      \|\wedge^b (D_BK)\|
                      \ \ge\ (c_{r,d}T_*)^b\prod_{|\gamma|=N-d}B^\gamma . \tag{3}
\]
In particular the result does not need the maximal weighted coefficient to be a lex-leading or pure-power term of \(f\). This avoids a coordinate shear that would destroy the short side of the original box.

By symmetry of all degree-N monomials, the log weighted volume difference in (2)–(3) is
\[
 \log \frac{\prod_{|\nu|=N}B^\nu}{\prod_{|\gamma|=N-d}B^\gamma}
                  = \frac{Ns+db}{r+2}\log V .
\]
Thus
\[
               \log\Delta
       \le \frac{Ns+db}{r+2}\log V-b\log T_*+O_{r,d}(s\log a+b).           \tag{4}
\]

## 3. From the determinant to the actual auxiliary degree

The exact modular determinant estimate of [CCDN, Proposition 3.2.6](https://arxiv.org/pdf/1904.13109#page=11) gives, for the same \(\Delta\), at fixed degree
\[
 \log\Delta\ge\frac{(r!)^{1/r}}{r+1}s^{1+1/r}
      \big(\log s-O_{r,d}(\log(2+\log(2+\|f\|_\infty)))\big).
\]
This applies to the actual primitive point rows with no other conditions; the displayed polylog loss absorbs the standard bad-prime factor at fixed degree. Combine it with (4) using
\[
 s=\frac{d}{r!}N^r+O_{r,d}(N^{r-1}),\qquad
 \frac b{Ns}=\frac1{d(r+1)}+O_{r,d}(1/N).
\]
For \(N\ge C_{r,d}\log(2M)\) the errors from \(\log V,\log T_*\) divided by \(N\) are bounded, and
\[
           r d^{1/r}\log N
             \le \log V-\frac1d\log T_*+O_{r,d}(\log\log(2M)).
\]
Choose \(N\) larger than this permits. The assumed lack of a new form is impossible, proving (1). The estimate works even if the ratio \(V/T_*^{1/d}\) is below one; then a polylogarithmic degree suffices. All the rows in (2) were selected from the original actual points, and the auxiliary polynomial vanishes on every such point by the maximal rank of their evaluation rows.

## 4. One genuine application to the critical degree-fifteen surface

Use the degree-fifteen primitive equation \(f^{\rm aff}\) of the bounded physical projection in [the earlier height and short-gap note](https://github.com/Su-long-ai/math/blob/be32250e56ee7fe4b57ae212fc537d68b2a7924b/notes/support-degree15-weighted-height-determinant.md). The projective box is \((1,H,M,M)\) with the actual short coordinate measured in its true arithmetic progression. There is no need to artificially enlarge the homogenizing variable. If any coefficient of total affine degree \(k\) with exponent \(j\) on the short coordinate satisfies
\[
 \big|f^{\rm aff}_\nu\big| M^{k-15}\ge M^\eta,\qquad H\le M^{1-\sigma},
\]
then \(V/T_*^{1/15}\ll M^{2-\sigma(1-j/15)-\eta/15}\). The actual auxiliary divisor on the raw carrier has total degree \(A\ll M^\epsilon(1+M^{[2-\sigma(1-j/15)-\eta/15]/(2\sqrt{15})})\). The original low-degree deletion and affine curve count give actual rows \(\ll M^\epsilon(n+A^2+A M^{1/4})\), as before. In particular the fixed-level target holds at \(M\le n^{2+o(1)}\) whenever
\[
                  \sigma(1-j/15)+\eta/15
                         \ \ge\ 2-\sqrt{15}/2 .
\]
The same one coefficient is evaluated in its **true** short coordinate and the footprint of the single actual box; independent validations on different carriers cannot be combined. Plain high normalized height and plain short gap are the two previous cases. The scaled pure fixture with no supplied shorter progression has bounded \(H_M\) and is not automatically paid by (1) at the critical exponent.


## 5. A supplied actual residue-cell family, including multiplicities

The same proof has a local-factor extension. Suppose \(q\le M^{O(1)}\) is a genuine squarefree modulus and at each \(p\mid q\) the actual points are known to reduce to a specified set \(\mathcal V_p\) of projective points of \(f_p=0\). Define
\[
                    m_p=\sum_{\xi\in\mathcal V_p}\operatorname{mult}_{\xi}(f_p),
            \qquad q_*=\prod_{p\mid q}p^{\,m_p^{-1/r}}.
\]
The primitive \(f\) does not reduce to the zero form, so each multiplicity here is bounded by its true degree. The auxiliary degree in (1) can then be taken at most
\[
       O_{r,d}\left((\log(2M))^{C_{r,d}}
            \left[1+q_*^{-1}\left(V/T_*^{1/d}\right)^{1/(r d^{1/r})}\right]\right).
\]
This uses exactly the **occupied original projective cells**, not the image of a potentially noninjective signature.

Indeed omit the primes dividing q from the ordinary Mertens sum used for Proposition 3.2.6; this changes its parenthetical coefficient by \(O(\log\log(2M))\), as \(\sum_{p\mid q}\log p/p\ll\log\log(2q)\). For each omitted prime instead use [CCDN, Corollary 2.5 and the grouping of Proposition 2.6](https://arxiv.org/pdf/1904.13109#page=8) at the actual cells. If \(s_\xi\) rows lie over a cell of multiplicity \(\mu_\xi\), the local determinant contribution at it is at least
\[
  \frac{(r!)^{1/r}r}{r+1}\mu_\xi^{-1/r}s_\xi^{1+1/r}-O_r(s_\xi).
\]
Grouping the rows and summing these exponents, Hölder gives \(\sum \mu_\xi^{-1/r}s_\xi^{1+1/r}\ge m_p^{-1/r}s^{1+1/r}\). The two bounds concern the same maximal minors, so add the contributions from the disjoint sets of primes in \(\log\Delta\). The extra term is \(\frac{(r!)^{1/r}r}{r+1}s^{1+1/r}\log q_*-O_r(s\log q)\). Compared with (4) this decreases the permitted \(\log N\) by \(\log q_*\), up to the same polylog allowance. No nonsingularity of the residue points was used.

In the degree-fifteen application one supplied common smooth point per prime gives \(q_*=q\), so on that actual stock a modulus \(q\ge M^{1/\sqrt{15}-1/4+o(1)}\) suffices even without a separate height or width gain. At arbitrary singular points with one supplied cell per prime, \(q_*\ge q^{1/\sqrt{15}}\), so \(q\ge M^{1-\sqrt{15}/4+o(1)}\) suffices. Several cells are allowed per prime, at their genuine multiplicity price in \(q_*\).

Do not sum this as a free transfer from ordinary co-binning: for instance splitting a raw two-dimensional residue roster into \(q^2\) bins guarantees only its \(q^{-2}\) square-mass fraction, which cancels an auxiliary \(q^{-2}\) gain on the squared auxiliary degree. A useful application must have an independently paid or better supplied cell pattern on the original weights.

The [exact ideal-wedge regression](https://github.com/Su-long-ai/math/blob/991e3dbed01c11a3064a6a70734536fd60f2c108/experiments/hybrid_weighted_ideal_wedge_regression.js) checks 216 weighted exact Gram determinants, including 24 with a nonvertex largest coefficient, and the symmetric identity for the scaled monomial volumes.
