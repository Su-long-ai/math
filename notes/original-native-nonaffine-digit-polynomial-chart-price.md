# Nonaffine lower-digit native charts cannot carry the true high amplitude

**Proved in the actual near-six low-fold model.** This is a uniform receiver on a supplied native chart. It does not supply a chart from arbitrary high labels, and does not prove an unrestricted cubic eighth moment.

Take a fixed integer cubic \(f\), actual roots \(X\subset[-M,M]\), \(|X|\le n,\ M\le n^{O(1)}\), and \(F(\theta)=\sum_{x\in X}w_xe(\theta f(x))\), with \(|w_x|\le1\). Fix a real base \(\theta_0\) and a native prime \(p=n^{\beta+o(1)}\), \(2/3<\beta<1\), for which
\[
 R=\sum_{r\bmod p}|X_r|^2\le (n^2/p)n^{o(1)},\qquad
 |((2S-2S)\cap p^3\mathbb Z)|\le n^{o(1)},\quad S=f(X).          \tag{1}
\]
These are the usual consequences of [physical projection and raw energy](https://github.com/Su-long-ai/math/blob/9f1ddfa5/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) on the true near-six low-fold core, not on an arbitrary \(T_8\) excess. An integer score difference \(\lambda\ne0\) has at most \(M^{o(1)}\) ordered actual chord representations: \(x-y\mid\lambda\) and for each nonzero \(x-y\) the remaining equation is quadratic. Therefore for any specified residue, counting only nonzero actual scores, \(\lambda\bmod p^3\) there are at most \(n^{o(1)}\) such true chord pairs: all differences between distinct scores in the same residue inject into the second menu of (1). Scores \(\lambda=0\) have at most \(3n\) ordered pairs in total.

Let \(J\) be a genuine affine interval \(j_0+d[1,K]\) in \(\mathbb F_p\) with \(d\ne0\), \(1\le K\le p\), and let \(B,C\in\mathbb F_p(t)\) have uniformly bounded degree (numerator and denominator). Require at least one of \(B,C\) **not** to be an affine polynomial; this includes a geometrically collinear curve with nonlinear parametrization. At nonsingular \(t\), let \(b_t,c_t\in[0,p)\) be the true canonical representatives of \(B(t),C(t)\), and let \(d_t\) be an **arbitrary** integer top digit, not a polynomial. Put
\[
 \theta_t=\theta_0+\frac{b_t+p c_t+p^2d_t}{p^3}.
\]
Then without any assumption on how the chart was selected,
\[
 \boxed{\quad
 \frac1K\sum_{t\in J\ {\rm nonpole}}|F(\theta_t)|^2
       \ll n p+n^{o(1)}
            \left(p^2+n^2\frac{\sqrt p}{K}\right).
 \quad}                                                        \tag{2}
\]
At the natural \(K=(p^3/n^2)n^{o(1)}\) with \(4/5<\beta<1\), the bound is \(n^{2-\min(1-\beta,\,5\beta/2-2)+o(1)}\). For example \(\beta=6/7\) gives \(n^{2-1/7+o(1)}\) on average; thus \(n^{-o(1)}\) chart density of \(n^{1-o(1)}\) amplitudes is impossible. Same modulus, actual raw chords, original continuous base, arbitrary top digit. No deletion of carries is made.

## Proof

The positive raw projector
\[
 C_p^{\rm raw}(\theta)=\sum_{r\bmod p}\left|\sum_{x\in X_r}w_x e(\theta f(x))\right|^2
 \quad\text{satisfies}\quad |F(\theta)|^2\le p C_p^{\rm raw}(\theta).
\]
In the ordered true chord expansion of \(C_p^{\rm raw}\), every \(\lambda=f(x)-f(y)\) is divisible by \(p\). Write \(\lambda/p\equiv v+pz\bmod p^2\), with canonical \(v,z\in[0,p)\). The phase at the shifted angle, divided by its exact base phase, is
\[
 e\!\left(\frac{c_t v+b_t z}{p}\right)e\!\left(\frac{b_t v}{p^2}\right).     \tag{3}
\]
In particular the top digit really vanishes only **after** this actual raw marking. For \(v\) fixed, discrete Fourier expansion of the last factor in \(b\in[0,p)\) gives
\[
 e(bv/p^2)=\sum_{\ell\bmod p} A_\ell(v)e(\ell b/p),\qquad
 A_\ell(v)=p^{-1}\sum_{b=0}^{p-1}e\bigl(b(v/p^2-\ell/p)\bigr).
\]
The geometric sum gives \(|A_\ell(v)|\ll(1+|\ell|_p)^{-1}\) for centered absolute residues up to a fixed constant and \(\sum_\ell|A_\ell(v)|\ll\log p\) uniformly for every canonical \(v\). This is an **exact** Fourier representation of the carry term, not linearization of a floor.

Define the linear space
\[
 L=\{(v,u)\in\mathbb F_p^2: v C+u B\in\mathbb F_p+\mathbb F_p t\}.
\]
Its dimension is at most one because at least one original map is nonaffine. For \((v,z+\ell)\notin L\), completion on \(J\) bounds the normalized \(t\)-sum of \(e((vC(t)+(z+\ell)B(t))/p)\) by \(O_g(\sqrt p\,\log p/K)\). Indeed every complete harmonic adds an affine polynomial; the rational function stays nonaffine with bounded degree and has some pole (possibly at infinity) of order \(<p\). This prevents a nonconstant Artin–Schreier exception. Apply the pure additive case of the [Cochrane–Pinner complete rational-function bound](https://www.math.ksu.edu/~cochrane/research/stepmix.pdf), and the elementary \(\ell^1\) completion norm \(O(\log p)\) of an interval. Omitting the at most \(O_g(1)\) poles of the original chart, even when a particular phase has a canceled pole, changes complete sums by \(O_g(1)\). The shift and step of the true interval only change completion coefficients, not their norm.

Thus all nonexceptional chord phases contribute at most \(O_g(R\sqrt p\log^2p/K)\) to the average marked sum. On the exceptional part use modulus one for the \(t\)-average. The **total absolute spectral budget** over the exact two true digits is
\[
 \sum_{v,z\bmod p}\sum_{\ell:(v,z+\ell)\in L}|A_\ell(v)|
   =\sum_{(v,u)\in L}\sum_{\ell\bmod p}|A_\ell(v)|
   \ll p\log p.                                               \tag{4}
\]
There is no factor \(p/K\) in (4); it is a one-dimensional linear exceptional locus, allowing even a constant-phase line when the chart image happens to be collinear. By the exact nonzero integer score multiplicity and (1), \(\lambda\ne0\) contributes at most \(p n^{o(1)}\) in (4). Bound \(\lambda=0\) directly by \(3n\) rather than putting it through that multiplicity. Taking the per-chord absolute values keeps arbitrary \(w_x\) and the same arbitrary base phase \(\theta_0\). The asserted bound follows from the raw projector inequality.

The affine pair case is deliberately not included: for two affine maps \(L=\mathbb F_p^2\), and (4) then has order \(p^2\), not \(p\). The receiver also does not address an arbitrary sparse subset of parameter values with no dense long affine parameter interval. At the natural scale a single native high bank still need not admit a bounded-degree \(B,C\) chart. The gap is real, not a consequence of the top-digit carry.

## A continuous polynomial-comb companion

For actual unmarked \(F\), let \(\Theta\) be the set of possible top coefficients \(s\in\mathbb T\) in real degree-\(g\) polynomials \(P(k)=s k^g+\sum_{j<g}s_jk^j\) having \(|F(P(k))|\ge n^{1-o(1)}\) on at least \(K n^{-o(1)}\) of the \(K=n^{\delta+o(1)}\) integers \(1\le k\le K\), with \(\delta>0\) fixed. All lower coefficients can vary with \(s\). Expanding the average second moment over these **true** polynomial angles and taking absolute values gives \(n^{2-o(1)}\) true chord pairs whose normalized polynomial Weyl sums are \(n^{-o(1)}\) or larger. For each, choose a Dirichlet approximation to \(s\lambda\) with denominator at most \(K^{g-\varepsilon}\), and apply the classical rational-approximation Weyl inequality for degree \(g\). With \(\varepsilon>0\) as small as desired it forces some \(q\le K^{O_g(\varepsilon)}\) with \(\|q s\lambda\|\le K^{-g+\varepsilon}\), for all sufficiently large \(n\). Equivalently \(q=K^{o(1)}\), \(\|q s\lambda\|\le K^{-g+o(1)}\). For \(g=1\), the geometric series gives this with \(q=1\) directly. This Weyl bound depends only on the leading coefficient, so arbitrary lower coefficients do not affect the choice.

Pigeonhole that one denominator \(q\) and one actual chord endpoint. The angle \(qs\) therefore places \(n^{1-o(1)}\) actual roots in one genuine arc of width \(K^{-g+o(1)}\). Multiplication by \(q\) preserves Haar measure, and there are only subpower-many such denominators. The [continuous narrow-score receiver](original-robust-narrow-score-strips-and-dual-cylinder.md#4-continuous-angle-bank-power-width-bound-and-rank-one-stability) consequently gives
\[
 |\Theta|\ll n^{o(1)}K^{-g}n^{-3},
 \qquad
 |\Theta|\ll n^{o(1)}\left(K^{-2g}n^{-3}+K^{-g}n^{-6}\right)
\]
in general polynomial height and in the critical near-Sidon raw case respectively (outer measure is sufficient). This concerns genuine **unmarked real polynomial combs**, not just polynomial behavior of one native numerator digit with uncontrolled lifts. Its directional concentration assumption is not known for the live unrestricted stock.


## Entire genuine algebraic curves: no dense parameter interval is needed off lines

The supplied-chart restriction is substantially weaker when the **geometric lower-digit image is nonlinear**, rather than merely its parametrization. Let \(\mathcal C/\mathbb F_p\) be any absolutely irreducible affine plane curve of fixed bounded degree that is **not a line**, in the actual two digit coordinates \((b,c)\). Let its points have arbitrary top digits \(d_{b,c}\). Use the same arbitrary physical base \(\theta_0\), actual raw projector, and assumptions (1). With
\[
 D_p=\sum_{\substack{x,y\in X\\ f(x)=f(y)\\p\mid x-y}}w_x\overline{w_y},
 \qquad G_p=C_p^{\rm raw}-D_p ,
\]
we have
\[
 \boxed{\quad\sum_{(b,c)\in\mathcal C(\mathbb F_p)}
    \left|G_p\left(\theta_0+\frac{b+pc+p^2d_{b,c}}{p^3}\right)\right|^{2}
       \ll_g n^{o(1)}\bigl(R^2\sqrt p+Rp\bigr).\quad}                       \tag{5}
\]
There is no restriction on \(b,c\) locations inside the curve, and no rational parametrization hypothesis. Consequently at \(4/5<\beta<1\), a genuine natural bank of \(p^3/n^2\) distinct lower pairs with \(n^{1-o(1)}\) true amplitude cannot have even an \(n^{-o(1)}\) fraction on any such curve. More quantitatively, the number on the curve with \(|F|\ge V\), \(V^2\ge 6np\), is at most
\[
          n^{o(1)}\frac{n^4\sqrt p+n^2p^2}{V^4}.                            \tag{6}
\]
A fixed degree reducible curve works after removing its line components: split into geometrically irreducible components, and regard the \(\mathbb F_p\) points on components not defined over \(\mathbb F_p\) as a bounded exceptional set, lying in intersections with Frobenius conjugates.

Indeed \(G_p\) is real and is the exact sum over **nonzero actual raw chord scores**. In \(|G_p|^2=G_p^2\) the weighted coefficient of any prescribed summed normalized residue \(w=(\lambda_1+\lambda_2)/p\bmod p^2\) is bounded in absolute value by \(R n^{o(1)}\), by fixing one true chord and applying (1) to the second nonzero chord in its prescribed modulo-\(p^3\) class. This works for \(w=0\) as well: neither input chord is allowed to be a zero score. The total absolute weight is at most \(R^2\). Apply the same exact carry Fourier expansion (3) to the summed \(w=v+pz\).

This time there is **no interval completion**, and every \((v,z+\ell)\ne(0,0)\) gives a nonconstant linear function on the nonlinear curve. On the normalization of its projective closure that function has poles only at infinity; at least one has positive order, each order \(\le O_g(1)<p\), so there is no Artin–Schreier exception. The standard [Bombieri complete additive-character estimate](https://doi.org/10.2307/2373048) gives \(O_g(\sqrt p)\) for each such linear phase. Normalizing the curve and omitting singular points changes the sum by \(O_g(1)\); the genus and dimensions of poles are bounded solely by the degree. Thus the entire nonconstant budget is \(O(R^2\sqrt p\log p)\). The exceptional \((v,z+\ell)=(0,0)\) uses \(A_\ell(0)=\mathbf 1_{\ell=0}\), so it is exactly the normalized sum-residue \(w=0\), with budget \(O_g(R p\,n^{o(1)})\). This proves (5). Since \(|D_p|\le3n\), a true \(|F|\ge V\) has \(|G_p|\ge V^2/(2p)\) on the same native key, proving (6). For \(V=n^{1-o(1)}\), (6) is \(\sqrt p\, n^{o(1)}\) because \(2\beta-2<0\), whereas \(p^3/n^2=p^{1/2}n^{(5\beta/2-2)+o(1)}\).

This result concerns an **entire finite-field geometric curve** and cannot be read as providing such a curve: one still needs a bounded-degree relation on actual lower digits. In particular it does not preclude an affine straight line of high native labels, nor does it transfer the labels to a different prime.


## Same marked correlation, with no common high-amplitude base point

For the same actual \(G_p\) define
\[
 H_p(s)=\int_{\mathbb T}G_p(t)^2G_p(t+s)^2\,dt.
\]
Then the complete nonlinear-curve receiver applies directly to the genuine autocorrelation:
\[
 \boxed{\quad\sum_{(b,c)\in\mathcal C(\mathbb F_p)}
 H_p\left(s_0+\frac{b+pc+p^2d_{b,c}}{p^3}\right)
       \ll_g n^{o(1)}\bigl(R^3\sqrt p+R^2p\bigr).\quad}                     \tag{7}
\]
Here \(s_0\) is arbitrary real, all top digits are arbitrary, and the same raw-marked record set is kept. To see this, put \(\rho(\Lambda)=\widehat{G_p^2}(\Lambda)\); the Fourier coefficients of \(H_p\) are \(|\rho(\Lambda)|^2\) (with an immaterial reflection since \(G_p^2\) is real). The full sum of coefficients is \(H_p(0)\le R^3 n^{o(1)}\) by \(\|G_p\|_\infty\le R\) and \(\|G_p\|_2^2\le Rn^{o(1)}\), the actual nonzero chord multiplicity. At the only exceptional summed normalized residue, the previous freezing argument gives
\[
       \sum_{\Lambda\equiv0\bmod p^3}|\rho(\Lambda)|^2
       \le\left(\sum_{\Lambda\equiv0\bmod p^3}|\rho(\Lambda)|\right)^2
       \le R^2 n^{o(1)}.
\]
Apply (3), the same complete curve bound, and \(A_\ell(0)=\mathbf1_{\ell=0}\) as above.

In particular any supplied collection of genuinely marked \(H_p(s)\ge n^{6-o(1)}/p^3\) native shifts has at most \(\sqrt p\,n^{o(1)}\) distinct lower pairs on a fixed-degree nonlinear curve. This also applies when the marked correlation was inherited by [true common high overlaps](https://github.com/Su-long-ai/math/blob/68bd00f4151f36d2e344f9957cb7a6da78973820/notes/original-true-high-keys-amplify-raw-marked-pair-correlation.md) at \(T=n^{6-o(1)}\), without changing the physical lag, raw mark, or exponent in that supplier. It does **not** transfer an unmarked high \(H(s)\) whose overlap does not satisfy that supplier, and does not pay a straight line of lower pairs.


## Arbitrary fixed native depth, and curves in a proper affine subspace

Let \(h>s\ge1\) be fixed, \(D=p^s\), \(d=h-s\), and replace the raw classes \(X_r\) by classes modulo \(D\). Assume the actual true bounds
\[
 R_D=\sum_{r\bmod D}|X_r|^2\le (n^2/D)n^{o(1)},\quad
 |(2S-2S)\cap p^h\mathbb Z|\le n^{o(1)},\quad D\le n^{1-\epsilon}.
\]
These raw bounds are hypotheses when \(s>1\); no prime-power divisor average is silently substituted for them. For \(s=1\) the typical raw bound is immediate from ordinary raw difference divisors; the score kernel is available in the near-six low-fold model when \(h\beta\ge2\). Retain the same physical \(G_D=C_D^{\rm raw}-D_0\) and \(H_D\) with \(|D_0|\le3n\). For \(g\) a native numerator, write its **true** lower \(d\) digits as \(b_0,\ldots,b_{d-1}\), with any top \(s\) digits whatever. Suppose the lower-digit points lie on a bounded-degree absolutely irreducible algebraic curve \(\mathcal C\subset\mathbb A^d(\mathbb F_p)\), whose affine span has dimension \(r\). Then
\[
 \boxed{\quad
 \sum_{\mathcal C(\mathbb F_p)}
 H_D(a_0+g/p^h)
 \ll n^{o(1)}\bigl(\sqrt p\,R_D^3+p^{d-r+1}R_D^2\bigr).
 \quad}                                                                   \tag{8}
\]
The analogous \(G_D^2\) bound has \(R_D^2,R_D\) in place of \(R_D^3,R_D^2\). Hence with the genuinely inherited \(H_D\ge n^{6-o(1)}/D^3\), a curve contains at most
\[
                 n^{o(1)}\bigl(\sqrt p+K p^{1-r}\bigr),\qquad K=p^h/n^2 .
\]
In particular **any** geometrically nonlinear curve (\(r\ge2\)) is vetoed at the natural \(K\)-scale when \(K\ge p^{1/2+\eta}\), even if it only varies in two of the many lower digits. For example \(h=5,s=1,\beta=.48\) gives \(K=n^{.40+o(1)}\) and \(\sqrt p=n^{.24+o(1)}\), entirely below the square-root raw prime scale. The strip has to arise on actual lower digits of high keys; the displayed estimate does not supply a geometric relation or high overlaps.

For the proof, a true marked \(G_D^2\) score is \(\Lambda=D w\), so the upper \(s\) digits disappear exactly. Let \(w=\sum_{j=0}^{d-1}p^jv_j\bmod p^d\), canonical digits. The exact physical phase factors as
\[
 e(gw/p^d) = \prod_{i=0}^{d-1}
      e(b_i v_{d-1-i}/p)\,
      e(b_i A_i/p),\qquad
      A_i=\frac{w\bmod p^{d-1-i}}{p^{d-1-i}}\in[0,1).
\]
Use the same finite Fourier expansion of \(e(b_i A_i/p)\) in \(b_i\) as in (3), with coefficients \(a_{\ell_i}(A_i)\) of uniformly logarithmic \(\ell^1\) norm. Their dependence is **triangular**: the factor containing \(v_j\) as the main linear coefficient depends in its carry only on \(v_0,\ldots,v_{j-1}\). Let \(L\subset\mathbb F_p^d\) be the linear space of coefficient vectors whose linear form is constant on \(\mathcal C\), of cardinality \(p^{d-r}\). For one fixed \(\eta\in L\), summing the absolute exceptional weights over \(v_{d-1},v_{d-2},\ldots,v_0\) costs at most \((O(\log p))^d\): the required entry in each correction is \(\ell_{d-1-j}=\eta_{d-1-j}-v_j\), and among the surviving factors \(v_j\) occurs only in that Fourier coefficient. Thus the **total** exceptional budget over all \(w\) is \(p^{d-r}n^{o(1)}\), not a product of worst pointwise carry counts. When \(r=d\) the only residue in this budget is \(w=0\) by the same triangular induction and \(a_\ell(0)=\mathbf1_{\ell=0}\).

Normalize the curve and apply the complete additive bound to each nonconstant linear form. Every finite normalization and pole order has bounded complexity, and a nonconstant linear function on the projective curve has a pole of bounded positive order \(<p\). The average per such coefficient on the complete curve is therefore \(O(\sqrt p)\), without a parameter completion. Multiplying by the full spectral mass \(\le R_D^3n^{o(1)}\) gives the first term in (8). For each fixed \(w\bmod p^d\), freeze one true nonzero chord: the true p-adic score kernel gives at most \(R_D n^{o(1)}\) in total absolute coefficients of \(G_D^2\) on that residue, hence at most \(R_D^2n^{o(1)}\) squared. Multiply by the triangular exceptional budget and the \(O(p)\) curve points to obtain the second term. For \(G_D^2\) without autocorrelation there is no coefficient square and the full absolute budget is \(O(R_D^2)\), giving its stated variant.
